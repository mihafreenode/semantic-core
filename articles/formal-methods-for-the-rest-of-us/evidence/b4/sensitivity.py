"""B4. All mutations stay in memory. Run with Python 3.10+ and Z3 on PATH."""
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
import re
import runpy
import zipfile
import subprocess
import sys
from unittest.mock import patch

here = Path(__file__).resolve().parent
bundle = here.parents[1] / "two-trucks"
sys.path.insert(0, str(bundle))
from reference import reference

if not __debug__:
    raise SystemExit("Assertions required.")
source = (bundle / "proof.smt2").read_text(encoding="utf-8")
record = (bundle / "solver.txt").read_text(encoding="utf-8")
question = "(distinct repair pack)"
assert source.count("(check-sat)") == 6 and source.count(question) == 1


def solve(text):
    p = subprocess.run(["z3", "-in", "-smt2"], input=text, capture_output=True,
                       text=True, timeout=30, check=True)
    assert not p.stderr, p.stderr
    return p.stdout


def edit(text, old, new):
    assert text.count(old) == 1, old
    return text.replace(old, new)


def proof_trials():
    header, rest = source.split("(define-fun legal", 1)
    original = "(define-fun legal" + rest.split("; 1.", 1)[0]
    baseline = re.sub(r"\b(legal|pack|largest|original|repair)\b", r"base_\1", original)
    mirror = edit(original, "(legal (+ a b) c)", "false")
    partition = edit(mirror, "(legal c (+ a b))", "false")
    empty = edit(edit(original, "(legal (+ a b c) 0)", "false"), "(legal 0 (+ a b c))", "false")
    pair = "(- (+ a b c) largest)"
    strict = edit(original, f"(<= {pair} q)", f"(< {pair} q)")
    shared = edit(edit(strict, "(and (<= largest q) (< ", "(and (< largest q) (< "),
                  "(and (<= u q) (<= v q))", "(and (< u q) (< v q))")
    print("trial premise disagreement repair-drift pack-drift hand-probe")
    for name, defs, premise, expected in [
        ("base", original, "true", "SUUU"),
        ("mirror", mirror, "true", "SUUU"),
        ("partition", partition, "true", "SSUS"),
        ("empty", empty, "true", "SUUU"),
        ("strict", strict, "true", "SSSU"),
        ("masked", strict, f"(distinct {pair} q)", "SUSU"),
        ("impossible", strict, "(<= q 0)", "UUSU"),
        ("shared", shared, "true", "SUSS"),
    ]:
        probe = "(and (= a 1) (= b 1) (= c 2) (= q 2))" if name == "partition" else (
            "(and (= a 1) (= b 1) (= c 1) (= q 2))")
        queries = [premise, f"(and {premise} {question})",
                   "(distinct repair base_repair)", "(distinct pack base_pack)",
                   f"(and {probe} {premise})",
                   f"(and {probe} {question})", f"(and {probe} base_pack)",
                   f"(and {probe} repair)", f"(and {probe} pack)"]
        script = header + baseline + defs + "".join(
            f"(push)\n(assert {expr})\n(check-sat)\n(pop)\n" for expr in queries)
        statuses = solve(script).splitlines()
        assert len(statuses) == len(queries) and set(statuses) <= {"sat", "unsat"}, statuses
        flags = "".join("S" if x == "sat" else "U" for x in statuses)
        print(name, *flags[:4], flags[4:])
        assert flags[:4] == expected, name
        assert flags[4:] == {
            "partition": "SSSSU", "strict": "SSSUS", "masked": "USSUS",
            "impossible": "USSUS", "shared": "SUSUU"
        }.get(name, "SUSSS"), name


def wrapper(stdout):
    # Exercise the unchanged wrapper's CLI branch. Only the transport is stubbed.
    with patch("shutil.which", return_value="z3"), patch(
            "subprocess.check_output", return_value=stdout) as call, redirect_stdout(StringIO()):
        try:
            runpy.run_path(str(bundle / "verify.py"))
        except SystemExit as exc:
            assert str(exc) == "Unexpected solver result"
            return False
        call.assert_called_once()
        return True


def witness_check(stdout):
    # Deliberately narrow grammar for this file's two get-value responses.
    bindings = r"\(a ([1-9][0-9]*)\) \(b ([1-9][0-9]*)\) \(c ([1-9][0-9]*)\) \(q ([1-9][0-9]*)\)"
    grammar = (rf"sat \({bindings}\) unsat unsat unsat unsat sat \({bindings} "
               r"\(weakened (true|false)\) \(pack (true|false)\)\)")
    m = re.fullmatch(grammar, " ".join(stdout.split()))
    if not m:
        return False
    a, b, c, q, i, j, k, r = map(int, m.groups()[:8])
    weak = sum(sorted((i, j, k))[:2]) <= r
    pack = reference(i, j, k, r)
    return (q == 10 and a <= b <= c <= q and a+b+c == 17 and a+b+c <= 2*q
            and not reference(a, b, c, q) and (i, j, k, r) == (1, 1, 4, 3)
            and weak != pack and m.groups()[8:] == (str(weak).lower(), str(pack).lower()))


def check_output(name, stdout, expected):
    flags = "".join("Y" if ok else "N" for ok in
                    (wrapper(stdout), stdout == record, witness_check(stdout)))
    print(name, *flags)
    assert flags == expected, (name, flags, expected)


def checker_trials():
    with zipfile.ZipFile(here.parent / "original/Two-trucks.zip") as archive:
        archived = archive.read("two-trucks/proof.smt2")
    assert archived == (bundle / "proof.smt2").read_bytes()
    print("real-Z3 source-unchanged wrapper exact witness")
    block = f"(push)\n(assert {question})\n(check-sat)\n(pop)"
    for name, text, expected in [
        ("baseline", source, "YYY"),
        ("repeat-Q3", edit(source, question, "(and pack (not original))"), "YYY"),
        ("dead-Q4", edit(source, question, f"(and (<= q 0) {question})"), "YYY"),
        ("delete-Q4", edit(source, block, ""), "NNN"),
    ]:
        identity = "Y" if text.encode("utf-8") == archived else "N"
        assert (identity == "Y") == (name == "baseline")
        check_output(f"{name} {identity}", solve(text), expected)
    print("injected-stdout wrapper exact witness")
    for name, text, expected in [
        ("baseline", record, "YYY"),
        ("unknown", record.replace("unsat", "unknown", 1), "NNN"),
        ("missing", record.replace("unsat\n", "", 1), "NNN"),
        ("extra", record + "sat\n", "NNN"),
        ("error", record + '(error "test")\n', "NNN"),
        ("wrong-tuple", edit(record, "(a 5)", "(a 4)"), "YNN"),
        ("wrong-boolean", edit(record, "(pack false)", "(pack true)"), "YNN"),
        ("no-models", "".join(x+"\n" for x in record.splitlines() if x in ("sat", "unsat")), "YNN"),
        ("spacing", edit(record, "(a 5)", "(a   5)"), "YNY"),
    ]:
        check_output(name, text, expected)


print(subprocess.check_output(["z3", "-version"], text=True).strip())
proof_trials()
checker_trials()
