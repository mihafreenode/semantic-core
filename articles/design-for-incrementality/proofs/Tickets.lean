import Std

/- The alternative notation labels records 1,2,... and stores the last
   ticket, with 0 for an empty prefix. The page labels records 0,1,...
   and stores the exclusive end. This converts coordinates only. -/
namespace Tickets

theorem sameCut (offset lastTicket : Nat) :
    offset + 1 ≤ lastTicket ↔ offset < lastTicket := by omega

theorem sameLabels (offset lastOffset : Nat) :
    offset ≤ lastOffset ↔ offset < lastOffset + 1 := by omega

structure State where
  last : Nat := 0
  boxes : Nat := 0
  r17 : Bool := false
  r42 : Bool := false
  calls : Nat := 0
  journalB : Bool := false
  confirmed : Bool := false
  covered : Bool := false
  nextRead : Nat := 0
  halted : Bool := false
  deriving DecidableEq

def start : State := {}

-- One ticket, either R17 or R42. A different ticket can carry a retry.
def post (s : State) (ticket : Nat) (is42 : Bool) : State :=
  let known := if is42 then s.r42 else s.r17
  { s with last := ticket, boxes := s.boxes + (if known then 0 else 12),
           r17 := s.r17 || !is42, r42 := s.r42 || is42 }

def offer (s : State) (ticket : Nat) (is42 : Bool) : State :=
  if ticket ≤ s.last then { s with covered := true } else post s ticket is42

structure Model where
  edges : State → List (String × State)
  bad : State → Bool

def restore : Model where
  edges s :=
    (if s.last < 2 then [("receive", post s (s.last+1) false)] else []) ++
    (if s.last = 1 then [("partial", {s with r17 := false}), ("intact", s)] else [])
  bad s := s.boxes > 12

def gap : Model where
  edges s :=
    (if s.covered || s.r17 then [] else [("first", offer s 1 false)]) ++
    (if s.last < 2 then [("second", offer s 2 true)] else [])
  bad s := s.covered && s.last == 2 && !s.r17

def attempt : Model where
  edges s :=
    let tried := {s with calls := s.calls+1}
    if s.last = 0 then [("abort", tried), ("submit", post tried 1 false)]
    else [("submit", {s with covered := true})]
  bad s := s.calls > 1 && s.last == 1

def replace : Model where
  edges s := [("read", offer s 1 s.journalB)] ++
    (if s.journalB then [] else
      [("reuse", {s with journalB := true}), ("invalidate", {start with journalB := true})])
  bad s := s.last == 1 && !(if s.journalB then s.r42 else s.r17)

def confirm : Model where
  edges s :=
    let posted := post s 1 false
    (if s.last = 0 then [("confirm", {posted with confirmed := true})] else []) ++
    [("clear", {start with confirmed := s.confirmed}), ("inspect", s)] ++
    (if s.last = 0 then [("replay", posted)] else [])
  bad s := s.confirmed && !s.r17

-- Fixed journal: R17 at offset 0, R42 at offset 1. The reader retains
-- its own next offset across writes. A reset is between transactions.
abbrev Dashboard := Nat × Nat × Bool × Nat

def dashboard (s : State) : Dashboard :=
  (s.last, 2 - s.last, !s.halted, if s.halted then 1 else 0)

def correctView (s : State) : Bool := s.r17 && s.r42 && s.boxes == 24

def live : Model where
  edges s :=
    if s.halted then [] else
    (if s.nextRead < 2 then
      [(if s.nextRead = 0 then "take17" else "take42",
        {post s (s.nextRead+1) (s.nextRead == 1) with nextRead := s.nextRead+1})]
     else []) ++
    (if s.last > 0 then [("liveReset", {start with nextRead := s.nextRead})] else []) ++
    (if s.nextRead > 0 then [("restart", start)] else []) ++
    (if s.nextRead < 2 && s.nextRead != s.last then [("guard", {s with halted := true})] else [])
  bad s := decide (dashboard s = (2,0,true,0)) && !correctView s

-- Enumerate every enabled edge through the budget. Zero includes the root.
def clearThrough (m : Model) (s : State) : Nat → Bool
  | 0 => !(m.bad s)
  | k+1 => !(m.bad s) && (m.edges s).all (fun e => clearThrough m e.2 k)

def follow (m : Model) (s : State) : List String → Option State
  | [] => some s
  | a::as => ((m.edges s).lookup a).bind (fun t => follow m t as)

def shortest (m : Model) (a : String) (tail : List String) : Bool :=
  clearThrough m start tail.length &&
  ((follow m start (a::tail)).map m.bad == some true)

-- Relate the finite checker to arbitrary lists of event names. An unknown
-- or disabled event has no successor and cannot witness a violation.
theorem sound (m : Model) (k : Nat) (s t : State) (xs : List String)
    (ok : clearThrough m s k = true) (len : xs.length ≤ k)
    (run : follow m s xs = some t) : m.bad t = false := by
  induction k generalizing xs s with
  | zero =>
    cases xs with
    | nil =>
      simp [follow] at run
      subst t
      simpa [clearThrough] using ok
    | cons => simp at len
  | succ k ih =>
    obtain ⟨here, rest⟩ := Bool.and_eq_true _ _ |>.mp ok
    cases xs with
    | nil =>
      simp [follow] at run
      subst t
      simpa using here
    | cons a xs =>
      obtain ⟨b, found, suffix⟩ := Option.bind_eq_some.mp run
      obtain ⟨before, after, split, _⟩ := List.lookup_eq_some_iff.mp found
      have edge : (a,b) ∈ m.edges s := by rw [split]; simp
      exact ih b xs (List.all_eq_true.mp rest (a,b) edge)
        (Nat.le_of_succ_le_succ len) suffix

