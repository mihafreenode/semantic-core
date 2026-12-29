-- Independent release requirements. The displayed paths and the stronger
-- observation about the scanner must have proofs of these exact types.
namespace Tickets
example : FirstFailure restore ["receive","partial","receive"] := lostIndex
example : FirstFailure gap ["second","first"] := falseReply
example : FirstFailure attempt ["abort","submit"] := repeatedCall
example : FirstFailure replace ["read","reuse"] := wrongRecord
example : FirstFailure confirm ["confirm","clear"] := historicalOnly
example (d : Bool → Bool) :
    ∃ a b, follow confirm start ["confirm","clear"] = some a ∧
      follow confirm start ["confirm","inspect"] = some b ∧
      a.confirmed = true ∧ b.confirmed = true ∧ a.r17 = false ∧ b.r17 = true ∧
      (d a.confirmed ≠ a.r17 ∨ d b.confirmed ≠ b.r17) := replyInsufficient d

-- Exercise both halves of minimality. The first path is too long and the
-- second path ends in a good state.
example : ¬ FirstFailure restore ["receive","partial","partial","receive"] := by
  intro h
  have wrong := h.2 ["receive","partial","receive"]
    {last := 2, boxes := 24, r17 := true} (by decide) (by decide)
  exact absurd wrong (by decide)

example : ¬ FirstFailure restore ["receive"] := by
  intro h
  obtain ⟨t, run, bad⟩ := h.1
  have e : follow restore start ["receive"] =
    some {last := 1, boxes := 12, r17 := true} := by decide
  rw [e] at run
  cases run
  exact absurd bad (by decide)

-- Expose threshold changes even when the compared tree has no such value.
example (s : State) : restore.bad s = decide (12 < s.boxes) := rfl
example (s : State) : gap.bad s = (s.covered && s.last == 2 && !s.r17) := rfl
example (s : State) : attempt.bad s = (decide (1 < s.calls) && s.last == 1) := rfl
example (s : State) : replace.bad s =
    (s.last == 1 && !(if s.journalB then s.r42 else s.r17)) := rfl
example (s : State) : confirm.bad s = (s.confirmed && !s.r17) := rfl
example : follow attempt start ["abort","abort","submit"] =
    some {last := 1, boxes := 12, r17 := true, calls := 3} := by decide
example : FirstFailure live ["take17","liveReset","take42"] := healthyButWrong
example : follow live start ["take17","liveReset"] = some {nextRead := 1} := by decide
example : follow live start ["take17","liveReset","guard"] =
    some {nextRead := 1, halted := true} := by decide
example (s : State) : dashboard s =
    (s.last, 2 - s.last, !s.halted, if s.halted then 1 else 0) := rfl
example (s : State) : live.bad s =
    (decide (dashboard s = (2,0,true,0)) && !correctView s) := rfl
example (s : State) : correctView s = (s.r17 && s.r42 && s.boxes == 24) := rfl
example (judge : Dashboard → Bool) :
    ∃ a b, follow live start ["take17","liveReset","take42"] = some a ∧
      follow live start ["take17","restart","take17","take42"] = some b ∧
      dashboard a = (2,0,true,0) ∧ dashboard b = (2,0,true,0) ∧
      a.boxes = 12 ∧ a.r17 = false ∧ a.r42 = true ∧
      b.boxes = 24 ∧ b.r17 = true ∧ b.r42 = true ∧
      (judge (dashboard a) ≠ correctView a ∨ judge (dashboard b) ≠ correctView b) :=
  progressInsufficient judge
-- One consumed receipt in each journal. A position-only test admits
-- the delayed receipt even though the expected ID differs.
example :
    let old := [17,42]
    let replacement := [17,89]
    let offset := (old.take 1).length
    let frontier := (replacement.take 1).length
    offset = frontier ∧ old[offset]? = some 42 ∧
    replacement[frontier]? = some 89 ∧ old[offset]? ≠ replacement[frontier]? := by decide
end Tickets
