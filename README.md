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
- `lib/authActions.ts`: sign up, sign in, profile changes, log out and delete account, using Supabase.
- `app/[lang]/manage`: where chosen staff add, change and delete documents. To choose someone, set `can_edit` to true on their row in the `profiles` table in Supabase.
- `lib/documentActions.ts`: saves and deletes documents.
- `lib/loadDocuments.ts`: reads the made-up laws, circulars and decisions from Supabase.
