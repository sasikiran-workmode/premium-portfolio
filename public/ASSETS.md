# Asset Directory — What Goes Here

Place your media and document files in the correct subdirectories below.

---

## /media/hero/

| File | Required | Notes |
|---|---|---|
| `hero.mp4` | ✅ Required | Your 5-second seamless loop video (H.264, max 3MB) |
| `hero.webm` | Recommended | WebM version for better compression in Chrome |

---

## /media/project-01/

Context Engineering System assets.

| File | Notes |
|---|---|
| `screenshot-1.jpg` | Optional — UI or terminal screenshot |
| `screenshot-2.jpg` | Optional |
| `demo.mp4` | Optional — short demo video (30–90 seconds) |

---

## /media/project-02/

Browser Agent assets.

| File | Notes |
|---|---|
| `screenshot-1.jpg` | Optional — agent running, browser UI |
| `demo.mp4` | Optional — demo of agent executing a task |

---

## /media/project-03/

Personal Learning Twin assets.

| File | Notes |
|---|---|
| `screenshot-1.jpg` | Optional |
| `demo.mp4` | Optional |

---

## /images/

| File | Notes |
|---|---|
| `profile.jpg` | Optional — if you want a profile photo |
| `og-image.jpg` | Recommended — 1200×630px Open Graph image for link previews |
| `architecture-*.svg` | Optional — SVG architecture diagrams if you have them |

---

## /resume/

| File | Required | Notes |
|---|---|---|
| `resume.pdf` | ✅ Required | Your resume — linked from the Download Resume button |

---

## Video optimization tips

If your hero media is a GIF, convert it:
```
ffmpeg -i input.gif -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" hero.mp4
ffmpeg -i input.gif -c:v libvpx-vp9 -b:v 0 -crf 30 hero.webm
```

For project demo videos, keep them under 20MB and at 1280×720.
