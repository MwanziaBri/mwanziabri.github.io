# Brian Mwanzia — portfolio

My one-page portfolio: QA and software development work, credentials and contact links.

Live at https://mwanziabri.github.io

## How it's organised

- `site/` is the source: React, TypeScript, Tailwind CSS and Vite.
- The repository root holds the built page (`index.html`, `assets/`, `favicon.svg`), which GitHub Pages serves.
- `worker/` is the contact form service, a Cloudflare Worker that sends messages through Resend. Its secrets, `RESEND_API_KEY` and `CONTACT_TO`, are set in Cloudflare and never stored here. Test it with `node --test worker/test/contact.test.mjs`.

## Make a change

```bash
cd site
npm install
npm run dev      # preview while editing
npm run build    # rebuild the page in the repository root
```

Then commit and push both `site/` and the rebuilt files. The text and links are in `site/src/App.tsx`.
