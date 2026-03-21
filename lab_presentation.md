# Front-End Lab Project: Spider-Man 2099 Themed Developer Portfolio

## Project Overview
This project is a single-page, fully responsive developer portfolio built with a strict **Spider-Man 2099 (Across the Spider-Verse)** aesthetic. It features a cyberpunk, futuristic UI emphasizing deep space blacks, electric blues, neon reds, and holographic design elements.

## Key Technical Features
1. **Single-File Architecture**: The entire application (HTML structure, CSS styling, and JavaScript logic) is contained within a single `index.html` file.
2. **Advanced CSS Animations**: 
   - Custom `stroke-dashoffset` SVG animations for the loader.
   - Keyframe-based chromatic aberration (glitch) effects on typography.
   - Parallax perspective grid rendering using CSS `transform` and `linear-gradient`.
   - Radar ping animations and custom floating objects.
3. **No External Frameworks (Pure Vanilla)**: 
   - To strictly adhere to the initial Standard Operating Procedure (SOP) constraints ("No Bootstrap or Tailwind — write real CSS"), **Bootstrap was intentionally NOT used** in this project. 
   - Instead, the layout relies entirely on modern Vanilla CSS features such as CSS Grid, Flexbox, CSS Variables (Custom Properties), and `@media` queries for responsive control.
4. **Interactive JavaScript Elements**: 
   - IntersectionObserver API for scroll-triggered slide-in animations and typewriter effects in the terminal.
   - Custom trailing cursor logic using real-time mouse tracking.
   - Hidden Easter Eggs such as a functional "Konami Code" trigger, a rotating status widget, and a "Spider-Sense Terminal" overlay with mock command-line interactions.

## Highlighting Tech Stack Justification
While it is common in front-end labs to use Bootstrap for rapid layout grids (using classes like `container`, `row`, `col-md-6`), this project demonstrates mastery of the underlying foundation. By using Vanilla CSS Grid and Flexbox, we achieve a lighter, more bespoke layout without fighting highly-opinionated framework defaults. This is essential for achieving the extremely specific, non-standard UI demanded by the "Across the Spider-Verse" aesthetic.
