# A² Digital

A frontend-only React and Vite website for A² Digital in Kolkata. All illustrations, client logos and fonts are local. The contact section prepares WhatsApp and email drafts without a backend.

## Run locally

Use Node.js 22.12 or later with npm. Run these commands from the directory that contains `package.json`.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. For a production check, use the following commands.

```sh
npm test
npm run build
npm run preview
```

The production build is in `dist/`. Upload its contents to a static web host, keeping `assets/` and `licenses/` beside `index.html`. Use a web server to preview the build because browsers restrict local JavaScript modules opened directly from disk.

## Editing the website

| Change | Source |
| --- | --- |
| WhatsApp number and destination email | `src/enquiry.js` |
| Services, examples and frequently asked questions | `src/content.js` |
| Carousel order, names and industries | `src/clients.js` |
| Client logos | `src/assets/clients/` |
| Hero artwork, computer, Kolkata illustration and agency logo | `src/assets/` |
| Colours, type, animation and responsive layout | `src/style.css` |
| Scroll and pointer effects | `src/hooks/useMotion.js` |
| Carousel interval and controls | `src/components/Clients.jsx` |
| Page structure | `src/App.jsx` |

## Enquiries

The current WhatsApp destination is **+91 93305 10765** and the email address is **asquaredigital1423@gmail.com**. Set the WhatsApp number with its country code and digits only. Update the expected values in `test/enquiry.test.js` if you change the destinations.

1. Visitors can select one or more services, add FAQ follow-ups and enter their own message.
2. Either contact route opens a draft containing the same text. The visitor reviews the message and presses Send in the chosen app.
3. **Copy message** provides a fallback for long drafts or devices without a configured email app.

The website keeps the draft in React state until the page is closed or reloaded. It has no submission server, database, tracking script, API key or delivery receipt. Opening a channel passes the message to that provider. No message is sent to the agency until the visitor presses Send.

## Client carousel

The five logos rotate automatically while the carousel is in view. Visitors can swipe, drag, use the previous and next controls, choose a dot or use the arrow keys. Hover or keyboard focus suspends rotation. The footer motion preference and the device’s reduced-motion setting also stop automatic movement.

## References

- [React](https://react.dev/learn)
- [Vite](https://vite.dev/guide/)
- [WhatsApp click to chat](https://faq.whatsapp.com/5913398998672934)
- [Email links and message body encoding](https://www.rfc-editor.org/rfc/rfc6068)

Font licences are included in `public/licenses/`.
