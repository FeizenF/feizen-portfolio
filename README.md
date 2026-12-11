# FEIZEN / Cybersecurity Portfolio

A single-page portfolio for **Fernanda Brian Kholish (Feizen)**, a cybersecurity
student and application developer. The hero is a beige CRT monitor displaying a
live terminal readout, followed by five full-screen sections in a standard
portfolio order.

Hero, About, Projects, Contributions, Expertise, Contact. Each section fills one
screen, and navigation lands flush on the section it points to.

## Design notes

- **Hero monitor** — a CSS-built CRT: cream casing, bezel, curved screen,
  scanlines, flicker, knobs, stand, sticky notes, and a glitching `FEIZEN`
  wordmark over a terminal table. The screen content is real portfolio data, not
  decoration. A short boot overlay precedes it and is skipped on repeat visits.
- **Hero atmosphere** — the hero has its own scene behind the monitor: a slow
  radar sweep with concentric rings, a perspective floor grid, and a soft steel
  aura. The other sections share a quieter background.
- **Background** — a fixed cyber-steel field: a circuit network of right-angled
  traces and glowing nodes, three packets of light travelling along the longest
  traces, a faint technical grid, film noise, thin scanlines, and a vignette.
- **Binary rain** — only a handful of `0` and `1` trails fall behind the content,
  spaced out so the copy stays readable. It pauses when the tab is hidden and
  becomes a static scatter under reduced motion.
- **Portrait** — the About frame holds the real photo from
  `src/images/pfp.jpg`. A typographic identity plate remains as the fallback if
  the file is cleared.
- **Palette** — `#080b0f` background, `#11161c` and `#171d24` surfaces,
  `#e8e5dc` text, `#92979d` secondary text, and one restrained steel-blue accent.
- **Type** — Rajdhani for the `FEIZEN` wordmark and section titles, Share Tech
  Mono for body copy, JetBrains Mono for small technical labels, and Silkscreen
  for the boot word and small pixel accents. Navigation uses 12.5px links and a
  23px wordmark with the square `F` mark, so the menu stays readable at a
  glance. All self-hosted.
- **Boot screen** — a short boot sequence with a glitching `FEIZEN` word, typed
  terminal lines, a thin binary rain, a scan sweep, and a progress bar. It runs
  once per session and is skipped entirely under reduced motion.
- **Footer system line** — the footer prints `SYS CHECK <date> · ALL N LINKS OK`
  from `src/data/siteStatus.js`. A workflow probes every public destination once
  a day, so the line reflects real reachability instead of a fixed string. A
  failing link switches the dot and label to a muted amber warning.
- **Motion** — Lenis smooth scroll driven by the GSAP ticker, GSAP ScrollTrigger
  for the hero drift and section entrances, and a project rail that slides in
  then runs horizontally, pausing on hover, focus, and off-screen. Content
  blocks enter with a staggered lift, scale, and blur in the spirit of the cyber
  template; `prefers-reduced-motion` removes Lenis, the marquee, rain motion,
  glitch bursts, blur transitions, and reveal transforms while preserving the
  layout.
- **Contributions** — the section reads the public GitHub contributions JSON at
  runtime and draws the last 12 months as a grid in the site palette, with the
  yearly total and a link to the profile. If the API is unreachable, the graph
  is replaced by that link.
- **No bundled runtime dependencies** — fonts, icons, and images are local. The
  only network request is the public contributions JSON described above.

## Stack

- React 18 + Vite 6 (JSX, no TypeScript)
- Tailwind CSS (preflight and tokens only; layout is custom CSS)
- GSAP + ScrollTrigger for scroll choreography
- Lenis for weighted smooth scrolling
- Lucide React icons
- Self-hosted fonts via `@fontsource` (Rajdhani, Share Tech Mono, JetBrains Mono,
  Silkscreen)
