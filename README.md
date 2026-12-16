# Cam website

The landing page for Cam (https://github.com/cam-browser/cam-browser). Plain HTML, CSS and a little JavaScript; no build step.

- `index.html`, `styles.css`, `tokens.css` (every colour and font), `base.css`, `script.js`
- `assets/img`: real captures of Cam from the launch film; `assets/video/agent.mp4`: a real recording
- Preview: `python3 -m http.server 8474 --bind 127.0.0.1` in this folder, then open http://localhost:8474
- The hero is scroll-driven with CSS scroll timelines (Safari 26, Chrome). Other browsers and Reduce Motion get the finished sunrise and the window below it.
- Published at https://cam-browser.github.io with GitHub Pages (this repository's `main` branch). If the address changes, update `canonical`, `og:image`, `sitemap.xml` and `robots.txt`.
