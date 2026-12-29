import { services } from './content.js'

export const contact = {
  whatsapp: '919330510765',
  email: 'asquaredigital1423@gmail.com',
}

export function formatPhone(number) {
  return number.replace(/^91(\d{5})(\d{5})$/, '+91 $1 $2')
}

export function setIncluded(items, item, included) {
  if (!included) return items.filter((value) => value !== item)
  return items.includes(item) ? items : [...items, item]
}

// The same text goes into both drafts. User input is never used as an email header.
export function makeEnquiry({ serviceIds = [], questions = [], details = '' } = {}) {
  const selection = services.filter((s) => serviceIds.includes(s.id)).map((s) => s.name)
  const paragraphs = ['Hi A² Digital!']
  if (selection.length === 1) paragraphs.push('I’d like to discuss ' + selection[0] + '.')
  if (selection.length > 1)
    paragraphs.push(
      'I’m interested in these services.\n' + selection.map((name) => '• ' + name).join('\n'),
    )
  if (questions.length) paragraphs.push([...new Set(questions)].join('\n'))
  if (details.trim()) paragraphs.push(details.trim().replace(/\r\n?/g, '\n'))
  if (paragraphs.length === 1) paragraphs.push('I’d like to discuss a project.')
  const message = paragraphs.join('\n\n')
  const subject = encodeURIComponent('Project enquiry for A² Digital')
  const body = encodeURIComponent(message.replaceAll('\n', '\r\n'))
  return {
    message,
    whatsapp: 'https://wa.me/' + contact.whatsapp + '?text=' + encodeURIComponent(message),
    email: 'mailto:' + contact.email + '?subject=' + subject + '&body=' + body,
  }
}