- Official technology marks from Simple Icons (CC0) bundled locally

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build to dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run check      # Playwright smoke test (needs a preview server)
```

For `npm run check`, start `npm run preview` first, then run the check in a
second terminal. It verifies overflow, console errors, the six sections, exact
anchor landing, navigation state, the command palette, the project rail, the
contributions grid, the mobile menu, form validation, copy rules (no em dash),
typography, and reduced motion.

## Sections

| # | Section | Nav | Content |
|---|---------|-----|---------|
| — | Hero | FEIZEN | CRT monitor, terminal readout, glitching wordmark, scroll cue |
| 01 | About | About | Portrait, name, role, focus, Rust learning note, interests |
| 02 | Projects | Projects | Horizontal rail of seven projects, three with real repository links |
| 03 | Contributions | Contributions | Live GitHub contribution grid, yearly total, profile link |
| 04 | Expertise | Expertise | Grouped technology logos and names |
| 05 | Contact | Contact | `LET'S CONNECT.`, form, GitHub, LinkedIn, Instagram, footer |

## Customize content

All editable content lives in `src/data`; components do not need to change.

| File | Controls |
|------|----------|
| `src/data/about.js` | Name, alias, role, About copy, metadata, interests |
| `src/data/projects.js` | Project title, description, language icons, links |
| `src/data/technologies.js` | Technology names and grouping |
| `src/data/contact.js` | Email, GitHub, LinkedIn, Instagram |
| `src/data/profile.js` | Portrait and identity plate |
| `src/data/sections.js` | Navigation labels and section order |

### Portrait

The real photo lives at `src/images/pfp.jpg` and is imported in
`src/data/profile.js`:

```js
import portrait from '../images/pfp.jpg'

export const profile = {
  // ...
  photo: portrait,
  alt: 'Portrait of Fernanda Brian Kholish',
}
```

The same file feeds the About frame on every breakpoint.

### Project stack and links

Each project lists its stack as `brandIcons` keys, and the card renders the
official language marks instead of a text list:

```js
stack: ['react', 'flask', 'mysql'],
```

SIRAD, Feinance, Feizen Haven, and this portfolio point at their public
repositories. The four placeholder entries keep `github` and `demo` as `null`,
and the UI hides each action when its URL is missing. Add a real URL to show the
link:

```js
{
  id: 'wisata-magetan',
  // ...
  github: 'https://github.com/FeizenF/repository-name',
  demo: 'https://example.com',
}
```

### Contact

`src/data/contact.js` contains the verified GitHub, LinkedIn, and Instagram
profiles:

```js
export const contact = {
  email: '',                              // e.g. 'hello@example.com'
  github: 'https://github.com/FeizenF',
  linkedin: 'https://linkedin.com/in/FeizenF',
  instagram: 'https://instagram.com/FeizenF',
}
```

- Only filled channels appear in the contact list.
- The form validates name, email, subject, and message.
- With `email` set, a valid submission opens the visitor's mail app through a
  prefilled `mailto:` link.
- With `email` empty, the form does not pretend to send anything: it explains
  that the email channel is not connected and links to GitHub instead.

## Assets and scripts

```
src/assets/                 old project covers (kept, no longer imported)
public/                     favicon, OG cover, robots.txt, headers
scripts/build-brand-icons.cjs  regenerates src/data/brandIcons.js from Simple Icons
scripts/build-og.mjs        regenerates public/assets/og-cover.png
scripts/site-check.mjs      probes the public links and writes src/data/siteStatus.js
scripts/check.mjs           Playwright smoke test
```

```bash
npm run icons       # rebuild brand icon paths
npm run og          # rebuild the 1200x630 OG image
npm run site-check  # refresh the footer SYS CHECK line
```

Technology paths are unmodified Simple Icons SVGs (CC0 1.0). Icons render in a
muted monochrome by default and take the official brand colour on hover.

## Responsive behaviour

