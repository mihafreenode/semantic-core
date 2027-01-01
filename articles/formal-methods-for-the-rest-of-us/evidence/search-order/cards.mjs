// Synthetic exercise. No dependencies or timers. Run with Node 24.
import assert from 'node:assert/strict'

const prices = { L: 4, M: 2, R: 4 }
const decks = ['LMR', 'LRM', 'MLR', 'MRL', 'RLM', 'RML']

function play(deck, eager, start = 'L', ceiling = 4, rounds = 64) {
  let current = start, best = start, prepared = 0
  const trace = []
  function* alternatives() {
    for (const card of deck) {
      if (card === current) continue
      prepared++
      yield card
    }
  }
  for (let i = 0; i < rounds; i++) {
    const row = eager ? [...alternatives()] : alternatives()
    const scored = []
    let move = null
    for (const card of row) {
      const cost = card === 'M' ? 2 : 4
      assert.equal(cost, prices[card])
      scored.push([card, cost])
      if (cost < prices[best]) best = card
      if (cost <= ceiling) {
        move = card
        break
      }
    }
    trace.push({ from: current, scored, move, best })
    if (move === null) break
    current = move
  }
  return { prepared, trace, current, best, cost: prices[best] }
}

const optimum = Math.min(...Object.values(prices))
let pairs = 0
for (const deck of decks) {
  for (const start of 'LMR') {
    for (const ceiling of [1, 2, 3, 4]) {
      const { prepared: full, ...a } = play(deck, true, start, ceiling)
      const { prepared: partial, ...b } = play(deck, false, start, ceiling)
      assert.deepEqual(a, b)
      assert.ok(partial <= full)
      assert.ok(a.cost >= optimum)
      pairs++
    }
  }
}
console.log(pairs, 'paired traces agree')

console.log('deck mode first-four last best cost prepared scored')
for (const deck of ['LMR', 'LRM']) {
  for (const eager of [true, false]) {
    const run = play(deck, eager)
    const moves = run.trace.map(step => step.move).join('')
    assert.equal(moves, (deck === 'LMR' ? 'ML' : 'RL').repeat(32))
    assert.equal(run.current, 'L')
    assert.equal(run.cost, deck === 'LMR' ? optimum : 2 * optimum)
    assert.equal(run.prepared, eager ? 128 : 64)
    const scored = run.trace.flatMap(step => step.scored)
    assert.equal(scored.length, 64)
    assert.equal(scored.some(([card]) => card === 'M'), deck === 'LMR')
    console.log(deck, eager ? 'eager' : 'lazy', moves.slice(0, 4),
      run.current, run.best, run.cost, run.prepared, scored.length)
  }
}

// Force a rejected prefix, then exhaustion. Keep the deck unchanged.
const control = play('LRM', false, 'L', 3)
assert.deepEqual(control.trace.map(step => step.scored), [
  [['R', 4], ['M', 2]], [['L', 4], ['R', 4]]
])
assert.deepEqual(control.trace.map(step => step.move), ['M', null])
assert.equal(control.cost, optimum)
console.log('Ceiling 3: reject R, take M, then exhaust the alternatives.')
