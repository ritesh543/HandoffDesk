import assert from 'node:assert/strict'

export const name = 'HandoffDesk'
export const sourceFile = 'handoff_desk.py'

export async function runDemo({ write, read, author, remember, hash }) {
  const title = 'Workshop poster handoff'
  const criteria = ['Include the exact final print dimensions with a unit.', 'List two distinct final export formats by name.']
  const briefId = hash([author, title, ...criteria])
  await write('brief', 'create_brief', [title, ...criteria])
  const brief = await read('get_brief', briefId)
  assert.deepEqual(brief.criteria, criteria)
  remember('briefs', brief, 'brief')
  const vectors = [
    ['incomplete', 'Final artboard: 210 x 297 mm. The exports are ready for the print team.', ['MET', 'MISSING'], 'REVISION_REQUIRED'],
    ['complete', 'The final poster is A4 (210 x 297 mm). Final exports: press-ready PDF and transparent PNG.', ['MET', 'MET'], 'READY'],
  ]
  for (const [label, text, results, verdict] of vectors) {
    await write(label, 'review_handoff', [briefId, text])
    const receipt = await read('get_review', hash([briefId, author, text]))
    assert.deepEqual(receipt.results, results)
    assert.equal(receipt.verdict, verdict)
    remember('reviews', receipt, label)
  }
}
