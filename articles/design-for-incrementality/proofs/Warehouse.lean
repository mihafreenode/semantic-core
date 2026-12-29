import Std

/- The possible IDs are 0,...,n-1. Retrying is always legal.
   Neither the reference nor the transition calls the other. -/
namespace Warehouse
abbrev History := List Nat
abbrev Keys := Nat → Bool
abbrev State := Nat × Keys
def ids (h : History) : Keys := fun i => decide (i ∈ h)
def put (d : Keys) (x : Nat) : Keys := fun i => decide (i = x) || d i
def total (q : Nat → Nat) (u : List Nat) (d : Keys) :=
  ((u.filter d).map q).sum
def fresh (n : Nat) (q : Nat → Nat) (h : History) := total q (List.range n) (ids h)
def empty : State := (0, fun _ => false)
def step (q : Nat → Nat) (s : State) (x : Nat) : State :=
  (if s.2 x then s.1 else s.1 + q x, put s.2 x)
def valid (n : Nat) (q : Nat → Nat) (h : History) (s : State) :=
  s.1 = fresh n q h ∧ s.2 = ids h
def legal (n : Nat) (h : History) := ∀ i ∈ h, i < n

variable {n x : Nat} {q : Nat → Nat} {h z : History} {s : State}

theorem occurrence (h : History) (x : Nat) : ids (h ++ [x]) = put (ids h) x := by
  funext i
  simp [ids, put, Bool.or_comm]

theorem indicator (q : Nat → Nat) (s : State) (x : Nat) :
    (step q s x).1 = s.1 + q x * (if s.2 x then 0 else 1) := by
  cases hx : s.2 x <;> simp [step, hx]

theorem delta (q : Nat → Nat) (u : List Nat) (d : Keys) (x : Nat) (hu : u.Nodup) :
    total q u (put d x) = total q u d + (if x ∈ u ∧ d x = false then q x else 0) := by
  induction u with
  | nil => simp [total]
  | cons i u ih =>
    obtain ⟨absent, nd⟩ := List.nodup_cons.mp hu
    specialize ih nd
    unfold total at *
    by_cases e : i = x
    · subst i
      cases hd : d x <;> simp [List.filter_cons, put, hd, absent] at ih ⊢ <;> omega
    · cases hd : d i <;> simp [List.filter_cons, put, hd, e, Ne.symm e] at ih ⊢ <;> omega

theorem appendFresh (h : History) (hx : x < n) :
    fresh n q (h ++ [x]) = fresh n q h + if ids h x then 0 else q x := by
  unfold fresh
  rw [occurrence, delta _ _ _ _ List.nodup_range]
  cases hd : ids h x <;> simp [hx, hd]

theorem base (n : Nat) (q : Nat → Nat) : valid n q [] empty := by
  have no : ids [] = fun _ => false := by funext i; simp [ids]
  have zero (u : History) : u.filter (fun _ => false) = [] := by
    induction u <;> simp_all
  simp [valid, empty, no, fresh, total, zero]

theorem preserve (v : valid n q h s) (hx : x < n) :
    valid n q (h ++ [x]) (step q s x) := by
  unfold valid
  rw [appendFresh h hx, occurrence]
  cases hd : ids h x <;> simp [step, v.1, v.2, hd]

theorem run (v : valid n q h s) (hz : legal n z) :
    valid n q (h ++ z) (z.foldl (step q) s) := by
  induction z generalizing h s with
  | nil => simpa
  | cons i z ih =>
    have hi := hz i (by simp)
    simpa using ih (preserve v hi) (fun j hj => hz j (by simp [hj]))

theorem splitRun (p z : History) (s : State) (q : Nat → Nat) :
    (p ++ z).foldl (step q) s = z.foldl (step q) (p.foldl (step q) s) :=
  List.foldl_append

-- Any deterministic representation. Only current readout and one-step laws.
structure Machine (n : Nat) (q : Nat → Nat) (M : Type) where
  mem : History → M
  next : M → Nat → M
  view : M → Nat
  now : ∀ h, legal n h → view (mem h) = fresh n q h
  advance : ∀ h x, legal n h → x < n → mem (h ++ [x]) = next (mem h) x

