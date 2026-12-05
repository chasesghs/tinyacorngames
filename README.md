# Tiny Acorn Games website

The website for **Tiny Acorn Games** (JobRhino LLC) at https://tinyacorngames.com, home of **Hide & Seek Sanctuary**, a calm animal game for children about 3 to 6.

Built with Next.js (App Router) as a fully static export, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Work on it

```bash
npm install
npm run dev      # http://localhost:3000/
npm run build    # writes the static site to out/
```

## Where things live

- `app/page.tsx`: the page.
- `app/content.ts`: title, description, FAQ and video details. The page and the structured data both read from here.
- `app/layout.tsx`: title, description, canonical URL, Open Graph and Twitter cards.
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`: sitemap (with image and video entries), robots.txt, web manifest.
- `public/img`, `public/video`: screenshots and gameplay videos, recorded from the real game.
- `site.config.ts`: site address, base path, store links and privacy link.

## SEO built in

- One `h1`, sectioned `h2`s, descriptive alt text on every image.
- Canonical URL, Open Graph and Twitter card with a real screenshot.
- JSON-LD structured data: `MobileApplication` (price, age range, platforms), `FAQPage`, and a `VideoObject` for each gameplay video.
- `sitemap.xml` with image and video entries, and `robots.txt` pointing to it.
- Static HTML (no client JavaScript needed to read the page), lazy-loaded images below the fold, fixed image sizes to avoid layout shift.

## Custom domain (done Dec 5, 2026)

1. At the registrar (GoDaddy), add DNS records:
   - four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - a `CNAME` record for `www` pointing to `chasesghs.github.io`
2. In `site.config.ts`: set `SITE_URL` to `https://<domain>` and `BASE_PATH` to `""`.
3. Add `public/CNAME` containing just the domain, e.g. `hideandseeksanctuary.com`.
4. Push. Then in the repo's Settings, Pages, set the custom domain and tick "Enforce HTTPS" once it is offered.

## At launch

Paste the App Store and Google Play links into `APP_STORE_URL` and `GOOGLE_PLAY_URL` in `site.config.ts` and push. The "Coming soon" badges become real store buttons, and the links are added to the structured data.
