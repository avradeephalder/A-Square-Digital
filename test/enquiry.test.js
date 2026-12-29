import { test } from 'node:test'
import assert from 'node:assert/strict'
import { makeEnquiry, setIncluded, formatPhone, contact } from '../src/enquiry.js'
import { services, questions } from '../src/content.js'
import { wrapIndex, slidePosition } from '../src/carousel.js'

function inspect(data) {
  const { message, whatsapp, email } = makeEnquiry(data)
  const chat = new URL(whatsapp),
    mail = new URL(email)
  assert.equal(chat.origin, 'https://wa.me')
  assert.equal(chat.pathname, '/919330510765')
  assert.equal(mail.protocol, 'mailto:')
  assert.equal(mail.pathname, 'asquaredigital1423@gmail.com')
  assert.equal(mail.searchParams.get('subject'), 'Project enquiry for A² Digital')
  assert.deepEqual([...chat.searchParams.keys()], ['text'])
  assert.deepEqual([...mail.searchParams.keys()], ['subject', 'body'])
  assert.equal(mail.searchParams.get('body').replaceAll('\r\n', '\n'), message)
  assert.equal(chat.searchParams.get('text'), message)
  return message
}

test('An empty enquiry opens a general draft for the correct business', () => {
  assert.ok(inspect().includes('a project'))
  assert.equal(formatPhone(contact.whatsapp), '+91 93305 10765')
})

test('Every service has a stand-alone enquiry', () => {
  for (const { id, name } of services) {
    assert.equal(
      inspect({ serviceIds: [id] }),
      'Hi A² Digital!\n\nI’d like to discuss ' + name + '.',
    )
  }
})

test('Multiple services and FAQ follow-ups combine with the message in both channels', () => {
  const details = 'Could you build a bilingual app?\nI need bookings & a price list.'
  const input = {
    serviceIds: services.map((s) => s.id),
    questions: questions.map((q) => q[0]),
    details,
  }
  const message = inspect(input)
  for (const { name } of services) assert.ok(message.includes('• ' + name))
  for (const [question] of questions) assert.ok(message.includes(question))
  assert.ok(message.endsWith(details))
})

test('Line breaks, Bengali, emojis, currency, plus signs and query characters round trip intact', () => {
  const details =
    'নমস্কার 👋\nWebsite + app for ₹50,000? #Kolkata 100% & prices=available\n&cc=team@example.test'
  assert.equal(inspect({ details }), 'Hi A² Digital!\n\n' + details)
})

test('A service or question can be selected once and removed without disturbing other items', () => {
  let items = setIncluded([], 'web', true)
  items = setIncluded(items, 'web', true)
  items = setIncluded(items, 'app', true)
  assert.deepEqual(items, ['web', 'app'])
  assert.deepEqual(setIncluded(items, 'web', false), ['app'])
  const q = questions[0][0]
  assert.equal(inspect({ questions: [q, q] }).split(q).length, 2)
})

test('Longer messages are not truncated by the draft builder', () => {
  const details = 'সফটওয়্যার '.repeat(80).trim()
  assert.ok(inspect({ details }).endsWith(details))
})

test('The carousel cycles in both directions, centring one logo at a time', () => {
  assert.equal(wrapIndex(-1, 5), 4)
  assert.equal(wrapIndex(5, 5), 0)
  for (let active = 0; active < 5; active++) {
    const positions = Array.from({ length: 5 }, (_, index) => slidePosition(index, active, 5))
    assert.equal(positions[active], 0)
    assert.deepEqual(
      positions.sort((a, b) => a - b),
      [-2, -1, 0, 1, 2],
    )
  }
})
