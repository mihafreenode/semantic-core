; Positive mathematical integers. The three bits of each assignment are
; expanded here, including both all-on-one-truck cases.
(set-logic QF_LIA)
(declare-const a Int)
(declare-const b Int)
(declare-const c Int)
(declare-const q Int)
(assert (and (> a 0) (> b 0) (> c 0) (> q 0)))
(define-fun legal ((u Int) (v Int)) Bool (and (<= u q) (<= v q)))
(define-fun pack () Bool
  (or (legal (+ a b c) 0) (legal (+ a b) c) (legal (+ a c) b)
      (legal a (+ b c)) (legal (+ b c) a) (legal b (+ a c))
      (legal c (+ a b)) (legal 0 (+ a b c))))
(define-fun largest () Int (ite (>= a b) (ite (>= a c) a c) (ite (>= b c) b c)))
(define-fun original () Bool (and (<= largest q) (<= (+ a b c) (* 2 q))))
(define-fun repair () Bool (and (<= largest q) (<= (- (+ a b c) largest) q)))
; 1. Find any false acceptance at capacity ten, total 17.
(push)
(assert (and (= q 10) (= (+ a b c) 17) (<= a b) (<= b c) original (not pack)))
(check-sat)
(get-value (a b c q))
(pop)
; 2. Could any smaller total produce a false acceptance at 10?
(push)
(assert (and (= q 10) (< (+ a b c) 17) original (not pack)))
(check-sat)
(pop)
; 3. Does the original ever reject a valid loading?
(push)
(assert (and pack (not original)))
(check-sat)
(pop)
; 4. Can the repair and explicit assignments ever disagree?
(push)
(assert (distinct repair pack))
(check-sat)
(pop)
; 5. Control: Is removing the largest-order check observable when the
; input generator always makes individual orders fit?
(define-fun weakened () Bool (<= (- (+ a b c) largest) q))
(push)
(assert (<= largest q))
(assert (distinct weakened pack))
(check-sat)
(pop)
; 6. Remove that premise. Reproduce the concrete example from the article.
(push)
(assert (and (= a 1) (= b 1) (= c 4) (= q 3)))
(assert (distinct weakened pack))
(check-sat)
(get-value (a b c q weakened pack))
(pop)