- The CRT monitor scales with `--crt-w`, so its casing, screen, and readout stay
  proportional from 1440px down to 390px.
- Every section is at least `100svh` tall and centres its content, so a nav click
  lands on a complete screen. On phones the form and project rail stay compact
  enough to fit one screen as well.
- The project rail uses two duplicated sets for a seamless horizontal loop, and
  pauses when the pointer or keyboard focus enters, when off-screen, and under
  reduced motion (where it becomes a normal horizontal scroll).
- Layouts collapse at 980px (projects/expertise heads, contact columns), 940px
  (desktop nav to menu), 760px (About stacks, compact tech list, tighter form),
  and 640px (smaller portrait, single-column About meta). Short desktop windows
  (`max-height: 830px`) get a compact variant so sections still fit one screen.
- Verified with no horizontal overflow at 1440, 1366, 820, and 390px.

## Deployment

The build uses `base: './'`, so `dist/` works at a domain root and under a
sub-path such as GitHub Pages' `/repository-name/`.

- **GitHub Pages** — publish `dist/` (for example with an Actions workflow). No
  base change is required.
- **Netlify** — `netlify.toml` is included (`npm run build`, publish `dist`).
- **Vercel** — `vercel.json` is included.
- **Other static hosts** — upload `dist/`.

Before going live on a real domain:

1. Set the canonical URL, `og:url`, and absolute `og:image`/`twitter:image`
   values in `index.html` (they are relative now because no domain is known).
2. Add a `sitemap.xml` and reference it from `robots.txt` if you want one.
3. Add an email address to `src/data/contact.js` when it is ready to be public.

## Automation

`.github/workflows/daily-site-check.yml` runs three times a day. It executes
`scripts/site-check.mjs`, which probes the public links listed in the script and
rewrites `src/data/siteStatus.js` with the date and status codes. When the file
differs, the workflow commits it as `chore(site-check): YYYY-MM-DD`; on repeat
runs the probe finds identical results and the job exits without a commit.

The commit is authored with the account's noreply address, so the repository
owner receives the contribution. Manual runs are possible from the Actions tab.
A push also triggers whichever host is connected to the repository (Netlify or
Vercel), so the deployed copy picks up the fresh check date.

## Project structure

```
index.html                  metadata, JSON-LD, root node
src/
  App.jsx                   boot state, background layers, nav, sections
  main.jsx                  font and stylesheet imports
  assets/                   old project covers
  components/               AmbientBackground, BinaryRain, BootScreen, CommandPalette,
                            Footer, Navigation, ProfileFrame, ProjectCard, Reveal,
                            TechIcon
  data/                     about, projects, technologies, contact, profile,
                            sections, brandIcons
  hooks/                    useActiveSection, useReducedMotion, useReveal,
                            useSectionMotion, useSmoothScroll
  lib/scroll.js             Lenis registry, flow offsets, anchor helpers
  sections/                 Hero, About, SelectedProjects, Contributions,
                            Expertise, Contact
  styles/                   global, typography, animations, sections, crt, motion
scripts/                    icon, OG, and Playwright check scripts
```

## Accessibility

- Semantic landmarks, skip link, visible focus rings.
- A command palette (`Ctrl+K` or `Cmd+K`, also reachable from the navbar button)
  filters the six sections by label or id and jumps to the chosen one. It keeps
  focus on the search field, exposes the highlighted row through
  `aria-activedescendant`, closes on `Escape`, and restores focus on close.
- Desktop and mobile navigation expose the active section with
  `aria-current="location"`.
- The mobile menu traps focus, closes on `Escape`, and restores focus.
- Form errors use `aria-invalid` and `aria-describedby`.
- Decorative rain, ambient layers, and identity-plate details are `aria-hidden`.
- Reduced motion removes the boot overlay, smooth scrolling, the project rail
  animation, binary rain motion, glitch bursts, and reveal transforms while
  preserving the full visual structure.
