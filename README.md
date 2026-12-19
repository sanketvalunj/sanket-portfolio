# Sanket Valunj — Portfolio v2

Plain HTML/CSS/JS with GSAP, ScrollTrigger and Lenis bundled in `js/vendor/`, so no install is needed.

## Run
Open `index.html` in a browser, or use VS Code **Live Server** (recommended).

## Structure
```
index.html          all text content and sections
css/style.css       colours at the top (:root), then one block per section
js/main.js          animations; ROLES, STACK_JSON and STACK data at the top
js/journey-data.js  chronological milestones, story details and optional event photos
js/vendor/          gsap, ScrollTrigger, lenis (don't edit)
assets/             hero.jpg, profile.jpg, resume PDF, and Journey photos
assets/journey/       authentic event photos used by Journey stories
```

## How it behaves
- **Desktop (≥ 900px):** wheel input and horizontal trackpad gestures move the flat section track smoothly; the fixed navigation and progress bar stay in sync.
- **Mobile:** sections stack vertically, and Journey milestones and Projects remain swipeable.
- **Journey:** milestone copy, optional story details, image paths and links live in `js/journey-data.js`. Keep photo paths relative to the repository; galleries stay hidden when no photos are supplied.
- Loader → letter-by-letter name reveal → rotating role → terminal typing `cat stack.json`.

## Quick edits
- Rotating roles: `ROLES` in `js/main.js`
- Terminal JSON: `STACK_JSON` in `js/main.js`
- Stack tiles and their descriptions: `STACK` in `js/main.js`
- Accent colours: `--lime` and `--blue` in `css/style.css`
- Horizontal scroll behavior: the desktop ScrollTrigger and wheel handler in `js/main.js`
- Hero photo: replace `assets/hero.jpg` (wide 16:9 image with you on the right works best)

## Deploy
This site is ready for GitHub Pages and does not require a build step.

1. Create a GitHub repository and push this folder to its `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Push to `main`; the included workflow will publish the site automatically.

The deployed URL is shown in the workflow run and in **Settings → Pages**. All local links, images, scripts, styles, and the resume use relative paths, so the site also works from a repository subpath such as `https://username.github.io/sanket-portfolio-v2/`.

Do not enter `sanketvalunj-portfolio` or another repository name in the **Custom domain** field. GitHub custom domains must be a domain or subdomain you control, such as `portfolio.example.com`. Leave the field blank when deploying only to `github.io`.
