# AI/ML Engineer Portfolio
Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Run
Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local    # Windows: copy .env.example .env.local
    npm run dev                   # http://localhost:3000
    npm run build && npm start    # production

## Make it yours
- `content/site.ts`: name, email, GitHub, LinkedIn, WhatsApp number, CV, education, experience.
- `content/data.ts`: projects, skills, lab entries. Put screenshots in `public/`.

## Services
- WhatsApp button: set `whatsapp` (country code + number, digits only).
- Chatbot: works with no key (keyword answers). Set `ANTHROPIC_API_KEY` for AI answers.
- Contact form: set `RESEND_API_KEY` and `CONTACT_TO`. The default sender only delivers to your own Resend account email; verify a domain to change it.

## Deploy on Vercel
1. Create a repository on github.com and upload the contents of this folder (`package.json` must be at the top level). Do not upload `node_modules`, `.next` or `.env.local`.
2. At vercel.com, sign in with GitHub, choose Add New > Project, and import the repository. The framework is detected as Next.js; keep the default settings.
3. Optional: add `ANTHROPIC_API_KEY`, `RESEND_API_KEY` and `CONTACT_TO` under Environment Variables.
4. Click Deploy. After changing variables later, redeploy.

Or from a terminal inside this folder: `npx vercel` (preview), then `npx vercel --prod`.

## Limitations
- Rate limiting is in memory and resets per server instance.
- The chatbot answers one question at a time without memory.
