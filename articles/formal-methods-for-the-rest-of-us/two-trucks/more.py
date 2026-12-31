"""Small experiments for the article. Run with python more.py."""
from itertools import permutations, product
from dispatch import fits
from reference import reference

def loading(orders, q):
    for bits in product((0,1), repeat=len(orders)):
        if all(sum(x for x,b in zip(orders,bits) if b==t)<=q for t in (0,1)):
            return bits
    return None

def check(orders, q, witness):
    # Every order position gets exactly one truck, even for equal orders.
    if witness is None or len(witness)!=len(orders): return False
    remaining=[q,q]
    for i,truck in enumerate(witness):
        if truck not in (0,1): return False
        remaining[truck]-=orders[i]
    return min(remaining)>=0

bad=wrong=0
for a,b,c,q in product(range(1,11),repeat=4):
    orders=(a,b,c)
    bad+=any(fits(*p,q)!=fits(*orders,q) for p in permutations(orders))
    w=loading(orders,q)
    assert check(orders,q,w)==reference(*orders,q)
    wrong+=fits(*orders,q) and w is None
print('Permutation violations, original:',bad,'yes without loading:',wrong)
assert (bad,wrong)==(0,200)
assert not check((5,6,6),10,(0,1))
assert not check((5,6,6),10,(0,1,1))
assert check((5,5,6),10,(0,0,1))
for orders in [(4,4,4,8),(2,8,5,5)]:
    w=loading(orders,10)
    print(orders,'summary:',len(orders),sum(orders),max(orders),'assignment:',w)
    assert check(orders,10,w)==(orders[0]==2)
assert (fits(1,1,3,3) and not fits(1,1,4,3))
assert reference(1,1,3,3) and not reference(1,1,4,3)
