# FTC Team 27406 – Team Website

Modern, high-performance robotics team site: clean, technical, and professional.

## Quick start

1. Open `index.html` in a browser, or serve the folder with any static server:
   - **Node:** `npx serve .` or `npx live-server`
   - **Python:** `python -m http.server 8000`
2. Replace placeholder content (team name, stats, sponsors, contact email, media links).

## Configuration

### YouTube (home + media)
- **js/youtube.js** – Set `VIDEO_ID` to your latest video ID, or `CHANNEL_UPLOADS_PLAYLIST_ID` (and optionally a YouTube Data API key) to auto-pull the latest upload.

### Competitions (FIRST API)
- **js/api.js** – Set `FIRST_API_KEY` (from [FIRST API](https://ftc-api.firstinspires.org)). The script calls the FIRST FTC API for upcoming events; without a key, the sample event card is shown.

### Live page
- **js/api.js** – Set `LIVESTREAM_URL` (e.g. YouTube embed URL) to show the stream during events. Live rank/OPR/W-L can be wired to FTCScout or your own backend.

### Outreach (Google Calendar)
- **js/outreach.js** – Set `CALENDAR_SUBSCRIBE_URL` to your public Google Calendar iCal URL so “Sync Outreach Calendar” works.
- For dynamic event loading, use the Google Calendar API (API key or OAuth) and append events into `#outreach-events`.

### Contact form
- **media.html** – Form submit is a placeholder. Wire to your backend, or use Formspree / Netlify Forms / similar and set the form `action`.

### Analytics
- **js/main.js** – `window.ftc27406Analytics` is a placeholder. Add your analytics snippet (e.g. Google Analytics) in the same file or in each page’s `<head>`.

## 404 page

- **404.html** – Custom branded 404. Configure your host to serve it for missing paths:
  - **Netlify:** already uses `404.html` by default.
  - **GitHub Pages:** rename to `404.html` (already done) and ensure the repo is set to serve from root or `/docs`.
  - **Apache:** `ErrorDocument 404 /404.html`
  - **Vercel:** add `"rewrites": [{ "source": "/(.*)", "destination": "/404.html" }]` only for 404s, or use their 404 convention.

## File structure

```
ftc-27406-website/
├── index.html
├── competitions.html
├── live.html
├── outreach.html
├── robots.html
├── portfolio.html
├── media.html
├── about.html
├── contact.html
├── 404.html
├── css/
│   ├── main.css      # Design system, nav, footer, cards, buttons
│   └── pages.css     # Page-specific sections
├── js/
│   ├── main.js       # Nav toggle, stat counters, current page
│   ├── api.js        # FIRST API, livestream, live stats
│   ├── youtube.js    # Latest/featured video
│   └── outreach.js   # Add to Calendar (.ics), subscribe link
└── README.md
```

## Brand

- **Fonts:** Nasalization (display), Inter (body). Nasalization loaded from CDN; Inter from Google Fonts.
- **Colors:** Bright Blue `#2498DC`, Dark Blue `#1C7AB1`, Bright Orange `#FF8300`, Light Orange `#FF9C33`, Bright Yellow `#FFE400`, grays and white as in `css/main.css`.

## License

Use and modify for FTC Team 27406. Replace placeholders and assets (logos, images, PDFs) with your own.
