"""Proof obligations for the application frontier and readiness equations.

Each tuple gives one equation key, a unique lemma slug, a standalone SMT-LIB
context and a Boolean goal. Free constants are arbitrary. Check that the
context is satisfiable, then refute the negated goal under that context.

VECTOR. One arbitrary partition suffices for the pointwise argument. Abstract
positions form [0,f), even for a sparse log. A visible cut is the intersection
with H. Comparing visible records alone cannot detect an empty offset range.
The two-coordinate instance is the figure in the article.

READY. Induction over atomic controller steps, with no bound on their count.
A checkpoint C contains its own prefix identity, source, rule, state and cut.
Prefix is an abstract *exact history*, not a checksum or an endpoint ID.
F and I are the reference balance and set at a prefix. A validator compares
both fields against this reference. A separate, sound (possibly incomplete)
continuity check links that prefix to the source at the same cut. These are
contracts, not implementations of a storage engine or a continuity protocol.

A target carries the source identity and rule version it was captured for.
The environment must signal uncertainty before another observation of Ready.
A stable view may grow beyond the old cut. A changed identity, rule, or loss
of prefix continuity invalidates the latch before any replay or admission.
A replay step consumes one trusted next record from one of two dense streams.
The reference extension equations are the receipt algebra's one-step laws.
Repetition models replay, including duplicates. A real batch must implement
those steps atomically or expose only their committed prefixes. Restored or
rebuilt checkpoints can be arbitrary because both re-enter Validate.

The induction invariant connects a volatile validation latch to the checked
data. It does NOT assume that the target has been reached. The controller
must earn that conclusion on every transition into or staying in Ready.
Nothing here proves eventual progress, distributed snapshot consistency,
failure detection, or that a real implementation refines this model.
"""


_ORDER = """
(define-fun below ((o Int) (end Int)) Bool (and (>= o 0) (< o end)))
(define-fun covered ((a Int) (b Int) (c Int) (d Int)) Bool
  (and (<= a c) (<= b d)))
"""
_CUT = _ORDER + """
(declare-const f Int)
(declare-const g Int)
(declare-const o Int)
(declare-const visible Bool)
(assert (and (>= f 0) (>= g 0) (>= o 0)))
; One arbitrary triple (p,o,x). Its partition supplies f and g.
; The record is included when advancing past its position has completed.
(define-fun included ((end Int)) Bool (and visible (<= (+ o 1) end)))
"""

# saved and live identify exact prefixes at the same f, before a step.
# A saved history may be correct for its own data yet no longer match live.
_STATE = _ORDER + """
(declare-sort Prefix 0)
(declare-sort IdSet 0)
(declare-fun F (Prefix) Int)
(declare-fun I (Prefix) IdSet)
(declare-const saved Prefix)
(declare-const live Prefix)
(declare-const savedSource Int)
(declare-const source Int)
(declare-const savedRule Int)
(declare-const rule Int)
(declare-const b Int)
(declare-const D IdSet)
(declare-const f0 Int)
(declare-const f1 Int)
(declare-const t0 Int)
(declare-const t1 Int)
(declare-const tSource Int)
(declare-const tRule Int)
(define-fun inScope () Bool (and (= tSource source) (= tRule rule)))
(assert (and (>= f0 0) (>= f1 0) (>= t0 0) (>= t1 0)))
(define-fun V ((h Prefix) (amount Int) (seen IdSet)) Bool
  (and (= amount (F h)) (= seen (I h))))
(define-fun Validate () Int 0)
(define-fun Replay () Int 1)
(define-fun Ready () Int 2)
(define-fun Rebuild () Int 3)
(define-fun Blocked () Int 4)
(define-fun active ((m Int)) Bool (or (= m Replay) (= m Ready)))
(define-fun invariant ((m Int) (checked Bool) (same Bool) (compatible Bool)
                       (h Prefix) (amount Int) (seen IdSet)) Bool
  (and (<= Validate m) (<= m Blocked) (= checked (active m))
       (=> checked (and same compatible (V h amount seen)))))
(define-fun samePrefix () Bool (and (= savedSource source) (= saved live)))
(define-fun compatibleRule () Bool (= savedRule rule))
"""

