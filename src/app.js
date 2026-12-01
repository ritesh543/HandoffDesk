import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './styles.css'
import proof from '../verification/studionet.json'
import { canonical, digest, verifyDigest } from './integrity.js'
import { byteSize, createSession, el, escapeHTML as e, isId, saveJSON, short } from './ui.js'
import { EXPLORER } from './chain.js'

let brief
let selected
const session = createSession(proof, async ({ kind, id }) => {
  if (kind === 'brief') await openBrief(id)
  else await openReview(id)
})
const demos = session.bundled ? proof.reviews : []
const demoBrief = session.bundled ? proof.briefs[0] : null

function showBrief(record, review = null) {
  if (!record) throw new Error('That finalized brief was not found.')
  brief = record
  selected = review
  el('brief-id').value = record.id
  el('brief').innerHTML = `
    <div class="eyebrow">Active brief</div><h3>${e(record.title)}</h3>
    <ol>${record.criteria.map((criterion, index) => `<li>${e(criterion)}
      ${review ? `<span class="verdict ${review.results[index] === 'MET' ? 'ready' : 'missing'}">${review.results[index] === 'MET' ? 'Met' : 'Missing'}</span>` : ''}
      </li>`).join('')}</ol>
    <p class="small">Brief ID</p><code>${e(record.id)}</code>`
  for (const button of el('example-buttons').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(demos[Number(button.dataset.index)]?.id === review?.id))
  }
  if (!review) {
    el('result').innerHTML = '<h3>Ready for a submission</h3><p>Enter the delivered text to review it against this brief.</p>'
    return
  }
  const ready = review.verdict === 'READY'
  const receipt = session.bundled && Object.values(proof.transactions).find(tx => tx.record_id === review.id)
  el('result').innerHTML = `
    <div class="eyebrow">Reviewed handoff</div><h3>${ready ? 'Ready' : 'Revision required'}</h3>
    <blockquote>${e(review.text)}</blockquote>
    <div class="actions">
      <button class="button primary" data-result="verify">Verify on Studionet</button>
      <button class="button quiet" data-result="export">Export receipt</button>
      ${receipt ? `<a href="${EXPLORER}/tx/${e(receipt.hash)}" target="_blank" rel="noreferrer">Transaction</a>` : ''}
    </div>
    <p class="small" title="${e(review.id)}">Receipt ${e(short(review.id))}</p>
    <details><summary>Receipt ID</summary><code>${e(review.id)}</code></details>`
}

async function openBrief(id) {
  if (!isId(id)) throw new Error('Paste a 64-character brief ID.')
  showBrief(await session.read('get_brief', id))
}

async function openReview(id) {
  if (!isId(id)) throw new Error('Paste a 64-character receipt ID.')
  const receipt = await verifyDigest(await session.read('get_review', id))
  const current = await session.read('get_brief', receipt.brief_id)
  if (await digest(current) !== receipt.brief_sha256) throw new Error('The receipt references a different brief.')
  showBrief(current, receipt)
}

for (const [index, record] of demos.entries()) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'button quiet'
  button.textContent = record.verdict === 'READY' ? 'Complete handoff' : 'Incomplete handoff'
  button.dataset.index = String(index)
  button.addEventListener('click', () => session.run(() => showBrief(demoBrief, record)))
  el('example-buttons').append(button)
}
if (demoBrief && demos.length) showBrief(demoBrief, demos[0])

el('result').addEventListener('click', event => {
  const action = event.target.closest('[data-result]')?.dataset.result
  if (action === 'export') {
    saveJSON({ schema: 'handoffdesk/export/1', brief, receipt: selected }, 'handoffdesk-' + selected.id + '.json')
  }
  if (action === 'verify') {
    const record = selected
    const currentBrief = brief
    session.run(async () => {
      const [current, onChainBrief] = await Promise.all([
        session.read('get_review', record.id), session.read('get_brief', record.brief_id),
      ])
      await verifyDigest(current)
      if (canonical(current) !== canonical(record) || canonical(onChainBrief) !== canonical(currentBrief) ||
          await digest(onChainBrief) !== current.brief_sha256 || await digest(current.text) !== current.text_sha256) {
        throw new Error('The receipt or brief does not match finalized Studionet state.')
      }
      session.message('Receipt, brief and handoff fingerprints match finalized Studionet state.', 'success')
    })
  }
})

el('brief-form').addEventListener('submit', event => {
  event.preventDefault()
  const title = el('title').value.trim()
  const a = el('criterion-a').value.trim()
  const b = el('criterion-b').value.trim()
  session.run(async () => {
    if (byteSize(title) < 4 || byteSize(title) > 100 || [a, b].some(value => byteSize(value) < 8 || byteSize(value) > 190)) {
      throw new Error('Enter 4 to 100 UTF-8 bytes for the title and 8 to 190 for each criterion.')
    }
    if (a.toLowerCase() === b.toLowerCase()) throw new Error('Use two distinct criteria.')
    await session.transact(async author => ({
      kind: 'brief', method: 'create_brief', args: [title, a, b], id: await digest([author, title, a, b]),
    }))
  })
})
el('review-form').addEventListener('submit', event => {
  event.preventDefault()
  const id = el('brief-id').value.trim()
  const handoff = el('evidence').value.trim()
  session.run(async () => {
    if (!isId(id) || byteSize(handoff) < 12 || byteSize(handoff) > 1500) {
      throw new Error('Enter a brief ID and 12 to 1500 UTF-8 bytes of handoff text.')
    }
    if (!await session.read('get_brief', id)) throw new Error('That brief has not finalized.')
    await session.transact(async submitter => ({
      kind: 'review', method: 'review_handoff', args: [id, handoff], id: await digest([id, submitter, handoff]),
    }))
  })
})
el('lookup-form').addEventListener('submit', event => {
  event.preventDefault()
  const id = el('lookup-id').value.trim()
  session.run(() => el('lookup-kind').value === 'brief' ? openBrief(id) : openReview(id))
})
