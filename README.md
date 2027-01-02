# Millions Mail

Send millions. Pay pennies. Email campaigns on Amazon SES at cost.

Create, schedule, and run email campaigns while keeping control of your sending infrastructure. Connect your SMTP provider, upload your audience, and let the platform handle the rest.

![Millions Mail homepage](public/homepage.png)

## Editing content

- [`content/site.json`](content/site.json): site metadata, navigation, footer and legal pages (typed in `lib/content.ts`).
- [`content/home.ts`](content/home.ts): homepage copy, our plans, and the competitor price data used by the comparison and savings calculator.
- [`content/guides.ts`](content/guides.ts): search landing pages (`/alternatives/*`, `/pricing/*`, `/guides/*`). Adding an entry also adds it to the sitemap and `/llms.txt`.

Competitor prices are public list prices (monthly billing) checked December 2026. Re-check Mailchimp, beehiiv and Sendy pricing before launch and update `competitors` / `beehiivLite` in `content/home.ts`.

The UI uses the same shadcn tokens as the Millions Mail app (teal primary, neutral base, square corners), Geist fonts, `lucide-react` icons and `motion` for animation.

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) in production so canonical URLs, the sitemap, and Open Graph tags point at the right domain.