# The source is re-observed at the old cut before advancing. An invalidation
# preempts even an already admitted unit. An interruption loses the latch.
_ENVIRONMENT = """
(declare-const mode Int)
(declare-const verified Bool)
(declare-const sourceNext Int)
(declare-const ruleNext Int)
(declare-const observed Prefix)
(declare-const continuous Bool)
(assert (=> continuous (= observed live)))
(define-fun stale () Bool
  (or (not continuous) (distinct sourceNext source) (distinct ruleNext rule)))
(declare-const interrupted Bool)
(declare-const evidence Bool)
(assert (=> evidence (= saved observed)))
(define-fun pass () Bool
  (and evidence (= savedSource sourceNext) (= savedRule ruleNext) (V saved b D)))
(declare-const canRebuild Bool)
(declare-const rebuilt Bool)
(declare-const newTarget Bool)
(declare-const target0 Int)
(declare-const target1 Int)
(assert (and (>= target0 0) (>= target1 0)))
(define-fun t0Next () Int (ite newTarget target0 t0))
(define-fun t1Next () Int (ite newTarget target1 t1))
"""

# A replay can append only at the frontier. Buffered results beyond a gap
# cannot enter the state. Offset ordering and receipt identity are distinct.
_REPLAY = """
(declare-const inputPending Bool)
(declare-const p Int)
(declare-const offset Int)
(declare-const x Int)
(assert (and (or (= p 0) (= p 1)) (>= offset 0)))
(define-fun nextOffset () Int (ite (= p 0) f0 f1))
(define-fun advance () Bool
  (and (not interrupted) (not stale) verified (= mode Replay)
       (not newTarget) inputPending (= offset nextOffset)))
(define-fun f0Next () Int (ite (and advance (= p 0)) (+ f0 1) f0))
(define-fun f1Next () Int (ite (and advance (= p 1)) (+ f1 1) f1))
(declare-fun extend (Prefix Int Int Int) Prefix)
(declare-fun member (IdSet Int) Bool)
(declare-fun insertId (IdSet Int) IdSet)
(declare-fun q (Int) Int)
(assert (> (q x) 0))
(define-fun added () Prefix (extend observed p offset x))
; Reference recurrence at this exact record. No mention of b or D.
(assert (=> advance (= (I added) (insertId (I observed) x))))
(assert (=> advance (= (F added)
  (+ (F observed) (ite (member (I observed) x) 0 (q x))))))
(define-fun savedNext () Prefix (ite advance (extend saved p offset x) saved))
(define-fun liveNext () Prefix (ite advance added observed))
(define-fun bNext () Int
  (ite (and advance (not (member D x))) (+ b (q x)) b))
(define-fun dNext () IdSet (ite advance (insertId D x) D))
(define-fun sameNext () Bool
  (and (= savedSource sourceNext) (= savedNext liveNext)))
(define-fun ruleOkNext () Bool (= savedRule ruleNext))
"""

# Validate accepts arbitrary candidates. Installing a fresh candidate after
# interruption or rebuild is covered by the base lemma for arbitrary data.
# The control transition into Validate discards all validation credit.
_CONTROL = """
(define-fun reached () Bool (and inScope (covered t0 t1 f0 f1)))
(define-fun runMode () Int
  (ite (not verified) Validate
  (ite (or newTarget advance) Replay
  (ite reached Ready Replay))))
(define-fun afterCheck () Int
  (ite pass Replay (ite canRebuild Rebuild Blocked)))
(define-fun modeNext () Int
  (ite (or stale interrupted) Validate
  (ite (= mode Validate) afterCheck
  (ite (= mode Rebuild) (ite (and canRebuild rebuilt) Validate Blocked)
  (ite (= mode Blocked) Blocked runMode)))))
(define-fun checkedNext () Bool
  (and (not stale) (not interrupted)
       (or (and (= mode Validate) pass) (and (active mode) verified))))
(define-fun safeNext () Bool
  (invariant modeNext checkedNext sameNext ruleOkNext liveNext bNext dNext))
(define-fun readyClaim () Bool
  (and sameNext (V liveNext bNext dNext) (covered t0Next t1Next f0Next f1Next)
       (not newTarget) (= tSource sourceNext) (= tRule ruleNext)))
"""
_STEP = _STATE + _ENVIRONMENT + _REPLAY + _CONTROL
_REACHABLE = _STEP + """
(assert (invariant mode verified samePrefix compatibleRule live b D))
"""


