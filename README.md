# Subhajit Sarkar | Portfolio

Static site (HTML5, CSS3, vanilla JS), an upgrade of the Code-Zero template, restyled with a Linear-inspired minimal design (css/modern.css). No build step, no dependencies. Only external request: Google Fonts (system-font fallbacks are built in).

## Structure
```
index.html  project.html
css/   tokens (colours/sizes) · base · layout · components · animations · responsive
js/    utils · theme · navigation · animations · projects · main
data/  projects.js · skills.js · certificates.js   <- edit content here
Profile image currently loads from the public GitHub avatar URL
assets/images/projects/<id>/                       <- screenshots
assets/certificates/                               <- certificate images
```
Data files are plain `.js` (not `.json`) so the site also opens by double-clicking `index.html`.

## Update content
- **Photo:** the current profile image uses the public avatar attached to the supplied GitHub account. To use a locally hosted portrait instead, save it as `assets/images/profile/profile.jpg` and update the two `data-photo` image paths in `index.html`.
- **Bio / tagline:** edit the `EDIT` comments in `index.html`.
- **Project visuals:** Algorithmistic uses its supplied project logo; JARVIS and DNA Mutation Detector use editable SVG concept artwork (not product screenshots). The project detail pages display this artwork until real UI screenshots are supplied. For real screenshots, drop files into `assets/images/projects/<id>/`, then add `{ src, alt }` to that project's `screenshots` array in `data/projects.js`.
- **Certificates:** fill `issuer`, `date`, `credentialId`, `url`, `image` in `data/certificates.js`. `null` fields are hidden.
- **Skill levels:** edit `data/skills.js` (levels are a draft; adjust to your own assessment).
- **Colours:** change tokens in `css/tokens.css`.

## Before going live
Replace `YOUR-SITE-URL` in `sitemap.xml` and `robots.txt`. Optionally add `og:url`, `og:image` and a canonical link to the `<head>` once the URL is known.

## Deploy
**GitHub Pages (recommended):** push to a repo, Settings → Pages → Deploy from branch → `main` / root. URL: `https://<user>.github.io/<repo>/`. Custom domain: Settings → Pages → Custom domain, then add the DNS records GitHub shows (CNAME for `www`, A records for apex).
**Netlify:** drag the folder onto app.netlify.com/drop, or connect the repo (no build command, publish directory `.`).
**Vercel:** import the repo; framework "Other", no build command.

Update the site: edit files, commit, push; the host redeploys automatically.
Share: put the URL in your LinkedIn Featured/Contact info, resume, email signature and GitHub profile README.
