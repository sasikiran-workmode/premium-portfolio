# Media and Link Check

**Date:** 2026-08-26

## Changes made

- Replaced the local hero MP4/WebM references with a public MP4 from MDN:
  `https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4`
- Replaced the three project card placeholders with public Unsplash images:
  - Context Engineering: `photo-1518770660439-4636190af475`
  - Browser Agent: `photo-1550751827-4bd374c3f58b`
  - Personal Learning Twin: `photo-1516321318423-f06f85e504b3`
- Replaced the missing local Open Graph/Twitter image with the first Unsplash image.
- Corrected the Lenis CDN path from `bundled/lenis.min.js` to `dist/lenis.min.js`.
- Kept the existing Lenis availability guard so a CDN failure cannot stop page startup.
- Made the completed loader visually hidden.

## URL verification

The online image URLs, hero video URL, and corrected Lenis URL returned HTTP 200 during the check.

## Remaining broken or incomplete references

- `/public/resume/resume.pdf` is still a missing local file. `public/resume/` is empty, so Download Resume returns 404 until a PDF is added or the link is replaced.
- `https://sasikiran.dev` is used for canonical and Open Graph metadata. Verify it after deployment.
- GitHub, LinkedIn, LeetCode, Kaggle, and project URLs are `null`, so they are intentionally hidden and do not generate broken requests.
- The local hero files remain in `public/media/hero/`, but the page no longer depends on them.
- Project media directories and `public/images/` remain empty because the page now uses online media.

## Expected browser check

Run `python -m http.server 8000` from the project root and open `http://localhost:8000`. The console should have no `Lenis is not defined` error, the loader should disappear, the hero video should load, and all three project cards should show images.