def obligations():
    """Pointwise frontier lemmas and safety of the two-input controller."""
    return [
        ("vector", "cut-membership", _CUT,
         """(and (= (included f) (and visible (< o f)))
                 (not (included 0))
                 (= (included (+ f 1)) (or (included f) (and visible (= o f)))))"""),
        ("vector", "prefix-inclusion", _CUT + "(assert (<= f g))\n",
         """(and (=> (below o f) (below o g))
                 (=> (included f) (included g))
                 (= (included g) (or (included f) (and visible (<= f o) (< o g)))))"""),
        # Reverse direction. A component with f > g supplies its own
        # separating abstract offset g, whether or not H has a record there.
        ("vector", "separating-offset", _CUT + "(assert (> f g))\n",
         "(and (below g f) (not (below g g)))"),
        ("vector", "product-order", _CUT + """
(declare-const f1 Int)
(declare-const g1 Int)
(assert (and (>= f1 0) (>= g1 0)))
""",
         """(= (covered f f1 g g1)
               (and (=> (below g f) (below g g)) (=> (below g1 f1) (below g1 g1))))"""),
        ("vector", "incomparable-frontiers", _ORDER,
         """(and (covered 1 2 4 2) (covered 1 2 1 3)
                 (not (covered 4 2 1 3)) (not (covered 1 3 4 2))
                 (below 1 4) (not (below 1 1)) (below 2 3) (not (below 2 2)))"""),
        ("ready", "controller-base", _STATE,
         """(and (invariant Validate false samePrefix compatibleRule live b D)
                 (distinct Validate Ready))"""),
        ("ready", "controller-step", _REACHABLE, "safeNext"),
        ("ready", "ready-safety", _REACHABLE, "(=> (= modeNext Ready) readyClaim)"),
        # No induction hypothesis in the validation, rejection or invalidation
        # checks. Even an arbitrary snapshot must pass each independent test.
        ("ready", "accept-checkpoint", _STEP + """
(assert (and (= mode Validate) (not interrupted) (not stale) pass))
""", "(and (= modeNext Replay) checkedNext sameNext ruleOkNext (V liveNext bNext dNext))"),
        ("ready", "reject-checkpoint", _STEP + """
(assert (and (= mode Validate) (not interrupted) (not stale)
             (or (not evidence) (distinct savedSource sourceNext)
                 (distinct savedRule ruleNext) (not (V saved b D)))))
""", "(and (not checkedNext) (= modeNext (ite canRebuild Rebuild Blocked)))"),
        ("ready", "withdraw-on-change", _STEP + """
(assert (or (distinct observed live) (distinct sourceNext source)
            (distinct ruleNext rule) (not continuous) interrupted))
""", "(and (= modeNext Validate) (not checkedNext) (not advance))"),
        ("ready", "no-unverified-admission", _STEP + """
(assert (or (= mode Blocked) (not verified)))
""", "(and (distinct modeNext Ready) (not advance))"),
        ("ready", "replay-preserves-state", _REACHABLE + "(assert advance)\n",
         """(and (= modeNext Replay) checkedNext sameNext ruleOkNext (V liveNext bNext dNext)
                 (covered f0 f1 f0Next f1Next) (= (+ f0Next f1Next) (+ f0 f1 1)))"""),
        ("ready", "replay-coordinate", _REACHABLE + "(assert advance)\n",
         """(and (= f0Next (+ f0 (ite (= p 0) 1 0)))
                 (= f1Next (+ f1 (ite (= p 1) 1 0))))"""),
        ("ready", "buffer-past-gap", _REACHABLE + """
(assert (and (= mode Replay) inputPending (> offset nextOffset)))
""", "(and (not advance) (= f0Next f0) (= f1Next f1) (= bNext b) (= dNext D))"),
        ("ready", "admit-at-target", _REACHABLE + """
(assert (and (= mode Replay) (not stale) (not interrupted) (not inputPending)
             inScope (not newTarget) (>= f0 t0) (>= f1 t1)))
""", "(and (= modeNext Ready) readyClaim)"),
        ("ready", "reject-other-target-domain", _REACHABLE + """
(assert (or (distinct tSource source) (distinct tRule rule)))
""", "(distinct modeNext Ready)"),
        ("ready", "retarget-before-serving", _REACHABLE + """
(assert (and (= mode Ready) newTarget (not stale) (not interrupted)))
""", "(and (= modeNext Replay) safeNext (not advance))"),
    ]
