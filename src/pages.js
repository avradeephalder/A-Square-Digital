import { services } from './content.js'

const details = {
  social: {
    slug: 'social-media-management',

    description:
      'Social media management in Kolkata and across India. Plan reels, posts, captions and a publishing calendar with A² Digital for your salon, studio or business.',

    intro:
      'We turn the work your team does every day into reels, posts and stories. Our Kolkata team plans the calendar, edits your material and looks at which posts lead to real conversations.',

    scope: [
      [
        'Plan a month',
        'Choose a goal together, such as more bridal consultations. Agree on the audience, channels, language, number of posts and who will film each piece.',
      ],
      [
        'Create and publish',
        'Share approved clips and photos. We edit reels, write captions and send you a preview. Once you sign off, we schedule the content.',
      ],
      [
        'Review the response',
        'Compare saves, profile visits and messages against the posts you published. Use customer questions to plan what to film next.',
      ],
    ],

    exampleTitle: 'One salon visit, three stories',

    example:
      'With the client’s permission, film the consultation, a detail of the styling and the final look. Use the footage for a reel, a short care guide and a story with a WhatsApp booking link. Ask the reception team how many people mention that look.',

    question: 'Can you manage content if we are outside Kolkata?',

    answer:
      'Yes. Businesses across India can share footage online. We can send a shot list first so your team knows what to capture. Ask about the location and cost of an on-site shoot separately.',

    quote:
      'Send your profile links, a sample of your existing footage and the number of reels or posts you want each month. Filming, editing and publishing affect the cost in different ways.',

    related: 'maps',
  },

  maps: {
    slug: 'google-business-profile-management',

    description:
      'Google Business Profile management for eligible businesses in Kolkata and across India. Get help with listings, opening hours, photos, updates and review replies.',

    intro:
      'We help eligible businesses keep their details accurate on Google Search and Maps. We check what customers see before they call, request directions or visit your website.',

    scope: [
      [
        'Check the listing',
        'We start with your public Maps link. We look for conflicting names, duplicate profiles, incorrect contact details and issues with the map pin. You keep ownership of your profile.',
      ],
      [
        'Update the essentials',
        'We review categories and services, add current photos and confirm regular and holiday hours. For a visiting business, we check which areas the team actually reaches.',
      ],
      [
        'Manage changes',
        'We prepare updates and replies to real reviews in your voice. We review the available call clicks, direction requests and website clicks with you.',
      ],
    ],

    exampleTitle: 'A first visit to a fitness studio',

    example:
      'Imagine a new member arriving for a trial class in Kolkata. An exterior photo helps them recognise the entrance. Correct Sunday hours and a working booking link help them choose a time before they leave home.',

    question: 'Can a profile rank first everywhere in India?',

    answer:
      'No one can promise that. Google considers relevance, distance and prominence for local results. Our team can manage profiles remotely across India, but each listing should reflect the real business and the customers it serves in person.',

    quote:
      'Send the public profile link, the number of eligible locations, the changes needed and how often you want updates. Keep passwords and verification codes private.',

    related: 'web',

    source: [
      'How Google ranks local results',
      'https://support.google.com/business/answer/7091?hl=en',
    ],
  },

  web: {
    slug: 'website-development',

    description:
      'Website development in Kolkata for businesses across India. Explore mobile layouts, project galleries, enquiry forms, booking options and WhatsApp integration.',

    intro:
      'A² Digital designs and builds mobile-friendly websites from Kolkata for businesses across India. We plan each page around what a customer needs to see before they book, call or ask for a quote.',

    scope: [
      [
        'Map the first visit',
        'Choose the main action, then list what a visitor will need before taking it. For a salon that might be services, starting prices, real work and appointment options.',
      ],
      [
        'Review the design',
        'See the mobile layout and the desktop design before launch. We organise your photos, write clear labels and test the journey from a project gallery to the enquiry.',
      ],
      [
        'Test and hand over',
        'We check navigation, page titles, image sizes, enquiry links and forms. We agree who will control the domain, host the site and make future edits.',
      ],
    ],

    exampleTitle: 'A site visit starts with a room',

    example:
      'An interior designer could organise a portfolio by kitchens, bedrooms and living spaces. A visitor can open a kitchen project and start a WhatsApp draft with the project name, their locality and the kind of space they have.',

    question: 'Do I need a booking system or a WhatsApp link?',

    answer:
      'A WhatsApp link works when a person will check the calendar and confirm each request. If customers need live availability, instant confirmation or payment, plan for a booking system with a shared schedule.',

    quote:
      'Tell us how many pages you need, which photos and text are ready, and whether your staff need an editing dashboard. Ask for build costs, renewals and maintenance as separate items.',

    related: 'app',
  },

  app: {
    slug: 'app-development',

    description:
      'Plan a mobile app with A² Digital in Kolkata. Explore prototypes, membership tools, bookings and release planning for businesses across India.',

    intro:
      'We design mobile apps for tasks people repeat, from reserving a class to checking a membership. Our Kolkata team can work with you anywhere in India, starting with the one task that matters most.',

    scope: [
      [
        'Define the first release',
        'Choose the users, their main task and the phones they use. Decide which features will be available to customers and what staff will manage.',
      ],
      [
        'Test a prototype',
        'Walk through onboarding, the main action and recovery when something goes wrong. Review a clickable screen flow before committing to the full build.',
      ],
      [
        'Build and check',
        'Plan sign-in, data storage, notifications and connections to existing systems. Test on the agreed devices and prepare a release and support plan.',
      ],
    ],

    exampleTitle: 'When the last class fills up',

    example:
      'Two members might try to book the last yoga mat at the same time. A booking app needs to confirm one reservation, offer a waitlist to the other person and let the trainer see both outcomes. That is a useful acceptance test for the first version.',

    question: 'Should I build an app or a mobile website first?',

    answer:
      'A website is often enough for visitors comparing services or making a first enquiry. An app makes more sense when returning customers regularly use a login, track progress or manage bookings.',

    quote:
      'Describe your most frequent customer task, target platforms, expected users, existing software and whether you need payments or notifications. These choices shape the build and ongoing costs.',

    related: 'software',
  },

  software: {
    slug: 'custom-software-development',

    description:
      'Custom software development from Kolkata for teams across India. Plan dashboards, billing workflows, staff permissions and automation with A² Digital.',

    intro:
      'We build dashboards, billing tools and automations for businesses in Kolkata and across India. We start by following a real task through your team to see where work gets duplicated or missed.',

    scope: [
      [
        'Follow one transaction',
        'Trace an enquiry from first contact to fulfilment and payment. Identify who enters the same information twice, where approvals wait and what reports managers need.',
      ],
      [
        'Define roles and exceptions',
        'Choose what each staff member can see or change. Agree on how to handle cancellations, duplicate entries and corrections before building the workflow.',
      ],
      [
        'Pilot and refine',
        'Try the tool with example data, compare totals with the existing process and review feedback from the people who will use it. Plan exports, backups and support before moving real records.',
      ],
    ],

    exampleTitle: 'Reconciling a salon’s day',

    example:
      'A receptionist enters a booking once. The stylist sees their schedule, the cashier records the final services and the owner reviews totals by payment method. Test a partial payment, a cancelled appointment and a refund before the first live day.',

    question: 'When is custom software worth the investment?',

    answer:
      'If an existing product handles your workflow well, start there. Consider a custom tool when staff repeatedly copy records between systems, access needs differ by role, or recurring errors take time to reconcile.',

    quote:
      'Send a blank sample of your current spreadsheet, the staff roles involved and the one report that takes longest to prepare. Remove names, phone numbers, payment details and customer records first.',

    related: 'web',
  },
}

