# Development

## Local development and search visibility

- Run `npm ci` to install dependencies.
- Run `npm run dev` for the local React app.
- Run `npm run build` for production. The post-build step renders 21 pages in both languages (42 files) from the same React components used by the browser, including the homepage, services, profile, and case studies.
- Run `npm run test:contact` for mocked API regressions and `npm run check:api` for the server TypeScript check.
- Run `npm run check:seo` after a build to verify static content, titles, descriptions, canonical URLs, entity graphs, the sitemap, redirects, and local links.
- Run `npm run preview` to inspect the production output.

The sitemap is generated from the prerender route catalog, so it stays aligned with the files deployed. The JSON-LD graph identifies Ayman, the website, and the current page; team contributions remain distinct from sole authorship. The homepage FAQ is visible to visitors and included in the static HTML. English is served at `/` and French under `/fr`; the URL is the only source of the language, and the switch in the header links to the same page in the other one. Each version is prerendered with its own title, description, canonical and `hreflang` links. French titles and descriptions live in `src/constants/seoFr.ts`. Visitors are never redirected automatically.

Retired article URLs and legacy numeric project URLs have permanent redirects in `vercel.json`. The journal is no longer part of the site. Portraits are not displayed or declared in the Person schema; social cards use a typographic image.

`robots.txt` allows public pages and OAI-SearchBot while excluding the contact API. `llms.txt` provides a concise linked summary of public services and project contributions. It is a supplemental discovery file, not a guarantee of AI citations or rankings. After deployment, use Google Search Console and Bing Webmaster Tools to submit the sitemap and inspect indexing; these changes do not deploy or submit it automatically.

## Contact form (production)

The `/contact` page posts to `/api/contact` (Vercel) and emails **boujjarr@gmail.com** via [Resend](https://resend.com). Visitors stay on your site.

**Required (one-time):** Follow [CONTACT_OPERATIONS.md](CONTACT_OPERATIONS.md) to provision the durable Upstash rate limiter and set its three required environment variables. Without it, valid inquiries fail closed with HTTP 503 and no email is sent. Then configure Resend:

1. Create a free account at https://resend.com — use **boujjarr@gmail.com** (Resend’s test sender can only deliver to the signup email until you verify a domain).
2. Create an API key: https://resend.com/api-keys
3. In Vercel → your project → **Settings → Environment Variables**, add:
   - `RESEND_API_KEY` = `re_...` (Production + Preview)
4. Redeploy the site.

Optional overrides (defaults already point to your Gmail):

- `CONTACT_TO_EMAIL` — default `boujjarr@gmail.com`
- `CONTACT_FROM_EMAIL` — default `Ayman Boujjar <onboarding@resend.dev>`

After verifying `aymanboujjar.com` in Resend, set `CONTACT_FROM_EMAIL` to e.g. `Ayman Boujjar <contact@aymanboujjar.com>`.

Local API testing: `npx vercel dev` (plain `npm run dev` does not run `/api`).
