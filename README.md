# Portfolio: Abhyudaya S. Raghuvanshi

Plain HTML5, CSS3 and vanilla JavaScript. No build step, no dependencies.

## Structure
- `index.html`: the homepage (semantic sections, SEO metadata, Person JSON-LD)
- `css/style.css`: tokens (colours, spacing) first, then base, header, hero, sections, projects, lists, responsive rules
- `js/main.js`: theme toggle, mobile menu and More dropdown, scroll reveal, nav highlighting, portrait fallback
- `assets/img/`: put `portrait.jpg` here (optional; initials show without it)
- `assets/`: put `Abhyudaya-Raghuvanshi-Resume.pdf` here
- `sitemap.xml`: list of pages for search engines
- `projects.html`: the full projects page (same styles and script as the homepage)

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` then visit http://localhost:8000

## Resume
`assets/Abhyudaya-Raghuvanshi-Resume.pdf` is the resume. The preview image on the homepage is `assets/img/resume-page-1.jpg`; if you change the PDF, regenerate it with `pdftoppm -r 120 -f 1 -l 1 -jpeg assets/Abhyudaya-Raghuvanshi-Resume.pdf thumb` and resize.

## Publishing
Repo name: `abhyudaya918-create.github.io` (public). Live address: `https://abhyudaya918-create.github.io/`. Upload the contents of this folder (not the folder itself), then turn on Settings > Pages > Deploy from a branch > main > / (root).
After it is live, add the site in Google Search Console and submit `sitemap.xml`.

## Still needed
Portrait photo (`assets/img/portrait.jpg`), a real Scam Shield screenshot (then delete its `ph-tag` span in both pages), the Children Toy Foundation live prototype link, a deployed Iris dashboard link, FindIt and Scam Shield repo or demo links.
