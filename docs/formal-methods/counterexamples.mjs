// Formal methods article examples. Run with node docs/formal-methods/counterexamples.mjs
// Each example passes when the deliberate modelling error remains observable.
import assert from 'node:assert/strict'
import { test } from 'node:test'

// One ticket. The log and marker survive a simulated crash. A replacement
// worker starts at the top. Each yield exposes a possible interruption point.
function* deliver(state, markFirst = false) {
  if (state.marked) return
  yield 'read'
  if (markFirst) {
    state.marked = true
    yield 'mark'
  }
  state.receipts++
  yield 'send'
  if (!markFirst) {
    state.marked = true
    yield 'mark'
  }
}

test('Moving the marker trades duplicate receipts for lost receipts', () => {
  function counts(markFirst) {
    return [0, 1, 2, 3].map(cut => {
      const state = { marked: false, receipts: 0 }
      const worker = deliver(state, markFirst)
      for (let i = 0; i < cut; i++) assert.equal(worker.next().done, false)
      Array.from(deliver(state, markFirst))
      return state.receipts
    })
  }
  // An uninterrupted run followed by a retry succeeds in both orders (cut 3).
  assert.deepEqual(counts(false), [1, 1, 2, 1])
  assert.deepEqual(counts(true), [1, 1, 0, 1])

  const state = { marked: false, receipts: 0 }
  const workers = [deliver(state), deliver(state)]
  for (const worker of workers) assert.equal(worker.next().value, 'read')
  for (const worker of workers) Array.from(worker)
  assert.equal(state.receipts, 2)
})

test('Matching endpoints hide a refresh with both indicators lit', () => {
  const left = [true, false], right = [false, true]
  const atomic = [left, right]
  // The display refreshes after each write. Try each order of the two writes.
  const replay = order => {
    const trace = [left]
    for (const index of order) trace.push(trace.at(-1).with(index, right[index]))
    return trace
  }
  const visible = replay([1, 0])
  const safe = trace => trace.every(([a, b]) => !(a && b))
  assert.deepEqual([visible[0], visible.at(-1)], atomic)
  assert.equal(safe(atomic), true)
  assert.equal(safe(visible), false)
  assert.deepEqual(visible[1], [true, true])
  assert.equal(safe(replay([0, 1])), true)
})

// Can these fixed-orientation rectangles cover a 9×9 grid exactly once?
// The input has total area 81. One solver merges neighbours bottom up.
// The other tries every possible first straight cut, then recurses.
function merge(parts) {
  if (parts.length === 1) return true
  for (let i = 0; i < parts.length; i++) {
    for (let j = i + 1; j < parts.length; j++) {
      const [x, y] = parts[i], [u, v] = parts[j]
      const rest = parts.filter((_, k) => k !== i && k !== j)
      if (x === u && merge([...rest, [x, y + v]])) return true
      if (y === v && merge([...rest, [x + u, y]])) return true
    }
  }
  return false
}

function cut(parts, width = 9, height = 9) {
  if (parts.length === 1) return parts[0][0] === width && parts[0][1] === height
  // Fix the last piece on one side to avoid checking a partition twice.
  for (let mask = 1; mask < 2 ** (parts.length - 1); mask++) {
    const a = [], b = []
    parts.forEach((piece, i) => (mask & (1 << i) ? a : b).push(piece))
    const area = a.reduce((sum, [w, h]) => sum + w * h, 0)
    const x = area / height, y = area / width
    if (Number.isInteger(x) && cut(a, x, height) && cut(b, width - x, height)) return true
    if (Number.isInteger(y) && cut(a, width, y) && cut(b, width, height - y)) return true
  }
  return false
}

// An independent certificate checks occupied cells without assuming a cut.
function cover(parts, positions) {
  assert.equal(positions.length, parts.length)
  const cells = Array.from({ length: 9 }, () => Array(9).fill('.'))
  parts.forEach(([w, h], i) => {
    const [x, y] = positions[i]
    assert.ok([w, h, x, y].every(Number.isInteger))
    assert.ok(w >= 2 && h >= 2 && x >= 0 && y >= 0 && x + w <= 9 && y + h <= 9)
    for (let r = y; r < y + h; r++) for (let c = x; c < x + w; c++) {
      assert.equal(cells[r][c], '.')
      cells[r][c] = 'ABCDEFG'[i]
    }
  })
  assert.ok(cells.every(row => !row.includes('.')))
  return cells.map(row => row.join('')).join('\n')
}

test('Two solvers agree on 1,299 comparisons and both reject a valid board', () => {
  const boards = [[[9, 9]]]
  for (let a = 2; a <= 7; a++) for (let b = 2; b <= 7; b++) for (let c = 2; c <= 7; c++) {
    boards.push([[a,b], [9-a,b], [c,9-b], [9-c,9-b]])
    boards.push([[b,a], [b,9-a], [c,9-b], [9-c,9-b]])
  }
  assert.equal(boards.length * 3, 1299)
  for (const board of boards) {
    const expected = merge(board)
    assert.equal(cut(board), expected)
    assert.equal(cut(board.toReversed()), expected)
    assert.equal(cut(board.map(([w, h]) => [h, w])), expected)
  }

  // Distinct widths and heights prevent any first merge. A recursive cut
  // would eventually have to create two sibling pieces with a matching side.
  const pieces = [[5,2], [4,6], [7,3], [2,7], [3,4]]
  const positions = [[0,0], [5,0], [2,6], [0,2], [2,2]]
  console.log(cover(pieces, positions))
  assert.equal(merge(pieces), false)
  assert.equal(cut(pieces), false)
  assert.throws(() => cover(pieces, [...positions.slice(0, 4), [1,2]]), assert.AssertionError)
  assert.throws(() => cover(pieces.slice(0, 4), positions.slice(0, 4)), assert.AssertionError)
  assert.throws(() => cover([[9,9]], [[1,0]]), assert.AssertionError)
  assert.equal(cut([[9,4], [9,5]]), true)

  // The merge solver also forgets the final dimensions and accepts 3×27.
  const column = [[3,8], [3,8], [3,8], [3,3]]
  assert.equal(merge(column), true)
  assert.equal(cut(column), false)
})
