# Millions Mail

Email campaigns, powered by your SMTP.

Create, schedule, and run email campaigns while keeping control of your sending infrastructure. Connect your SMTP provider, upload your audience, and let the platform handle the rest.

![Millions Mail homepage](public/homepage.png)

## Editing content

All site copy (navigation, hero, features, FAQ, legal pages, SEO metadata) lives in [`content/site.json`](content/site.json) and is typed in `lib/content.ts`. Edit the JSON and rebuild — no component changes needed.

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) in production so canonical URLs, the sitemap, and Open Graph tags point at the right domain.
