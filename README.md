# Aqua Fun – Angular landing page

Angular 21 (works on Node 20.19+, 22.12+, 24+) (standalone components, signals, new control flow) + all content from `public/data/content.json`.

## Run
    npm install
    npm start            # http://localhost:4200
    npm run build        # output in dist/aqua-fun-ng/browser (upload to any web host)

## Structure
- `public/data/content.en.json` and `content.ar.json` – ALL page content per language (same structure; edit these). Arabic switches the page to RTL.
- `public/img/logo.png` (full logo), `logo-emblem.png` (header/footer), `public/favicon.png`
- `src/styles.css` – theme (#191a35 navy, #4bbccd aqua, #f4fafc ice, #f58b35 orange, #ee493e red) + responsive rules
- `src/app/core/content.service.ts` – loads the JSON (HttpClient), WhatsApp helper
- `src/app/sections/*` – one component per section (header, hero, choose, open-water, training, experiences, why, packages, reviews, faq, footer)

To add a language: create `content.xx.json`, add `xx` to `site.available` in every file (RTL languages: add to `RTL_LANGS` in content.service.ts).

Set `whatsappNumber`, `email`, `mapsLink`, `workingHours` in the JSON.

## Gallery
Edit `gallery.items` in `public/data/content.en.json` / `content.ar.json`.
Each item: `type` (`image` or `video`), `thumb` (grid image), `src` (full image or .mp4), `title`, `category`.
Put your files in `public/gallery/` and replace the placeholder `photo-*.svg` and `sample-video.mp4`.

## Social links
Set your page URLs in `site.social` (`facebook`, `instagram`, `tiktok`) in `public/data/content.en.json` and `content.ar.json`.
Icons appear in the top bar and footer; an icon with an empty `url` does nothing when clicked.

## Hero slider & contact form
- Slides are in `hero.slides` in `public/data/content.en.json` / `content.ar.json` (first slide = the offer, `type: "offer"`). `hero.autoplayMs` sets the rotation time.
- The booking form lives in the Contact section (`id="contact"`) just before the footer; the "Contact" menu link scrolls to it.