export const briefPath = '/tools/website-brief/'

export const servicePath = (id) =>
  '/services/' + details[id].slug + '/'

export const pages = [
  {
    kind: 'home',

    name: 'A² Digital',

    path: '/',

    title: 'A² Digital | Creative Digital Agency in Kolkata, India',

    description:
      'Based in Kolkata, A² Digital serves businesses across India with social media and Google Business Profile management, websites, apps and custom software.',
  },

  ...services.map(({ id, name }) => ({
    kind: 'service',

    id,

    name,

    path: servicePath(id),

    title: name + ' in Kolkata | A² Digital',

    ...details[id],
  })),

  {
    kind: 'tool',

    name: 'Website brief builder',

    path: briefPath,

    title: 'Free Website Brief Builder for Indian Businesses | A² Digital',

    description:
      'Create a free website brief for a salon, gym, design studio or other business. Download your requirements as text or discuss the project with A² Digital.',
  },
]

export const missingPage = {
  kind: 'missing',

  path: '/404.html',

  name: 'Page not found',

  title: 'Page not found | A² Digital',
}

export function resolvePage(pathname) {
  const path = pathname.replace(/\/index\.html$/, '/')

  return (
    pages.find(
      (page) =>
        page.path === path ||
        page.path === path + '/',
    ) || missingPage
  )
}