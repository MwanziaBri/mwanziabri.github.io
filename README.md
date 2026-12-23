# Brian Mwanzia — portfolio

My one-page portfolio: software development and QA work, credentials and contact links.

Live at https://mwanziabri.github.io

## How it's organised

- `site/` is the source: React, TypeScript, Tailwind CSS and Vite.
- The repository root holds the built page (`index.html`, `assets/`, `favicon.svg`), which GitHub Pages serves.

## Make a change

```bash
cd site
npm install
npm run dev      # preview while editing
npm run build    # rebuild the page in the repository root
```

Then commit and push both `site/` and the rebuilt files. The text and links are in `site/src/App.tsx`.
