# Sasi Kiran Portfolio

A static, interactive portfolio for Sasi Kiran, focused on AI/ML, agentic systems, and software engineering. The site presents selected projects, a personal journey, engineering process, skills, education, and contact links through an animated single-page experience.

## How to Run

No package installation or build step is required.

### Option 1: Python

From the project root, run:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser.

On Windows, `py -m http.server 8000` can be used if `python` is not available.

### Option 2: Node.js

If Node.js is installed, run:

```bash
npx serve .
```

Open the local URL printed in the terminal.

The site should be served through a local HTTP server. Opening `index.html` directly with a `file://` URL can prevent browser ES modules and local assets from loading correctly.

## Features

- Responsive single-page portfolio layout
- Hero section with typewriter name reveal and hero media
- Preloader with animated transition
- Custom cursor and particle trail on desktop
- Smooth scrolling with Lenis
- Scroll-triggered reveals and transitions with GSAP and ScrollTrigger
- Mobile navigation overlay
- Horizontally scrollable selected-work showcase on desktop
- Reduced-motion support
- Keyboard skip link and semantic section landmarks
- Data-driven content rendering from JavaScript modules
- Resume download button and social/contact links

## Portfolio Sections

- **About:** Personal introduction, philosophy, and availability status
- **Journey:** Education and experience timeline
- **Selected Work:** Flagship projects and architecture flows
- **Systems I've Worked With:** Agentic AI and intelligent-system capabilities
- **Process:** How projects are approached and built
- **Skills:** Technical skills grouped by category
- **Education:** Education and experience details
- **Contact:** Location, resume, and external profile links

## Featured Projects

1. **Context Engineering System** — Context assembly, memory, relevance, and state management around an AI model.
2. **Browser Agent** — An agent that plans and executes browser tasks, then verifies and recovers from unexpected states.
3. **Personal Learning Twin** — A personalized knowledge system for tracking study patterns, knowledge gaps, and learning sequences.
4. **Multi-Agent Orchestration** — Additional project content is available in the project data and can be displayed by the project renderer.

## Project Structure

```text
.
├── index.html                 # Page shell and semantic sections
├── style.css                  # Global layout, responsive styles, and visual effects
├── public/
│   ├── images/                # Profile and Open Graph images
│   ├── media/                 # Hero and project media
│   └── resume/                # Resume PDF
└── src/
    ├── main.js                # Application bootstrap and orchestration
    ├── animations/            # Loader, cursor, typewriter, and scroll animation logic
    ├── components/             # Section renderers and UI behavior
    ├── content/                # Profile, project, skill, journey, and link data
    └── utils/                  # Smooth-scroll and reduced-motion helpers
```

## Editing Content

Most portfolio copy can be changed without editing the HTML:

- `src/content/profile.js` — name, tagline, bio, philosophy, location, status, and resume path
- `src/content/projects.js` — project descriptions, architecture, stack, links, and evidence
- `src/content/journey.js` — timeline entries
- `src/content/skills.js` — skill groups and technologies
- `src/content/education.js` — education information
- `src/content/experience.js` — experience information
- `src/content/links.js` — email and social profile URLs
- `src/content/exploring.js` — exploring content, where used

Set an optional link to `null` when it should be hidden by the renderer. Replace placeholder social URLs before publishing.

## Assets

See [`public/ASSETS.md`](public/ASSETS.md) for the expected asset names and recommended formats.

The resume button currently points to:

```text
/public/resume/resume.pdf
```

Add a real PDF at `public/resume/resume.pdf` before deployment, or update the path in `src/content/profile.js` and `src/content/links.js`. The current project imagery and hero video use remote URLs, so an internet connection is required for those assets and the CDN libraries to load.

## External Dependencies

Dependencies are loaded in `index.html` from CDNs:

- GSAP 3.12.5
- GSAP ScrollTrigger 3.12.5
- Lenis 1.0.42
- Google Fonts: Playfair Display and Inter

There is no `package.json` and no local bundler. For an offline deployment, download and self-host these assets and update the corresponding references in `index.html`.

## Deployment

This project can be deployed to any static hosting provider that serves the repository root, including GitHub Pages, Netlify, Vercel, or Cloudflare Pages.

Use these settings when a provider asks for them:

- **Build command:** none
- **Output directory:** project root (`.`)
- **Entry file:** `index.html`

After deployment, verify the canonical URL and Open Graph URL in `index.html`, and confirm that the resume file and all external links point to real destinations.

## Verification Checklist

- Start a local server and open the portfolio in a browser.
- Confirm the loader exits and the hero media loads.
- Test desktop cursor, navigation, horizontal project scrolling, and resume download.
- Test the mobile menu and responsive layout.
- Test with reduced motion enabled.
- Check the browser console for CDN or missing-asset errors.
- Add `public/resume/resume.pdf` and replace placeholder profile URLs before publishing.
