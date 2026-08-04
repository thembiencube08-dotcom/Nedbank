# Nedbank Clone — Coursework Project

A recreated bank website built with React, TypeScript, styled-components,
and react-router-dom, for a coursework assignment. Not affiliated with
the real Nedbank.

## Run it

```bash
npm install
npm run dev
```

Then open the printed localhost URL.

## Build for production

```bash
npm run build
npm run preview
```

## Pages

- `/` — Home
- `/personal` — Personal banking
- `/business` — Business banking
- `/about` — About Us
- `/contact` — Contact Us (working form state, no backend)

## Structure

```
src/
  components/   Navbar, Footer, Button, Ripple (signature motif), Section
  pages/        Home, Personal, Business, About, Contact
  styles/       theme.ts (design tokens), GlobalStyle.ts
```
