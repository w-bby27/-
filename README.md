# سجل التشريعات / Legislation Register

A bilingual (Arabic and English) Next.js demo for laws, circulars and decisions. All content is made up.

```
npm install
npm run dev
```

Before the first run, copy `.env.example` to `.env.local` and fill in the Supabase address and publishable key.

Then open http://localhost:3000.

- `app/[lang]`: the pages. `/ar/...` is Arabic, `/en/...` is English.
- `components`: small reusable components.
- `lib/i18n.ts`: interface text in both languages.
- `proxy.ts`: picks the language and sends visitors to sign in first.
- `lib/authActions.ts`: sign up, sign in, log out and delete account, using Supabase.
- `lib/loadDocuments.ts`: reads the made-up laws, circulars and decisions from Supabase.
