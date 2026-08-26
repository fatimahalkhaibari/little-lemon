# Little Lemon — Table Booking

Capstone project for the **Meta Front-End Developer Professional Certificate** (Coursera).
A single-page-style restaurant website for **Little Lemon**, a Mediterranean kitchen in Chicago,
built with React, with a fully validated table-booking flow.

> Peer-grading assignment: **"Booking a table on the Little Lemon website."**

![Stack](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![Vitest](https://img.shields.io/badge/Vitest-4-green)

---

## Connect with me

If you enjoyed this project, follow me on GitHub and let's connect!

[![GitHub](https://img.shields.io/badge/GitHub-%40bayupradityaa-17362e?logo=github&logoColor=white&labelColor=0a0a0a)](https://github.com/bayupradityaa)

- **GitHub:** [github.com/bayupradityaa](https://github.com/bayupradityaa)

---

## Features

- **Editorial, Awwwards-inspired UI** — hand-crafted design system: Fraunces display serif,
  Karla body, restrained radii, hairline-led surfaces, and a dark-to-light section rhythm.
- **Motion without bloat** — scroll reveals (IntersectionObserver), cursor parallax (rAF lerp),
  line-by-line headline reveal, and a tall-sticky *"Good food / Good people / Good days"*
  signature moment. All respects `prefers-reduced-motion`.
- **Fully validated booking form** — date (no past days), time, guests (1–10), occasion,
  name, email, phone. Inline errors, `aria-invalid`, `aria-describedby`, live announcements.
- **Mock API per the course pattern** — `fetchAPI(date)` returns deterministic time slots,
  `submitAPI(formData)` confirms; driven by `useReducer` (`initializeTimes` / `updateTimes`).
- **Semantic, responsive, accessible** — skip-link, landmarks, labelled regions, focus-visible
  rings, mobile-first breakpoints, horizontal-scroll menu preview with scroll-snap.

---

## Tech stack

| Layer      | Choice |
| ---------- | ------ |
| Framework  | React 19 |
| Tooling    | Vite 8 |
| Routing    | react-router-dom v7 |
| Testing    | Vitest 4 + Testing Library |
| Linting    | oxlint |
| Styling    | Hand-crafted CSS (custom properties / design tokens) |

---

## Getting started

**Prerequisites:** [Node.js](https://nodejs.org) 18+ (tested on 24.x) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server  →  http://localhost:5173
npm run dev

# 3. Run the unit tests (22 tests)
npm test

# 4. Build for production  →  dist/
npm run build
```

---

## Project structure

```
src/
├── App.jsx                    # Routes, layout (Header/Footer), skip-link
├── main.jsx                   # React entry
├── index.css                  # Design tokens + global styles + motion primitives
├── setupTests.js              # Jest-DOM + matchMedia stub for jsdom
├── components/
│   ├── Header/Footer          # Sticky editorial nav + footer
│   ├── Hero                   # Editorial hero with line-by-line headline
│   ├── Specials               # Weekly specials (featured + 2 sides)
│   ├── MenuPreview            # Horizontal-scroll menu strip
│   ├── Reviews                # Guest reviews
│   ├── StorySection           # Our story + history timeline
│   ├── SignatureMoment        # Tall-sticky "GOOD FOOD / GOOD PEOPLE / GOOD DAYS"
│   ├── ReservationCta         # Lemon-yellow booking band
│   ├── BookingForm            # Validated reservation form (course pattern)
│   └── art/Art.jsx            # All hand-drawn SVG illustrations & icons
├── hooks/
│   ├── useInView.js           # IntersectionObserver scroll reveal
│   ├── useScrollProgress.js   # 0→1 scroll progress (signature moment)
│   └── useMouseParallax.js    # Cursor parallax (rAF, reduced-motion safe)
├── reducers/
│   └── timesReducer.js        # initializeTimes / updateTimes
├── utils/
│   └── api.js                 # Mock fetchAPI / submitAPI
├── pages/
│   ├── HomePage.jsx           # Home composition
│   ├── AboutPage.jsx          # Our story
│   ├── MenuPage.jsx           # Full menu
│   ├── BookingPage.jsx        # Booking form page
│   └── ConfirmedBookingPage.jsx
└── tests/
    ├── App.test.jsx           # Routing & page content
    ├── BookingForm.test.jsx   # Form labels, validation, submission
    └── timesReducer.test.js   # Reducer behaviour
```

---

## Accessibility

- Skip-to-content link; semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`).
- Every form control has an associated `<label>`; errors expose `aria-invalid` +
  `aria-describedby` and are announced via a live region.
- `fieldset`/`legend` groups the reservation and contact sections.
- Focus-visible rings everywhere; the hamburger exposes `aria-expanded`/`aria-controls`.
- All motion respects `prefers-reduced-motion` (reveals, parallax, and the signature
  moment collapse to fully-visible static content).

---

## Testing

```bash
npm test
```

Coverage: routing and page content, every booking-form field, past-date rejection,
guest-range validation, invalid submission messages, reducer `initializeTimes` /
`updateTimes` (including the default case).

---

## Submitting on Coursera

1. Create a public repository on GitHub.
2. Push this project:

   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```

3. Copy the repository URL into the Coursera submission field.

---

## Rubric checklist

| Criterion | Where it lives |
| --------- | -------------- |
| UX/UI design | `src/index.css` design tokens, editorial layout system |
| Accessibility tags | Labels, aria-* across all components; `BookingForm.jsx` |
| Unit tests | `src/tests/*` — run with `npm test` |
| Functional booking + validation | `BookingForm.jsx`, `timesReducer.js`, `api.js` |
| Semantics & responsiveness | Semantic landmarks; `clamp()`, breakpoints, scroll-snap |
| Git repository | Commit history on the default branch |
| Clean, commented code | JSDoc on hooks/reducers; consistent structure |
| Edge cases + error messages | Past dates, guest range, empty/invalid fields |
| Documentation | This README + inline comments |

---

_© Little Lemon · a Meta Front-End Certificate capstone project._
