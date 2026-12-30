# Handing pages to WordPress

The live site runs on the Salient theme. Pages built here use only the CSS that is already live, so there is nothing to clean up. Full rules: [CSS-GUIDE.md](CSS-GUIDE.md) section 7.

## What to hand over

After `npm run build`:

| From `dist/` | Where it goes |
|---|---|
| `wordpress/<page>.html` | One Salient **Raw HTML** element on the page. Paste it whole |
| `css/uxteam-site-additions.css` | Only if it has PARTs: paste at the **end** of Salient > Custom CSS, after PART R |
| `wordpress/site-header.html` | The new site header: replaces Salient's header. On a page with a light hero, add the class `uxt-site-header-light` to its `<header>` |
| `wordpress/site-footer.html` | The new Let's talk and footer: replaces the footer global section |
| `wordpress/footer-global.html` | The older footer, live today. Not needed once the new one is in |

Plus a list of new images to upload to the media library, with the paths the page uses (`/wp-content/uploads/<year>/<month>/<file>`).

## Things to know

- **No style blocks.** If a page here ever contains `<style>` or `style=""`, `npm run check` failed and the page is not ready.
- **Header and footer.** The page body contains neither. When the new header and footer go in, turn off Salient's header and the older footer global section, or they show twice.
- **Booking a call.** Every "Book a Discovery Call" button in a page links to `#book-call`, which is in the footer (new and older).
- **Scripts.** The FAQ toggle and the header on scroll are the developers' site wide scripts. The What we do capabilities script is part of that page body. A new page never brings its own script.
- **Previews.** `dist/preview/` pages are for review only: the real site header and footer, a stand-in FAQ script, images from new.ux.team. Never paste a preview file.
- **After a PART goes live,** the developers send back their updated Custom CSS so the repo stays in step (CSS-GUIDE section 8).

## Fonts

Aeonik loads from the theme (`/wp-content/themes/salient/fonts/Aeonik/`). Manrope and Besley load from Google Fonts through the first lines of the Custom CSS.
