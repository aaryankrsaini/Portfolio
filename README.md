# Aaryan Kumar Saini, portfolio

[![The opening of the site: Aaryan leaning on the letters of his own name](public/og.jpg)](https://aaryankrsaini.vercel.app)

**[aaryankrsaini.vercel.app](https://aaryankrsaini.vercel.app)**

I am a junior quality engineer in Jaipur. I test web and mobile apps, and build tools that make testing easier. This is the code of my portfolio.

## What is in it

- **An opening that fits every screen.** The letters of my name are sized so that their top edge meets my hand in the photo, from a small phone to a large monitor.
- **Real projects, one per screen,** with real screenshots as tabs in one browser window.
- **A live demo of my locator picker.** Press "Try it on this page", point at anything, and get the most reliable Playwright locator for it.
- **Smooth scrolling.** Nothing is tied to the scroll position; things play once, when they come into view.
- **It works for everyone:** by keyboard, with a screen reader, with reduced motion, and without JavaScript.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # 21 tests: the facts, the links, the pictures and the locator engine
npm run build   # static files in out/
```

All the text is in [`lib/content.ts`](lib/content.ts).

## Built with

Next.js, React and TypeScript, plain CSS, no animation library.

## Fonts

- **Melodrama** by the Indian Type Foundry, under the [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl). The build downloads the original file from Fontshare.
- **Saini Sans**, a modified version of a typeface by GitHub and Degarism, under the [SIL Open Font License](app/fonts/OFL.txt).

My previous portfolio is in the [`old-portfolio`](../../tree/old-portfolio) branch.