"""SMT-LIB proof obligations for the article's work, count and queue equations.

The caller checks the assumptions for SAT, then the assumptions with the
negated goal for UNSAT. Free constants in each implication are arbitrary.
The work proof uses ordinary induction on natural numbers, with the base
and successor cases discharged separately. Work is counted in operations,
not seconds. Queue rates and time are exact reals in a constant-rate fluid
model. No stochastic arrivals, indivisible jobs or startup delays are modeled.
"""


# Rescanning after message k visits k records. Updating the membership index
# performs one lookup per message, including a retry. The auxiliary sum follows
# the defining recurrence of the finite sum. Cross-multiplication keeps the
# induction invariant in integer arithmetic and rules out any rounding.
_WORK = """
(define-fun exact ((n Int) (sigma Int) (visits Int) (lookups Int)) Bool
  (and (>= n 0) (= visits sigma)
       (= (* 2 sigma) (* n (+ n 1))) (= lookups n)))
"""
_WORK_VARS = """
(declare-const n Int)
(declare-const sigma Int)
(declare-const visits Int)
(declare-const lookups Int)
(assert (exact n sigma visits lookups))
"""


# A history is a word over three fixed IDs, repetitions allowed. A word of
# length n admits n+1 restart positions, including both ends. Expand every
# power as literal multiplication, leaving both sums to the solver.
def _finite_sums():
    powers = ["1"] + ["(* " + " ".join(["3"] * n) + ")" for n in range(1, 7)]
    weighted = [f"(* (+ {n} 1) {power})" for n, power in enumerate(powers)]
    return (
        "(define-fun histories () Int (+ " + " ".join(powers) + "))\n"
        "(define-fun cuts () Int (+ " + " ".join(weighted) + "))\n"
    )


# A work-conserving server with constant input and capacity rates completes
# as much work as both cumulative supply and service capacity permit. Service
# that could not be used is the regulator. The interval obligation verifies
# growth and capacity bounds. The minimality obligation verifies that this
# regulator covers every earlier shortfall and is no larger than any other
# nonnegative correction covering the current shortfall.
_QUEUE = """
(declare-const initial Real)
(declare-const arrivals Real)
(declare-const service Real)
(assert (and (>= initial 0.0) (>= arrivals 0.0) (>= service 0.0)))
(define-fun supply ((x Real)) Real (+ initial (* arrivals x)))
(define-fun capacity ((x Real)) Real (* service x))
(define-fun completed ((x Real)) Real
  (ite (<= (capacity x) (supply x)) (capacity x) (supply x)))
(define-fun unused ((x Real)) Real (- (capacity x) (completed x)))
(define-fun lag ((x Real)) Real (+ (- (supply x) (capacity x)) (unused x)))
(define-fun net ((x Real)) Real (+ initial (* (- arrivals service) x)))
"""
_TIME = """
(declare-const t Real)
(assert (>= t 0.0))
"""
_INTERVAL = """
(declare-const s Real)
(assert (and (>= s 0.0) (<= s t)))
"""
_FAST = """
(assert (> service arrivals))
(define-fun catchTime () Real (/ initial (- service arrivals)))
"""


def obligations():
    """Return standalone (equation ID, lemma ID, assumptions, boolean goal) tuples."""
    return [
        ("work", "work-base", _WORK,
         "(exact 0 0 0 0)"),
        ("work", "work-successor", _WORK + _WORK_VARS,
         """(let ((k (+ n 1)))
              (exact k (+ sigma k) (+ visits k) (+ lookups 1)))"""),
        ("work", "work-exact-division", _WORK + _WORK_VARS,
         """(let ((product (* n (+ n 1))))
              (and (= (mod product 2) 0) (= sigma (div product 2))
                   (= visits (div product 2)) (= lookups n)))"""),
        ("work", "work-eighty-thousand", _WORK + _WORK_VARS + "(assert (= n 80000))\n",
         "(and (= visits 3200040000) (= lookups 80000))"),
        ("count", "count-histories-and-cuts", _finite_sums(),
         "(and (= histories 1093) (= cuts 7108) (= (* 3 cuts) 21324))"),
        ("queue", "queue-initial", _QUEUE,
         "(and (= (lag 0.0) initial) (= (unused 0.0) 0.0) (= (completed 0.0) 0.0))"),
        ("queue", "queue-interval", _QUEUE + _TIME + _INTERVAL,
         """(let ((done (- (completed t) (completed s)))
                  (budget (* service (- t s))))
              (and (>= done 0.0) (<= done budget)
                   (>= (unused t) (unused s))
                   (=> (> (lag t) 0.0) (= done budget))
                   (=> (> (unused t) (unused s)) (= (lag t) 0.0))))"""),
        ("queue", "queue-minimal-regulator", _QUEUE + _TIME + _INTERVAL + """
(declare-const correction Real)
(assert (and (>= correction 0.0) (>= (+ (net t) correction) 0.0)))
""",
         """(and (>= (unused t) 0.0)
                 (>= (+ (net s) (unused t)) 0.0)
                 (<= (unused t) correction))"""),
        ("queue", "queue-closed-form", _QUEUE + _TIME,
         """(and (= (lag t) (ite (> (net t) 0.0) (net t) 0.0))
                 (>= (lag t) 0.0) (<= (lag t) (supply t)))"""),
        # Equivalence gives both directions for every nonnegative time:
        # strictly positive before the first hit and zero at and after it.
        ("queue", "queue-first-hit", _QUEUE + _TIME + _FAST,
         """(and (>= catchTime 0.0)
                 (= (* (- service arrivals) catchTime) initial)
                 (= (lag catchTime) 0.0)
                 (= (> (lag t) 0.0) (< t catchTime))
                 (= (= (lag t) 0.0) (>= t catchTime)))"""),
        ("queue", "queue-zero-initial", _QUEUE + _TIME + _FAST + "(assert (= initial 0.0))\n",
         "(and (= catchTime 0.0) (= (lag t) 0.0))"),
        ("queue", "queue-no-catch", _QUEUE + _TIME + """
(assert (and (> initial 0.0) (<= service arrivals)))
""",
         """(and (> (lag t) 0.0) (>= (lag t) initial)
                 (=> (= service arrivals) (= (lag t) initial))
                 (=> (and (< service arrivals) (> t 0.0)) (> (lag t) initial)))"""),
        *[
            ("queue", f"queue-example-{rate}", _QUEUE + f"""
(assert (= initial 6000.0))
(assert (= service 120.0))
(assert (= arrivals {rate}.0))
""" + (_FAST if rate == 100 else ""),
             f"(and (= (lag (* 5.0 60.0)) {waiting}.0) "
             + ("(= catchTime 300.0)" if rate == 100 else "(>= (lag 300.0) initial)") + ")")
            for rate, waiting in [(100, 0), (120, 6000), (130, 9000)]
        ],
    ]