theorem appendLegal (hh : legal n h) (hz : legal n z) : legal n (h ++ z) := by
  intro i hi
  exact (List.mem_append.mp hi).elim (hh i) (hz i)

variable {M : Type} {a b : History}
theorem continuation (m : Machine n q M) (ha : legal n a) (hb : legal n b)
    (same : m.mem a = m.mem b) (hz : legal n z) :
    fresh n q (a ++ z) = fresh n q (b ++ z) := by
  induction z generalizing a b with
  | nil => simp [← m.now a ha, ← m.now b hb, same]
  | cons i z ih =>
    have hi := hz i (by simp)
    have one : legal n [i] := by simp [legal, hi]
    have eq : m.mem (a ++ [i]) = m.mem (b ++ [i]) := by
      rw [m.advance _ _ ha hi, m.advance _ _ hb hi, same]
    simpa using ih (appendLegal ha one) (appendLegal hb one) eq
      (fun j hj => hz j (by simp [hj]))

def dozen (_ : Nat) := 12
def word (n k : Nat) := (List.range n).filter k.testBit

-- Non-vacuity of the machine contract. Reading and stepping the
-- concrete representation gives one implementation for every n and q.
def concrete (n : Nat) (q : Nat → Nat) : Machine n q State where
  mem h := h.foldl (step q) empty
  next := step q
  view := Prod.fst
  now h hh := by simpa using (run (base n q) hh).1
  advance h x _ _ := by simp [List.foldl_append]

-- Construct an injection from the 2^n ranks into reachable memories.
theorem lowerBound (m : Machine n dozen M) (i j : Fin (2^n))
    (same : m.mem (word n i.val) = m.mem (word n j.val)) : i = j := by
  have hw (k : Nat) : legal n (word n k) := by
    intro x hx
    exact List.mem_range.mp (List.mem_filter.mp hx).1
  have equal (z : History) := continuation (z := z) m (hw _) (hw _) same
  have current := equal (z := []) (by simp [legal])
  simp only [List.append_nil] at current
  apply Fin.ext
  apply Nat.eq_of_testBit_eq
  intro x
  by_cases hx : x < n
  · have retry := equal (z := [x]) (by simp [legal, hx])
    rw [appendFresh _ hx, appendFresh _ hx, current] at retry
    cases hi : i.val.testBit x <;> cases hj : j.val.testBit x <;>
      simp [ids, word, hx, hi, hj, dozen] at retry ⊢
  · have le := Nat.pow_le_pow_right (n := 2) (by decide) (Nat.le_of_not_gt hx)
    rw [Nat.testBit_lt_two_pow (Nat.lt_of_lt_of_le i.isLt le),
        Nat.testBit_lt_two_pow (Nat.lt_of_lt_of_le j.isLt le)]

-- The balance may start at ANY offset from the value of the index.
theorem suffix (s : State) (hz : legal n z) (q : Nat → Nat) :
    let r := z.foldl (step q) s
    r.1 + total q (List.range n) s.2 = s.1 + total q (List.range n) r.2 ∧
    ∀ i, r.2 i = (s.2 i || ids z i) := by
  induction z generalizing s with
  | nil => simp [ids]
  | cons i z ih =>
    have hi := hz i (by simp)
    obtain ⟨bal, keys⟩ := ih (step q s i) (fun j hj => hz j (by simp [hj]))
    constructor
    · have diff := delta q (List.range n) s.2 i List.nodup_range
      simp only [List.foldl_cons]
      cases hd : s.2 i <;> simp [step, hd, hi] at diff bal ⊢ <;> omega
    · intro j
      simp only [List.foldl_cons, keys]
      simp [step, put, ids, Bool.or_assoc, Bool.or_comm, Bool.or_left_comm]

def lost (p d z : Keys) : Keys := fun i => p i && !d i && z i

theorem partition (u : History) (p d z : Keys) (sub : ∀ i, d i = true → p i = true) :
    total dozen u p + total dozen u (fun i => d i || z i) =
    total dozen u d + total dozen u (fun i => p i || z i) + 12 * (u.filter (lost p d z)).length := by
  induction u with
  | nil => simp [total]
  | cons i u ih =>
    have hi := sub i
    unfold total at *
    cases hp : p i <;> cases hd : d i <;> cases hz : z i <;>
      simp [List.filter_cons, lost, hp, hd, hz, dozen] at hi ih ⊢ <;> omega