def FirstFailure (m : Model) (path : List String) : Prop :=
  (∃ t, follow m start path = some t ∧ m.bad t = true) ∧
  ∀ (xs : List String) t, xs.length < path.length → follow m start xs = some t → m.bad t = false

theorem certify {m : Model} {a : String} {tail : List String}
    (h : shortest m a tail = true) : FirstFailure m (a::tail) := by
  obtain ⟨ok, hit⟩ := Bool.and_eq_true _ _ |>.mp h
  constructor
  · cases step : follow m start (a::tail) with
    | none => simp [step] at hit
    | some t => exact ⟨t, rfl, by simpa [step] using hit⟩
  · intro xs t len run
    exact sound m tail.length start t xs ok (Nat.le_of_succ_le_succ len) run

theorem lostIndex : FirstFailure restore ["receive","partial","receive"] := certify (by decide)
theorem falseReply : FirstFailure gap ["second","first"] := certify (by decide)
theorem repeatedCall : FirstFailure attempt ["abort","submit"] := certify (by decide)
theorem wrongRecord : FirstFailure replace ["read","reuse"] := certify (by decide)
theorem historicalOnly : FirstFailure confirm ["confirm","clear"] := certify (by decide)

theorem healthyButWrong : FirstFailure live ["take17","liveReset","take42"] := certify (by decide)

-- Same source, same display, different answer to “does the view match it?”
theorem progressInsufficient (judge : Dashboard → Bool) :
    ∃ lost kept,
      follow live start ["take17","liveReset","take42"] = some lost ∧
      follow live start ["take17","restart","take17","take42"] = some kept ∧
      dashboard lost = (2,0,true,0) ∧ dashboard kept = (2,0,true,0) ∧
      lost.boxes = 12 ∧ lost.r17 = false ∧ lost.r42 = true ∧
      kept.boxes = 24 ∧ kept.r17 = true ∧ kept.r42 = true ∧
      (judge (dashboard lost) ≠ correctView lost ∨ judge (dashboard kept) ≠ correctView kept) := by
  refine ⟨{last := 2, nextRead := 2, boxes := 12, r42 := true},
    {last := 2, nextRead := 2, boxes := 24, r17 := true, r42 := true},
    rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, rfl, ?_⟩
  change judge (2,0,true,0) ≠ false ∨ judge (2,0,true,0) ≠ true
  cases judge (2,0,true,0) <;> simp

-- The scanner observes only its confirmation bit. Even an arbitrary Boolean
-- decision function cannot classify current membership on both runs.
theorem replyInsufficient (decideNow : Bool → Bool) :
    ∃ lost kept,
      follow confirm start ["confirm","clear"] = some lost ∧
      follow confirm start ["confirm","inspect"] = some kept ∧
      lost.confirmed = true ∧ kept.confirmed = true ∧
      lost.r17 = false ∧ kept.r17 = true ∧
      (decideNow lost.confirmed ≠ lost.r17 ∨ decideNow kept.confirmed ≠ kept.r17) := by
  refine ⟨{confirmed := true}, {last := 1, boxes := 12, r17 := true, confirmed := true},
    rfl, rfl, rfl, rfl, rfl, rfl, ?_⟩
  change decideNow true ≠ false ∨ decideNow true ≠ true
  cases decideNow true <;> simp

-- Distinguish the first broken invariant from a later symptom.
example : follow restore start ["receive","partial"] =
    some {last := 1, boxes := 12} := by decide
example : follow gap start ["second"] =
    some {last := 2, boxes := 12, r42 := true} := by decide
example : follow attempt start ["abort","submit"] =
    some {last := 1, boxes := 12, r17 := true, calls := 2} := by decide
example : follow replace start ["read","reuse","read"] =
    some {last := 1, boxes := 12, r17 := true, journalB := true, covered := true} := by decide
example : follow confirm start ["confirm","clear","replay"] =
    some {last := 1, boxes := 12, r17 := true, confirmed := true} := by decide

-- Export all prefixes, including non-witness branches, for comparison with
-- the JavaScript machine. The kernel checks the theorems above separately.
def dump (m : Model) (s : State) (path : String) (depth : Nat) : IO Unit := do
  let values := [s.last, s.boxes, s.r17.toNat, s.r42.toNat, s.calls,
                 s.journalB.toNat, s.confirmed.toNat, s.covered.toNat, (m.bad s).toNat]
  let extra := if path.startsWith "live" then
    [s.nextRead, s.halted.toNat, (2 - s.last)] else []
  IO.println (path ++ " " ++ toString (values ++ extra))
  match depth with
  | 0 => pure ()
  | k+1 => for (a,t) in m.edges s do dump m t (path ++ "/" ++ a) k

#eval dump restore start "restore" 3
#eval dump gap start "gap" 2
#eval dump attempt start "attempt" 2
#eval dump replace start "replace" 3
#eval dump confirm start "confirm" 3
#eval dump live start "live" 4
end Tickets
