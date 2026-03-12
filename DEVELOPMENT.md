# Development Guide

This project consists of three parts:

| Directory | Description | Build Output |
|-----------|-------------|-------------|
| `src/` | Library source (TypeScript + CSS) | `dist/` |
| `reference-src/` | API reference docs (Metronic v8.2.9 + extension) | `docs/reference/` |
| `demo-src/` | Demo application (login, dashboard, user management) | `docs/demo/` |

## Scripts

```bash
npm run build          # Build library (dist/)
npm run watch          # Build library in watch mode
npm run build:reference  # Build reference docs
npm run build:demo       # Build demo site
npm run build:docs       # Build reference + demo
npm run build:all        # Build library + reference + demo
npm run serve            # Serve docs/ locally (http://localhost:8080)
npm run test             # Run tests
```

## Local Preview

```bash
npm run serve
# http://localhost:8080/           Landing page
# http://localhost:8080/reference/  API reference
# http://localhost:8080/demo/       Demo application
```

---

## reference-src (API Reference)

Metronic official documentation (HTML edition) + metronic-extension API reference, managed with Vite + vite-plugin-handlebars.

### Directory Structure

```
reference-src/
├── pages/                     All HTML pages
│   ├── index.html               Top page
│   ├── changelog.html           Changelog
│   ├── base/                    Bootstrap base components
│   ├── charts/                  Chart libraries
│   ├── editors/                 Editors (CKEditor, Quill, TinyMCE)
│   ├── forms/                   Form-related
│   ├── general/                 General components (DataTables, FullCalendar, etc.)
│   ├── getting-started/         Setup, build, customization
│   ├── icons/                   Icon libraries
│   └── extension/               metronic-extension API reference
│       ├── components/            Component docs (14 pages)
│       ├── initializers/          Initializer docs (6 pages)
│       ├── validators/            Validator docs (12 pages)
│       └── utilities/             Utility docs (16 pages)
├── partials/                  HBS partials (shared across all pages)
│   ├── head.hbs                 <head> section
│   ├── body-open.hbs            <body> open + theme setup
│   ├── sidebar.hbs              Left sidebar navigation
│   ├── header-top.hbs           Header before breadcrumb
│   ├── header-bottom.hbs        Header after breadcrumb
│   └── scripts.hbs              JS imports + sidebar active handling
├── public/assets/             Static assets (CSS, JS, fonts, images)
├── vite.config.js             Vite configuration
└── package.json               Dependencies
```

### Dev Server

```bash
cd reference-src && npm install && npm run dev
# http://localhost:5173/
```

### Page Template

```html
{{> head title="Page Title" }}
{{> body-open }}
{{> sidebar }}
{{> header-top }}
<ul class="breadcrumb ...">...</ul>
{{> header-bottom }}

<!-- Page-specific content -->

{{> scripts }}
</body>
</html>
```

### Path Handling

All paths in source use relative URLs (e.g., `assets/css/style.bundle.css`). The `rewriteRelativePaths()` Vite plugin adjusts paths at build time based on each page's directory depth.

### Vendor JS

`scripts.hbs` loads only mandatory JS (plugins.bundle, scripts.bundle, prismjs, metronic-extension). Per-page vendor JS (e.g., `datatables.bundle.js`) is added inline where needed to avoid AMD `define` pollution.

### Adding a New Page

1. Create an HTML file under `pages/`
2. Use partials and relative paths
3. Add a navigation link in `partials/sidebar.hbs`

### Notes

- `protectCodeBlocks()` in `vite.config.js` prevents parse5 errors in `<pre>` / `<code>` blocks.
- `rewriteRelativePaths()` rewrites paths at build time (e.g., `assets/` -> `../../assets/` for pages two levels deep).

---

## demo-src (Demo Application)

Sample application showcasing metronic-extension components, managed with Vite + vite-plugin-handlebars.

### Directory Structure

```
demo-src/
├── pages/                     HTML pages
│   ├── index.html               Redirect to login
│   ├── login.html               Sign-in page (auth layout)
│   ├── dashboard.html           Dashboard with BarChart + LineChart
│   ├── users.html               User list with DataTable
│   └── user-edit.html           User edit form with ImageInput
├── partials/                  HBS partials
│   ├── head.hbs                 <head> section
│   ├── body-open.hbs            <body> open + theme setup
│   ├── sidebar.hbs              Left sidebar navigation
│   ├── header.hbs               Top header with theme switcher
│   └── scripts.hbs              JS imports + sidebar active handling
├── public/
│   ├── assets/                  CSS, JS, fonts, images (independent from reference)
│   └── json/                    Mock JSON data for charts and DataTable
├── vite.config.js             Vite configuration
└── package.json               Dependencies
```

### Dev Server

```bash
cd demo-src && npm install && npm run dev
# http://localhost:5173/
```

### Assets

Demo assets are independent from reference — they are not shared. Each has its own copy of Metronic bundles and metronic-extension.

---

## docs/ (Build Output)

```
docs/
├── index.html                 Landing page (links to reference + demo)
├── .nojekyll                  Disable Jekyll on GitHub Pages
├── reference/                 Built reference docs
└── demo/                      Built demo site
```

Deployed to GitHub Pages at `https://shumatsumonobu.github.io/metronic-extension/`.
