"""Replay the SMT-LIB file. Use the Z3 CLI or a local shared library."""
from pathlib import Path
import shutil, subprocess, re
path=Path(__file__).with_name('proof.smt2')
if shutil.which('z3'):
    result=subprocess.check_output(['z3','-smt2',str(path)],text=True)
else:
    import ctypes as ct, ctypes.util
    lib=ct.util.find_library('z3')
    if not lib: raise SystemExit('Install the Z3 command-line executable and add it to PATH.')
    z=ct.CDLL(lib)
    P,S=ct.c_void_p,ct.c_char_p
    def call(name,ret,*args):
        f=getattr(z,'Z3_'+name)
        f.argtypes=args
        f.restype=ret
        return f
    cfg=call('mk_config',P)()
    ctx=call('mk_context',P,P)(cfg)
    call('del_config',None,P)(cfg)
    result=call('eval_smtlib2_string',S,P,S)(ctx,path.read_bytes()).decode()
    call('del_context',None,P)(ctx)
print(result.strip())
if re.findall(r'(?m)^(sat|unsat|unknown)\s*$',result)!=['sat','unsat','unsat','unsat','unsat','sat'] or 'error' in result:
    raise SystemExit('Unexpected solver result')
