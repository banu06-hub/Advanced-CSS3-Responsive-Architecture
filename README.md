<<<<<<< HEAD
<<<<<<< HEAD
# Advanced CSS3 & Responsive Architecture

A pixel-perfect, fully responsive portfolio website built with advanced CSS3 and modern layout architectures. This project transforms a semantic HTML5 portfolio into a visually stunning experience that adapts flawlessly across all device screen sizes (mobile, tablet, desktop).

## 🚀 Key Features

### CSS Grid — Complex Two-Dimensional Layouts
- Full-page layouts using `display: grid` for hero sections, project galleries, and page structures
- Responsive grid track sizing with `minmax()` and `auto-fit` / `auto-fill`
- Grid template areas for semantic, readable layout definitions

### Flexbox — Localized Component Alignment
- Alignment and distribution within components (navbars, cards, action bars, form rows)
- Flawless centering and equal-spacing patterns inside grid cells

### Mobile-First Responsive Media Queries
- Base styles target mobile (smallest screens) first
- Progressive enhancement breakpoints: `min-width: 560px` (small tablet), `768px` (tablet), `1024px` (desktop)
- Fluid typography and spacing scales that scale with the viewport

### Dynamic Light/Dark Theme with CSS Variables
- All colors, spacing, and shadows defined as CSS custom properties in `:root`
- Dark theme via `[data-theme="dark"]` attribute overrides
- JavaScript theme toggle with `localStorage` persistence
- Automatic `prefers-color-scheme` fallback for system-level preference
- `prefers-reduced-motion` and `prefers-contrast: more` support

## 📄 Pages

| Page | Description |
|------|-------------|
| `index.html` | Home page |
| `about.html` | About & experience |
| `portfolio.html` | Projects gallery (CSS Grid showcase) |
| `contact.html` | Contact form |

## 🛠️ Technologies

- Semantic HTML5
- Advanced CSS3 (Grid, Flexbox, Custom Properties, Media Queries)
- Vanilla JavaScript (vanilla JS theme toggle, mobile menu, form handling)
- No frameworks, no build step — open `index.html` in any browser

## 🖥️ Demonstration

Open any HTML page in a browser and:
1. Resize the window to see mobile → tablet → desktop breakpoints in action
2. Click the sun/moon toggle (top-right) to switch light/dark themes
3. Use the hamburger menu on small screens

## 📁 File Structure

```
├── index.html          # Home page
├── about.html          # About page
├── portfolio.html      # Portfolio/projects page
├── contact.html        # Contact form page
├── styles.css          # Complete stylesheet (Grid, Flexbox, variables, media queries)
├── script.js           # Theme toggle, mobile menu, animations
└── README.md
```

## ♿ Accessibility & Best Practices

- Semantic landmarks, ARIA labels, keyboard navigation
- WCAG 2.1 AA color contrast in both light and dark themes
- `prefers-reduced-motion` for accessibility
- Print stylesheet
- SEO meta tags, sitemap.xml, robots.txt

## 📝 License

Free to use and modify for personal or commercial projects.
