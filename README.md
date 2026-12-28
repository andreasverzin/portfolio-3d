# portfolio-3d

Source code of my personal portfolio site, live at **https://andreasverzin.github.io/**.

It's a single-page React site with interactive 3D scenes: a desktop PC in the hero, 3D skill icons, a spinning Earth beside the contact form and a starfield in the background. The sections cover my summary, skills, work experience, projects, and education and courses, and there's a contact form.

The built site is published from a separate repo, [andreasverzin.github.io](https://github.com/andreasverzin/andreasverzin.github.io). See [Deploying](#deploying).

## Tech stack

- React 18 and Vite 4
- Three.js, with React Three Fiber and Drei
- Framer Motion for animations
- Tailwind CSS and styled-components
- EmailJS for the contact form

## Running locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint; must pass with no warnings
```

## Where to edit content

| What | Where |
|---|---|
| Menu items, skills, work experience, projects, education and courses | `src/constants/index.js` |
| Hero headline and tagline | `src/components/Hero.jsx` |
| Summary text, CV button and social icons | `src/components/About.jsx` |
| Footer and its social links | `src/components/Footer/Footer.jsx` |
| Downloadable CV | `src/assets/Andrey_Verzin_CV.pdf` |
| Company logos, skill icons | `src/assets/company/`, `src/assets/tech/` |
| Page title and link-preview tags | `index.html` |

All the skill icons are drawn in one canvas (`src/components/canvas/Balls.jsx`), so you can add more. Don't give each 3D item its own canvas: Android browsers allow only 8 WebGL canvases per page and blank out the oldest ones. The page uses 4.

In the projects list, the one marked `featured: true` is the large card on top. With more than 6 projects, a "Show more" button appears.

## Deploying

GitHub Pages serves the site from the `master` branch of [andreasverzin.github.io](https://github.com/andreasverzin/andreasverzin.github.io), which holds only the built files. With both repos cloned side by side:

```bash
npm run build
cd ../andreasverzin.github.io
git checkout master
git rm -rq -- . ':!README.md'    # remove the old build, keep the README
cp -r ../portfolio-3d/dist/. .
git add -A
git commit -m "Deploy: <what changed>"
git push origin master
```

The live site updates within a minute or two.

## Credits

3D models from Sketchfab, licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/) and compressed for the web (smaller WebP textures, meshopt geometry):

- [Gaming Desktop PC](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by [Yolala1232](https://sketchfab.com/Yolala1232)
- [Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by [cmzw](https://sketchfab.com/cmzw)
