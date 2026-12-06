# hushencrypt.com

The source of [hushencrypt.com](https://hushencrypt.com), the website for [hush](https://github.com/hushencrypt/hushencrypt), which keeps your `.env` and other secret files in git, encrypted to each teammate's own post-quantum key.

The site is plain HTML and CSS with one small script for the copy buttons. It has no analytics, no cookies, no third-party requests and no build step. It's served as static files by Cloudflare Workers.

## What's here

- `site/` contains the pages and assets exactly as they're served.
  - `index.html`, `docs/`, `security/` and `privacy/` are the four pages.
  - `styles.css` is the only stylesheet, and `copy.js` drives the copy buttons.
  - `_headers` sets the security headers on every response, including a strict Content-Security-Policy that allows only the site's own files.
  - `.well-known/security.txt` says how to report a vulnerability.
- `wrangler.jsonc` and `package.json` hold the Cloudflare Workers configuration.

## Found a problem?

For a typo or a broken link on the site, open an issue or a pull request. For a security issue in hush itself, follow [SECURITY.md](https://github.com/hushencrypt/hushencrypt/blob/main/SECURITY.md) rather than opening a public issue.

## Licence

The code is licensed under the [Apache License 2.0](LICENSE). The HushEncrypt name, logo and icons are not covered by that licence and may not be used without permission.
