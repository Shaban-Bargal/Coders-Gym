# Coders Gym

Live demo: https://shaban-bargal.github.io/Coders-Gym/ (served from the `gh-pages` branch)

An animated landing page for a gym, built to practise motion and layout in React.

## Stack

- React 19 with Vite
- Tailwind CSS 3
- Framer Motion for the section and scroll animations
- react-icons for the icon set

## Sections

Navbar with a mobile menu, hero, about, "what we offer" (three equipment cards), two
promo banners, pricing (three plans), a discount call to action, and the footer.

## Run locally

```bash
npm install
npm run dev
npm run build
```

The build is set up for `/Coders-Gym/` (`base` in `vite.config.js`), matching the
GitHub Pages URL.

## About this source

This is a reconstruction, not the original project files. The repo previously only had
the Vite build output on `gh-pages`; no source map shipped with it. The components here
were rebuilt from the readable structure of the production bundle:

- Every component, class string, text, image and animation value is taken from the
  bundle, so the page renders the same (verified against the live site).
- The original file names, component split and Tailwind config are not recoverable.
  Components are grouped by section, and `tailwind.config.js` (colors `primary`
  `#ff9801` / `secondary` `#fb923c`, the `playfair` font, the container padding) was
  derived from the compiled CSS.
- `src/index.css` carries the custom `primary-btn` class that the bundle's CSS has.
- `slick-carousel` styles are imported in `src/main.jsx` because the compiled CSS
  contains them; no carousel is used in the page.
