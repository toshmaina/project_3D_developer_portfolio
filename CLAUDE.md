# CLAUDE.md

Guidance for AI coding agents working in this repository.

## Project Overview

A single-page 3D developer portfolio built with **React 18 + Vite 4**, **Three.js** (via `@react-three/fiber` and `@react-three/drei`), **Tailwind CSS 3**, and **Framer Motion**. The contact form sends mail client-side through **EmailJS**.

It started from the JavaScript Mastery tutorial template (`adrianhajdin/project_3D_developer_portfolio`) and has been personalized for **James Maina** (Software Engineer) from his resume. See [Personalization Checklist](#personalization-checklist) for what remains.

## Commands

```sh
npm install        # install dependencies (node_modules is not committed)
npm run dev        # start Vite dev server (default http://localhost:5173)
npm run build      # production build to dist/
npm run preview    # serve the production build locally
```

There is **no test suite, linter, formatter, or TypeScript checking** set up. Use `npm run build` to confirm changes compile.

## Environment Variables

The contact form (`src/components/Contact.jsx`) reads these from a `.env` file in the project root. `.env` is gitignored; copy `.env.example` (committed, values blank) to create it. Vite inlines these at build time, so they must also be set in the hosting provider's build environment.

```
VITE_APP_EMAILJS_SERVICE_ID=...
VITE_APP_EMAILJS_TEMPLATE_ID=...
VITE_APP_EMAILJS_PUBLIC_KEY=...
```

Vite only exposes variables that start with `VITE_`, through `import.meta.env`. Never hardcode these values in source code.

## Architecture

```
index.html              # Vite entry; mounts #root, loads /src/main.jsx
public/
  desktop_pc/           # GLTF model for Hero (scene.gltf + scene.bin + textures)
  planet/               # GLTF model for Contact (Earth)
  logo.svg              # favicon
src/
  main.jsx              # ReactDOM root, StrictMode, imports index.css
  App.jsx               # Page layout: every section stacked in order inside <BrowserRouter>
  index.css             # Tailwind directives, Poppins font, custom CSS classes
  styles.js             # Shared Tailwind class strings (padding, heading text styles)
  constants/index.js    # ALL portfolio content: navLinks, services, technologies,
                        #   experiences, testimonials, projects
  assets/               # Images; re-exported by name from assets/index.js
    company/            # Experience company logos
    tech/               # Technology icons (used as decals on 3D balls)
  hoc/SectionWrapper.jsx# HOC: wraps a section in motion.section + anchor span
  utils/motion.js       # Framer Motion variant factories
  components/
    index.js            # Barrel export for all sections + canvases
    Navbar, Hero, About, Experience, Tech, Works, Feedbacks, Contact
    Loader.jsx          # CanvasLoader: drei <Html> progress fallback for Suspense
    canvas/             # react-three-fiber scenes
      Computers.jsx     # Hero desktop PC model (responsive via matchMedia)
      Earth.jsx         # Auto-rotating planet in Contact section
      Ball.jsx          # Icosahedron with tech icon decal (one Canvas per tech)
      Stars.jsx         # Background point cloud behind Contact (maath random)
```

### Page Flow (`App.jsx`)

`Navbar` + `Hero` (on the `bg-hero-pattern` background) → `About` → `Experience` → `Tech` → `Works` → `Feedbacks` → `Contact` + `StarsCanvas` (absolutely positioned behind Contact).

The app uses no real routes. `react-router-dom` only supplies the `<Link to='/'>` on the navbar logo. Navigation works through in-page hash anchors.

## Key Conventions

### Content Lives in `src/constants/index.js`
Section components map over arrays exported from `constants`. To add or change experiences, projects, technologies, services, or testimonials, **edit the data rather than the JSX**. Data shapes:
- `technologies`: `{ name, icon }`
- `experiences`: `{ title, company_name, icon, iconBg, date, points[], company_url?, description?, stack?[] }`. `company_url` turns the company name into an external link (new tab, with a small link icon). `description` renders as an italic line under the company name, and `stack` renders as pill tags under the points. All three are optional.
- `projects`: `{ name, description, tags: [{ name, color }], image, source_code_link?, live_demo_link? }`. Both links are optional; `Works.jsx` renders a button only for the links that are present. `tag.color` is a Tailwind class name, such as `"blue-text-gradient"`, defined in `index.css`.
- `testimonials`: `{ testimonial, name, designation, company, image }`. Currently empty. `App.jsx` renders `Feedbacks` only when the array has entries.
- `socialLinks`: `{ name, url }`, rendered as links under the Contact heading.
- `services`: `{ title, icon }`
- `navLinks`: `{ id, title }`. Each `id` must match a `SectionWrapper` `idName`.

### Adding an Image Asset
1. Put the file in `src/assets/` (or `company/` / `tech/`).
2. Import it and add it to the named export in `src/assets/index.js`.
3. Import it by name from `"../assets"` where it is needed (usually `constants/index.js`).

### Sections Use `SectionWrapper`
Export section components as `export default SectionWrapper(Component, "anchorId")`. The HOC:
- wraps the section in a `motion.section` with `staggerContainer()` variants, `initial='hidden'`, and `whileInView='show'` (runs once)
- applies `styles.padding max-w-7xl mx-auto`
- renders `<span className='hash-span' id={anchorId}>` so nav anchors land below the fixed navbar

Children use `variants={...}` from `utils/motion.js` (`textVariant`, `fadeIn`, `zoomIn`, `slideIn`) and inherit the `hidden`/`show` states. **Do not** set `initial`/`animate` on children inside a wrapped section, or the stagger stops working.

Current anchor IDs: `about`, `work` (Experience), `contact`. Tech, Works, and Feedbacks pass `""`.

The `experiences` array also contains an education entry (Maasai Mara University), and the section heading reads "Experience & Education."

### Styling
- Tailwind with custom theme tokens in `tailwind.config.cjs`: colors `primary`, `secondary`, `tertiary`, `black-100`, `black-200`, `white-100`; `shadow-card`; extra breakpoint `xs: 450px`; `bg-hero-pattern`.
- Use shared typography and padding from `styles.js` (`styles.sectionHeadText`, `styles.sectionSubText`, `styles.heroHeadText`, `styles.paddingX`, etc.) instead of repeating long class strings.
- Custom CSS classes in `index.css`: `hash-span`, `black-gradient`, `violet-gradient`, `green-pink-gradient`, `orange-text-gradient`, `green-text-gradient`, `blue-text-gradient`, `pink-text-gradient`, `canvas-loader`. (`card-img_hover` is used in `Works.jsx` but is **not defined** anywhere, so it currently does nothing.)
- Code style: functional components, arrow functions, single quotes in JSX attributes, double quotes in JS imports and strings, 2-space indent, `.jsx` for components.
- Config files use `.cjs` because `package.json` sets `"type": "module"`.

### 3D / react-three-fiber
- Each `*Canvas` component owns its own `<Canvas>`, wraps scene content in `<Suspense fallback={<CanvasLoader />}>`, and includes `<Preload all />`.
- Static scenes use `frameloop='demand'`, `dpr={[1, 2]}`, and `gl={{ preserveDrawingBuffer: true }}`. Keep `frameloop='demand'` for new static scenes to save GPU work. `Stars` uses the default loop because it animates in `useFrame`.
- GLTF models load with `useGLTF("./<folder>/scene.gltf")` from `public/`. Keep the `scene.gltf`, `scene.bin`, and `textures/` files together.
- `OrbitControls` usually has `enableZoom={false}` and the polar angle locked to `Math.PI / 2` so page scrolling is not hijacked.
- `Stars.jsx` imports `maath/random/dist/maath-random.esm` directly. Keep this path.
- `Tech` renders **one WebGL Canvas per technology** (13 contexts). Browsers cap active WebGL contexts (often about 16), so adding many more icons, or more canvases elsewhere, can cause "Too many active WebGL contexts" errors and lost contexts, especially on mobile. To add more, consider a single shared canvas or drei's `<View>`, or show static icons on mobile.

### Library Quirks
- `react-tilt` (v0.1.4) is used as `import Tilt from "react-tilt"` in `Works.jsx` and `About.jsx`. It is old and unmaintained, so keep the current import form. In `About.jsx`, the `options` prop is mistakenly placed on an inner `<div>` rather than on `<Tilt>`, so the service cards use Tilt defaults.
- `react-vertical-timeline-component` needs its CSS import (`react-vertical-timeline-component/style.min.css`) in `Experience.jsx`.
- Pinned major versions: three `0.149`, fiber `8`, drei `9`, framer-motion `9`, Vite `4`. Upgrading any of them can bring breaking API changes. Check compatibility before bumping.

## Personalization Checklist

Personal details are hardcoded in `index.html` (`<title>`, description), `Navbar.jsx`, `Hero.jsx`, `About.jsx` (overview), and `Contact.jsx` (`to_name` / `to_email`), in addition to `constants/index.js`.

Still placeholder or generated:
- All company icons are real logos (`company/skyworld.jpg`, `chumz.png`, `poahelp.png`, `mmarau.jpg`). The project covers (`src/assets/{poahelp,inventory,calabash,drivingschool,mmarautech}.svg`) are still generated title cards. Replace them with real screenshots when available.
- `src/assets/logo.svg` and `public/logo.svg` are a generated "JM" monogram.
- Unused template images (`carrent.png`, `jobit.png`, `tripguide.png`, `company/{meta,shopify,starbucks,tesla}.png`, some `tech/` icons) remain on disk but are no longer imported.

## Gotchas

- `Contact` uses `alert()` for success and error feedback. `emailjs.send()` (v3) throws synchronously when a key is missing, so `handleSubmit` awaits it inside `try/catch/finally`; don't switch back to a `.then(success, error)` handler.
- `Computers.jsx` switches scale and position at `max-width: 500px` through `window.matchMedia`. This is separate from Tailwind's breakpoints.
- `hero-pattern` in the Tailwind config points to `/src/assets/herobg.png` by absolute dev path. It works in both dev and build because Vite rewrites it, but keep it in mind if you move the file.
- Deployed on Vercel via `vercel.json` (Vite preset, `npm ci`, output `dist/`, long-lived cache headers for hashed `/assets/*` and shorter caching for the GLTF folders). The three `VITE_APP_EMAILJS_*` variables must be set in the Vercel project's Environment Variables, or the contact form breaks. There is no CI. `dist/` is gitignored.
