from itertools import product
import inspect
from dispatch import fits
from reference import reference, loads
from examples import CASES

grid = list(product(range(1,11),repeat=4))
source = inspect.getsource(fits)
edits = [
    ('max(a, b, c)', 'min(a, b, c)'),
    ('max(a, b, c)', 'max(b, c)'),
    ('max(a, b, c)', 'max(a, c)'),
    ('max(a, b, c)', 'max(a, b)'),
    (') <= capacity', ') < capacity'),
    ('c <= 2', 'c < 2'),
    ('2 * capacity','capacity'),
    ('2 * capacity','3 * capacity'),
    ('a + b + c', 'a + b'),
    (' and ', ' or '),
]
def check(cond):
    if not cond: raise AssertionError('unexpected result')
def mutate(cases):
    for args,y in cases:
        check(fits(*args)==reference(*args)==y)
    print('Examples passed:',len(cases))
    killed=0
    for i,(before,after) in enumerate(edits,1):
        check(source.count(before)==1)
        env={}
        exec(compile(source.replace(before,after),'dispatch.py','exec'),env)
        f=env['fits']
        # A true regression on at least one input where the original is correct.
        witness=next(x for x in grid if f(*x)!=fits(*x) and fits(*x)==reference(*x))
        detected=any(f(*x)!=y for x,y in cases)
        killed+=detected
        print(i, 'caught' if detected else 'survived', 'regression',witness)
    print('Caught:',killed,'of',len(edits))
def compare():
    wrong=[x for x in grid if fits(*x)!=reference(*x)]
    print('Grid:',len(grid),'disagreements:',len(wrong),'false accepts:',sum(fits(*x) for x in wrong))
    fixed=[x for x in wrong if x[-1]==10]
    print('Capacity 10:',len(fixed),'of 1000')
    order=lambda x:(sum(x[:3]),x)
    smallest=min(fixed,key=order)
    print('Smallest by total then lexicographic at 10:',smallest,list(loads(*smallest)))
    print('Smallest across grid:',min(wrong,key=order))
    print('Original and reference on the new middle-position test:',fits(1,11,1,10),reference(1,11,1,10))
    for a,b,c,q in grid:
        x,y,z=sorted((a,b,c))
        check((z<=q and x+y<=q)==reference(a,b,c,q))
    print('Repaired rule matches reference on all 10000 tuples.')
if __name__=='__main__':
    mutate(CASES)
    mutate(CASES + [((1,11,1,10),False),((1,1,11,10),False)])
    compare()
