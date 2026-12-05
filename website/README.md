# Qelno Website

Static website for [Qelno](https://github.com/BDigitalLabs/Qelno), built with [Astro](https://astro.build/).

## Development

```bash
npm install
npm run dev
```

The dev server runs at <http://localhost:4321>.

## Build

```bash
npm run build
```

The static output is written to `dist/`.

## Deployment

The site is published at <https://bdigitallabs.github.io/Qelno/>.

Pushing to `main` runs `.github/workflows/deploy-website.yml` and deploys to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**.

## Content

Learn pages live in `src/content/learn/` as Markdown files with `title` and `order` frontmatter.

## License

- Code: [Apache 2.0](../LICENSE.txt)
- Docs: [CC BY 4.0](../LICENSE-DOCS.txt)
- Qelno name and logo: all rights reserved ([TRADEMARK.txt](../TRADEMARK.txt))