theorem overcount (p : History) (d : Keys) (sub : ∀ i, d i = true → ids p i = true)
    (hz : legal n z) :
    (z.foldl (step dozen) (fresh n dozen p, d)).1 =
    fresh n dozen (p ++ z) + 12 * ((List.range n).filter (lost (ids p) d (ids z))).length := by
  obtain ⟨bal, keys⟩ := suffix (fresh n dozen p, d) hz dozen
  rw [funext keys] at bal
  have union : ids (p ++ z) = fun i => ids p i || ids z i := by
    funext i
    simp [ids]
  unfold fresh at *
  rw [union]
  have parts := partition (List.range n) (ids p) d (ids z) sub
  dsimp only at bal
  omega

def work : Nat → Nat × Nat
  | 0 => (0,0)
  | k+1 => ((work k).1 + (k+1), (work k).2 + 1)

theorem cost (k : Nat) : 2 * (work k).1 = k * (k+1) ∧ (work k).2 = k := by
  induction k with
  | zero => decide
  | succ k ih =>
    simp only [work, Nat.mul_add, Nat.add_mul, Nat.one_mul, Nat.mul_one] at *
    omega

theorem visits (k : Nat) : (work k).1 = k * (k+1) / 2 := by
  have h := (cost k).1
  omega

theorem totalRange (n : Nat) (h : History) :
    ∃ k ≤ n, fresh n dozen h = 12 * k := by
  refine ⟨((List.range n).filter (ids h)).length, ?_, ?_⟩
  · simpa using List.length_filter_le (ids h) (List.range n)
  · unfold fresh total
    generalize (List.range n).filter (ids h) = u
    induction u with
    | nil => rfl
    | cons i u ih =>
      rw [List.map_cons, List.sum_cons, List.length_cons, Nat.mul_succ, ih]
      exact Nat.add_comm _ _

theorem reachableTotal (k n : Nat) (hk : k ≤ n) :
    legal n (List.range k) ∧ fresh n dozen (List.range k) = 12 * k := by
  constructor
  · intro i hi
    exact Nat.lt_of_lt_of_le (List.mem_range.mp hi) hk
  · have eq : (List.range n).filter (ids (List.range k)) = List.range k := by
      induction n with
      | zero => have : k = 0 := by omega
                simp [this]
      | succ n ih =>
        by_cases e : k = n+1
        · subst k
          exact List.filter_eq_self.mpr (fun i hi => by simp [ids, hi])
        · rw [List.range_succ, List.filter_append, ih (by omega)]
          have ge : ¬ n < k := by omega
          simp [ids, ge]
    unfold fresh total
    rw [eq]
    have len (u : History) : (u.map dozen).sum = 12 * u.length := by
      induction u with
      | nil => rfl
      | cons i u ih =>
        rw [List.map_cons, List.sum_cons, List.length_cons, Nat.mul_succ, ih]
        exact Nat.add_comm _ _
    rw [len, List.length_range]

-- The cost and the numbers in the retry, replacement and frontier figures.
example : (80000 * (80000+1) / 2 : Nat) = 3200040000 := by decide
example : fresh 3 dozen [0,1] = 24 ∧ fresh 3 dozen [0,1,0] = 24 ∧
    fresh 3 dozen [0,2,0] = 24 ∧ fresh 3 dozen [0,2,0,1] = 36 ∧
    fresh 3 dozen [0,0,0] = 12 ∧ fresh 3 dozen [0,1,0,2,0,0] = 36 ∧
    (step dozen (24, ids [0,1,0]) 1).1 = 24 ∧
    (step dozen (24, ids [1]) 0).1 = 36 := by decide

/- A source generation fixes the record at every delivered position.
   Only dense, available prefixes may be consumed. A new generation or
   rule starts a new validation. The target belongs to that same world.
   A checkpoint carries the exact located records as an ideal witness.
   The order of merging partitions does not enter the cut. -/
abbrev Cut := Nat → Nat
abbrev Log := Nat → Nat → Nat
abbrev Record := Nat × Nat × Nat
abbrev Saved := List Record
def before (f g : Cut) := ∀ p, f p ≤ g p
def below (l : Log) (f : Cut) (p o i : Nat) := o < f p ∧ l p o = i
def matchesCut (l : Log) (f : Cut) (c : Saved) :=
  ∀ p o i, (p,o,i) ∈ c ↔ below l f p o i
