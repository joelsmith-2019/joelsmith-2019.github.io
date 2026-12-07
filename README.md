# Joel Smith’s portfolio

An Angular portfolio published at [joelsmith.io](https://joelsmith.io/). The single-page layout uses native section links and ships as static files.

## Development

Use Node.js 24.15 or a newer 24.x release. Run `npm ci` and `npm start` to open the development server at `http://localhost:4200`. Run `npm test` for the portfolio tests.

## GitHub Pages

`npm run build` creates the deployable site in `dist/portfolio`. Relative asset URLs work at the custom domain and under a repository subpath. The custom domain is recorded in `public/CNAME`.

The workflow tests and builds pull requests. Pushes to `main` also publish the build to the root of the existing `gh-pages` branch using the repository’s `ACTIONS_DEPLOY_ACCESS_TOKEN` secret. Pages should use that branch as its publishing source. To build and publish manually with your Git credentials, run `npm run deploy`.
