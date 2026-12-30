export const suggestions = {
  'General business':
    'Explain the main service, show a real example and invite a quote request.',

  Salon:
    'List services and prices, show work with permission and request a preferred appointment time.',

  'Gym or studio':
    'Show class timings, membership options, trainer profiles and a trial booking request.',

  'Interior design':
    'Group projects by room, explain the design process and let visitors request a site visit.',
}

export const sections = [
  'Services',
  'Photo gallery',
  'Prices or plans',
  'Reviews',
  'Booking requests',
  'Location and contact',
]

export const emptyBrief = {
  type: 'General business',
  business: '',
  city: '',
  goal: 'WhatsApp enquiry',
  pages: ['Services', 'Location and contact'],
  budget: '',
  deadline: '',
  notes: '',
}

export function formatBrief(form) {
  const field = (value) => value.trim() || 'To discuss'

  return [
    'Website brief',
    'Business: ' + field(form.business),
    'Type: ' + form.type,
    'Location / service area: ' + field(form.city),
    'Main action: ' + form.goal,
    'Sections: ' + (form.pages.join(', ') || 'To discuss'),
    'Budget (INR): ' + field(form.budget),
    'Launch target: ' + field(form.deadline),
    'Content, features and support: ' + field(form.notes),
  ].join('\n')
}