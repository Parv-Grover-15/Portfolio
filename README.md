# Parv Grover — Portfolio

A personal portfolio website showcasing my work in web development, UI/UX design, and graphic design.

## Features

- **Interactive 3D Folder Hero:** Mouse-responsive CSS 3D folder with floating tech tiles and role tags.
- **3D Developer Avatar:** Built with **Three.js** in `Avatar.js` — a hooded developer character with headphones typing on a laptop whose head tracks the user's cursor, surrounded by floating animated cubes.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens, with `prefers-reduced-motion` support.
- **Sections:** Hero, Skills, About Me, Selected Work, Services, Why Choose Me, and Hire Me contact form.

## Tech Stack

- **HTML5** (`index.html`)
- **CSS3** (`style.css`) — custom properties, grid/flexbox layouts, 3D CSS transforms, and scroll reveal transitions
- **JavaScript** (`script.js`, `Avatar.js`)
- **Three.js (`r128`)** — WebGL 3D scene rendering for the interactive avatar

## Project Structure

```text
.
├── index.html          # Main page structure and content
├── style.css           # Styling, responsive rules, and animations
├── script.js           # Scroll reveal, sticky nav, card hover, marquee, and form handler
├── Avatar.js           # Three.js 3D developer avatar scene
└── images/
    ├── work-1.png      # Sale poster project preview
    ├── work-2.png      # YouTube thumbnail project preview
    └── work-3.png      # Portfolio website preview
```

## Running Locally

Since this is a static site, you can preview it with any local static server (for example, VS Code's **Live Server** extension or `npx serve .`), or open `index.html` directly in a browser.

## Deployment

Hosted as a static site on **Cloudflare Pages** (connected to GitHub `main` branch with no build command and output directory set to `/`).

## Author

**Parv Grover**  
- Email: parvgrover15@gmail.com  
- GitHub: [github.com/Parv-Grover-15](https://github.com/Parv-Grover-15)  
- LinkedIn: [linkedin.com/in/parv-grover-372b9342b](https://linkedin.com/in/parv-grover-372b9342b)
