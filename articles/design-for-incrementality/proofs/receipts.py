"""Verification conditions for the receipt algebra. No executable imports.

Characteristic functions for sets. One arbitrary ID gives a pointwise proof
for any universe. To lift a per-ID sum to an arbitrary finite support, prove
the empty fold and the successor step for arbitrary previous totals. In
addition, instantiate the whole algebra on three IDs with symbolic positive
quantities and a symbolic choice of the next receipt. Histories have no length
bound, but these last instantiations have a fixed universe of three IDs.
"""
def obligations():
    out=[]
    def add(eq,name,decl,goal):out.append((eq,name,decl,goal))
    def const(ns,t):return ''.join(f'(declare-const {n} {t})\n' for n in ns.split())
    def assume(e):return '(assert '+e+')\n'
    def both(*args):return '(and '+' '.join(args)+')'
    def eq(a,b):return f'(= {a} {b})'
    def total(xs):return '(+ '+' '.join(xs)+')'
    def weight(q,a):return f'(ite {a} {q} 0)'
    # I(H) is extensional occurrence. Its empty case and append equation
    # are derived from counting occurrences, independently of set insertion.
    one=const('seenCount q','Int')+const('hit','Bool')+assume('(and (>= seenCount 0) (> q 0))')
    old='(> seenCount 0)'
    new='(> (+ seenCount (ite hit 1 0)) 0)'
    delta='(ite (and hit (= seenCount 0)) q 0)'
    add('receipts','occurrence-base','',both('(not (> 0 0))','(= (ite (> 0 0) 12 0) 0)'))
    add('receipts','occurrence-append',one,eq(new,'(or (> seenCount 0) hit)'))
    add('receipts','distinct-contribution',one,
        eq(weight('q',new),'(+ '+weight('q',old)+' '+delta+')'))
    # sum over a list of distinct IDs: old sum + per-ID changes = new sum.
    add('receipts','finite-fold-base','','(= (+ 0 0) 0)')
    partial=const('a b c','Int')+assume('(= (+ a b) c)')
    add('receipts','finite-fold-step',one+partial,
        eq(f'(+ (+ a {weight("q",old)}) (+ b {delta}))', f'(+ c {weight("q",new)})'))
    # Abstract deterministic updater. H1, H2 and z are arbitrary. Correctness
    # of the two runs is the premise. Equality of answers is not a premise.
    mem='''(declare-sort History 0)
(declare-sort Memory 0)
(declare-const h1 History)
(declare-const h2 History)
(declare-const z History)
(declare-fun append (History History) History)
(declare-fun remember (History) Memory)
(declare-fun resume (Memory History) Int)
(declare-fun reference (History) Int)
(assert (= (remember h1) (remember h2)))
(assert (= (resume (remember h1) z) (reference (append h1 z))))
(assert (= (resume (remember h2) z) (reference (append h2 z))))
'''
    add('forget','indistinguishable-continuations',mem,'(= (reference (append h1 z)) (reference (append h2 z)))')
    add('forget','separating-retry',const('b q','Int')+const('left right','Bool')+assume('(and (> q 0) (distinct left right))'),
        '(distinct (+ b (ite left 0 q)) (+ b (ite right 0 q)))')
    # Each new ID doubles the subsets and adds one possible equal-size total.
    # A subset is a bit string. Use the induction hypothesis that existing
    # ranks are exactly [0,pow). Appending a bit maps to 2*rank + bit.
    # Check bounds, injectivity, and a constructive inverse over [0,2*pow).
    add('forget','empty-universe',const('rank size','Int')+
        assume('(and (<= 0 rank) (< rank 1) (<= 0 size) (<= size 0))'),
        '(and (= rank 0) (= size 0) (= (* 12 size) 0))')
    ranks=const('pow r s i j','Int')+assume('''(and (> pow 0) (<= 0 r) (< r pow)
        (<= 0 s) (< s pow) (<= 0 i) (<= i 1) (<= 0 j) (<= j 1))''')
    add('forget','subset-encoding',ranks,'''(let ((a (+ (* 2 r) i)) (b (+ (* 2 s) j)))
        (and (<= 0 a) (< a (* 2 pow)) (= (= a b) (and (= r s) (= i j)))))''')
    add('forget','subset-inverse',const('pow a','Int')+
        assume('(and (> pow 0) (<= 0 a) (< a (* 2 pow)))'),
        '''(let ((r (div a 2)) (i (mod a 2)))
         (and (<= 0 r) (< r pow) (<= 0 i) (<= i 1) (= (+ (* 2 r) i) a)))''')
    add('forget','total-range',const('n size a b','Int')+
        assume('(and (>= n 0) (<= 0 size) (<= size (+ n 1)))'),
        '''(let ((previous (ite (> size n) n size)) (bit (ite (> size n) 1 0)))
          (and (<= 0 previous) (<= previous n) (= (+ previous bit) size)
               (= (= (* 12 a) (* 12 b)) (= a b))))''')
    add('forget','subset-doubling',const('sets outcomes pow n','Int')+assume('(and (>= n 0) (> pow 0) (= sets pow) (= outcomes (+ n 1)))'),
        both('(= (+ sets sets) (* 2 pow))','(= (+ outcomes 1) (+ (+ n 1) 1))'))
    # Independent reference per ID. An occurrence count can be arbitrarily
    # large. The updater below tests its own set, not the counts.
    indices=range(3)
    decl=const('n0 n1 n2 q0 q1 q2 b x','Int')+const('d0 d1 d2','Bool')
    decl+=assume('(and (<= 0 x) (< x 3))')
    for j in indices:decl+=assume(f'(and (>= n{j} 0) (> q{j} 0))')
    ref=[f'(> n{j} 0)' for j in indices]
    later=[f'(> (+ n{j} (ite (= x {j}) 1 0)) 0)' for j in indices]
    keys=[f'd{j}' for j in indices]
    inserted=[f'(or d{j} (= x {j}))' for j in indices]
    def F(flags):return total(weight('q'+str(j),flags[j]) for j in indices)
    def same(a,b):return both(*(eq(x,y) for x,y in zip(a,b)))
    inv=both(eq('b',F(ref)),same(keys,ref))
    # For arbitrary ID i, when the current total is correct, the one-message
    # retry test is equivalent to membership being right at i. Quantifying
    # over i yields equality of sets by extensionality, as q(i) is positive.
    add('invar','one-step-characterisation',const('total b q','Int')+const('saved occurred','Bool')+
        assume('(> q 0)'), '(= (and (= b total) (= saved occurred)) (and (= b total) (= (+ b (ite saved 0 q)) (+ total (ite occurred 0 q)))))')
    lookup='(ite (= x 0) d0 (ite (= x 1) d1 d2))'
    price='(ite (= x 0) q0 (ite (= x 1) q1 q2))'
    program=f'(ite {lookup} b (+ b {price}))'
    indicator=f'(+ b (* {price} (ite (not {lookup}) 1 0)))'
    # A single arbitrary ID i. held is membership of i, seenX of x.
    add('update','pointwise-indicator',const('b q','Int')+const('held seenX sameId','Bool')+
        assume('(and (> q 0) (=> sameId (= held seenX)))'),
        '''(and (= (ite seenX b (+ b q)) (+ b (* q (ite (not seenX) 1 0))))
                 (= (ite sameId true held) (or held sameId)))''')
    add('update','branch-to-indicator',decl,both(eq(program,indicator),*[
        eq(f'(ite (= x {j}) true d{j})',inserted[j]) for j in indices]))
    add('update','singleton-delta',decl,
        eq(F(inserted),f'(+ {F(keys)} (ite {lookup} 0 {price}))'))
    add('step','invariant-base',decl+assume(both('(= b 0)',*[
        f'(and (= n{j} 0) (not d{j}))' for j in indices])),inv)
    add('step','invariant-step',decl+assume(inv),both(eq(program,F(later)),same(inserted,later)))
    # Dimension-independent form: fold over any finite set, split on x.
    add('step','all-other-ids',one+const('held','Bool')+assume(eq('held',old)),
        both(eq(new,'(or held hit)'),eq(weight('q',new),f'(+ {weight("q","held")} (ite (and hit (not held)) q 0))')))
    add('step','arbitrary-support',one+const('others b','Int')+assume('hit')+
        assume(f'(= b (+ others {weight("q",old)}))'),
        eq(f'(ite {old} b (+ b q))',f'(+ others {weight("q",new)})'))
    # The restored subset is fixed, the suffix is arbitrary and can be empty.
    # A suffix adds each unseen ID exactly once, by invariant-step applied
    # from that subset with an arbitrary constant balance offset.
    lost=const('p d z','Bool')+assume('(=> d p)')
    def terms(p,d,z):
        before=weight('12',p)
        added=weight('12',f'(and {z} (not {d}))')
        after=weight('12',f'(or {p} {z})')
        missing=weight('1',f'(and {p} (not {d}) {z})')
        return (f'(+ {before} {added})',after,missing)
    r,a,k=terms('p','d','z')
    add('error','per-id',lost,eq(f'(- {r} {a})',f'(* 12 {k})'))
    add('error','error-fold-base','','(= (- 0 0) (* 12 0))')
    add('error','error-fold-step',lost+const('charged trueSum count','Int')+
        assume('(= (- charged trueSum) (* 12 count))'),
        eq(f'(- (+ charged {r}) (+ trueSum {a}))',f'(* 12 (+ count {k}))'))
    # Verify the suffix update rule for arbitrary steps, including retries.
    add('error','suffix-base',lost,eq('(ite (and false (not d)) 12 0)','0'))
    add('error','suffix-step',lost+const('hit','Bool'),
        eq('(+ (ite (and z (not d)) 12 0) (ite (and hit (not (or d z))) 12 0))',
           '(ite (and (or z hit) (not d)) 12 0)'))
    trip=const('p0 p1 p2 d0 d1 d2 z0 z1 z2','Bool')
    trip+=assume(both(*(f'(=> d{i} p{i})' for i in indices)))
    charged,actual,forgot=zip(*(terms('p'+str(i),'d'+str(i),'z'+str(i)) for i in indices))
    add('error','three-ids',trip,eq(f'(- {total(charged)} {total(actual)})',f'(* 12 {total(forgot)})'))
    return out
