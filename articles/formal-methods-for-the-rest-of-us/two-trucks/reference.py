from itertools import product

def loads(a,b,c,capacity):
    for choice in product((0,1), repeat=3):
        trucks = [0,0]
        for truck,order in zip(choice,(a,b,c)):
            trucks[truck] += order
        yield tuple(trucks)

def reference(*args):
    return any(max(pair) <= args[-1] for pair in loads(*args))