def history (c : Saved) := c.map (fun r => r.2.2)
def bump (f : Cut) (p : Nat) : Cut := fun j => if j = p then f j + 1 else f j

theorem monotone {l : Log} {f g : Cut} :
    before f g ↔ ∀ p o i, below l f p o i → below l g p o i := by
  constructor
  · intro h p o i r
    exact ⟨Nat.lt_of_lt_of_le r.1 (h p), r.2⟩
  · intro h p
    apply Nat.le_of_not_gt
    intro hgt
    exact (Nat.lt_irrefl _) (h p (g p) _ ⟨hgt, rfl⟩).1

theorem advanceCut {l : Log} {f : Cut} {c : Saved} (ok : matchesCut l f c) (p : Nat) :
    matchesCut l (bump f p) (c ++ [(p, f p, l p (f p))]) := by
  intro j o i
  simp only [List.mem_append, ok j o i, List.mem_singleton, Prod.mk.injEq, below, bump]
  by_cases e : j = p
  · subst j
    simp only [ite_true, true_and]
    by_cases atEnd : o = f p
    · subst o
      simp [eq_comm]
    · have lt : o < f p + 1 ↔ o < f p := by omega
      simp [atEnd, lt]
  · simp [e]

-- Replay from an independently checked candidate. A restore, interruption
-- or invalidation drops the derivation. A rebuild also enters via check.
inductive Replay (n : Nat) (q : Nat → Nat) (l : Log) : Cut → Saved → State → Prop
  | check {f c s} : matchesCut l f c → s = (fresh n q (history c), ids (history c)) →
      Replay n q l f c s
  | consume {f c s} (p : Nat) : Replay n q l f c s → l p (f p) < n →
      Replay n q l (bump f p) (c ++ [(p,f p,l p (f p))]) (step q s (l p (f p)))

theorem replaySafe {l : Log} {f : Cut} {c : Saved} (r : Replay n q l f c s) :
    matchesCut l f c ∧ valid n q (history c) s := by
  induction r with
  | check ok eq => exact ⟨ok, by rw [eq]; exact ⟨rfl,rfl⟩⟩
  | consume p _ hx ih =>
    exact ⟨advanceCut ih.1 p, by simpa [history] using preserve ih.2 hx⟩

-- Calculate membership from the source alone, without inspecting the checkpoint.
noncomputable def cutKeys (l : Log) (f : Cut) : Keys := by
  classical
  exact fun i => decide (∃ p o, below l f p o i)

theorem projection {l : Log} {f : Cut} {c : Saved} (ok : matchesCut l f c) :
    ids (history c) = cutKeys l f := by
  classical
  funext i
  apply Bool.eq_iff_iff.mpr
  simp only [ids, history, cutKeys, decide_eq_true_eq, List.mem_map]
  constructor
  · rintro ⟨⟨p,o,x⟩, hm, rfl⟩
    exact ⟨p,o,(ok p o x).mp hm⟩
  · rintro ⟨p,o,h⟩
    exact ⟨(p,o,i), (ok p o i).mpr h, rfl⟩

theorem readySafe {l : Log} {f t : Cut} {c : Saved} (r : Replay n q l f c s)
    (reached : before t f) :
    matchesCut l f c ∧ s.1 = total q (List.range n) (cutKeys l f) ∧
    s.2 = cutKeys l f ∧ before t f := by
  obtain ⟨ok, bal, seen⟩ := replaySafe r
  rw [← projection ok]
  exact ⟨ok, bal, seen, reached⟩

-- A nonempty reachable run, including a retry.
example : Replay 3 dozen (fun _ _ => 0) (bump (bump (fun _ => 0) 0) 0)
    [(0,0,0),(0,1,0)] (step dozen (step dozen empty 0) 0) := by
  have start : Replay 3 dozen (fun _ _ => 0) (fun _ => 0) [] empty := by
    apply Replay.check
    · simp [matchesCut, below]
    · exact Prod.ext (base 3 dozen).1 (base 3 dozen).2
  exact .consume 0 (.consume 0 start (by decide)) (by decide)

end Warehouse
