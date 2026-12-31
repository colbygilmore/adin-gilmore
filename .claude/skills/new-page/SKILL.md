---
name: new-page
description: Create a new page for the Adin Gilmore website (adingilmore.com) that matches the existing site's structure, header, nav, footer, and styling. Use this whenever the user wants to add, build, create, or scaffold a page on this site, such as About, Contact, Music, Events, Press, Gallery or any "/something" page, even if they don't say "skill" or "template". Also use it when the user asks to make an existing page match the rest of the site.
---

# New page for the Adin Gilmore site

The site is plain static HTML/CSS/JS in `public/`. There is no framework or build step, so every page is a full HTML document that repeats the same shell. Keeping that shell identical across pages is what makes the site feel like one site. A page whose header is a slightly different color, or whose menu doesn't open on mobile, is the main thing to avoid.

## Source of truth

`public/index.html` is the master copy of the page shell. Read it before writing a new page and copy its shell from there, not from memory or from this file. That way, any later change to the header, nav or footer automatically carries into new pages.

`public/styles.css` holds all styles. `public/script.js` runs the mobile menu toggle and the footer year, and every page needs it.

## Where the file goes

A page at `/<slug>` is saved as `public/<slug>/index.html`. For example, `/about` goes in `public/about/index.html`. This makes clean URLs work on any static host.

Every asset path in the shell is root-absolute (`/styles.css`, `/script.js`, `/photos/...`), which is why the same shell works at any folder depth. Keep new paths root-absolute too. A relative path like `styles.css` breaks inside a subfolder.

Use a short, lowercase, hyphenated slug (`/press-kit`, not `/PressKit`).

## What to copy unchanged from index.html

- `<meta charset>`, `<meta name="viewport">`, `<meta name="theme-color" content="#0f0f0f">`
- `<link rel="stylesheet" href="/styles.css">` and `<script src="/script.js" defer></script>`
- The skip link: `<a class="skip-link" href="#content">Skip to content</a>`
- The whole `<header class="site-header">` block: the site name link (which holds the logo `<img class="site-logo" src="/photos/adinGilmore_logo_transparent.png" alt="" width="332" height="280">` followed by `<span>Adin Gilmore</span>`), the menu toggle button with its three `<span>`s and ARIA attributes, and the `<nav class="primary-navigation" id="primary-navigation">`. `script.js` finds these by class and id, so renaming them breaks the mobile menu.
- `<main id="content">`, because the skip link targets it
- The whole `<footer class="site-footer">` block, including `<span id="current-year">`

## What to change per page

- `<title>`: use `Adin Gilmore | <Page name>`
- `<meta name="description">`: one sentence specific to this page
- `aria-current="page"`: move it from Home to this page's nav link. Exactly one link per page carries it.
- The `<link rel="preload" as="image">` in the head: keep it only if this page has a large image at the top, and point it at that image. Otherwise remove it.
- The content inside `<main id="content">`

## Navigation

If the new page should appear in the menu, add its link to the `<nav>` in **every** HTML file under `public/`, in the same position, so the menu is identical everywhere. Find them all with `find public -name "*.html"`. If the page already has a nav link (as `/about` and `/contact` do), don't add a duplicate.

## Page content and headings

- Every page opens with the same small label directly above its `<h1>`, with this exact text, so the top of each page looks the same:

  ```html
  <section class="page-intro" aria-labelledby="PAGE-title">
    <p class="eyebrow">Composer · Conductor · Musician</p>
    <h1 id="PAGE-title">Page heading</h1>
    <span class="accent-rule" aria-hidden="true"></span>
    ...
  ```

  Don't replace the text with a page-specific label (such as "Get in touch"); it stays "Composer · Conductor · Musician" on every page. The `·` is a middle dot with a space on each side.
- Use one `<h1>` per page. Give it an `id` and point the section at it with `aria-labelledby`, as the homepage hero does.
- Wrap content in `<section>`s inside `<main>`.
- Images get real `alt` text, plus `width` and `height` attributes to avoid layout shift. Photos live in `public/photos/`, and `.webp` is preferred.
- Reuse existing classes where they fit: `.eyebrow` (small uppercase label), `.accent-rule` (short divider), `.button .button-primary` / `.button .button-secondary`, and `.hero` / `.hero-image` / `.hero-copy` for an image-beside-text layout.
- A "Browse Music" button always uses this exact markup, the same as on the homepage and About page. It is the primary button, it links to Adin's music site, and the icon is the ♫ music symbol (not an arrow):

  ```html
  <a class="button button-primary" href="https://www.agmstudios.net">
    Browse Music
    <span class="button-arrow" aria-hidden="true">♫</span>
  </a>
  ```

  Keep the `button-arrow` class, since that is what styles the icon in `styles.css`, even though the icon is no longer an arrow.
- If you don't have the real page copy, use obviously placeholder text (e.g. "[Bio paragraph goes here]") rather than inventing facts about Adin, and tell the user what needs filling in.

## Styling new content

Add any new CSS to `public/styles.css` instead of inline `style` attributes or per-page stylesheets, so the site keeps one consistent stylesheet. Put new rules in a commented block named for the page (e.g. `/* About page */`) above the `@media` queries, and put their responsive overrides inside the existing media queries rather than new ones.

Match the existing system:

- **Colors:** use the variables `var(--header)` (`#0f0f0f`, the header and nav background, which must stay the same at every screen size) and `var(--muted)` for secondary text. Body text is `#f7f7f5` on a `#090a0b` page. Don't introduce new accent colors without asking.
- **Width and gutters:** constrain content the same way `.hero` does, with `width: min(100% - 2 * var(--page-gutter), 76rem); margin: 0 auto;`, so edges line up with the header and footer.
- **Fluid type:** use `clamp()` for headings, in line with the existing `h1` and `.hero-description`.
- **Breakpoints:** desktop is `min-width: 760px`, tablet/mobile is `max-width: 759px` and small phones are `max-width: 380px`. Check that the layout stacks to a single column below 760px.

## Before you finish

1. Open the new file next to `public/index.html` and compare the head, header and footer. They should match line for line apart from the per-page changes above. In particular, check that the header logo is present and uses `/photos/adinGilmore_logo_transparent.png`. Don't use `adinGilmore_logo.png`, which has a checkerboard baked into the image and shows as a gray box.
2. Check that the "Composer · Conductor · Musician" label sits directly above the `<h1>`.
3. Confirm that every HTML file has the same nav links, and that each page marks only its own link with `aria-current`.
4. Tell the user the URL to visit (e.g. `/about`) and list any placeholder content they need to replace.
