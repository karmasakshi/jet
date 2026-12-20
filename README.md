# Jet

Angular starter kit for building beautiful, fast, secure PWAs.

<br />

<div align="center">
  <img
    alt="Jet logo"
    src="./public/assets/logo.svg"
    width="64"
  />
</div>

<br />

<div align="center">
  <a href="https://x.com/jetprojectdev">
    <img
      alt="Follow on X"
      src="https://img.shields.io/twitter/follow/jetprojectdev"
    />
  </a>
</div>

<div align="center">
  <a href="https://opensource.org/license/mit">
    <img
      alt="License"
      src="https://img.shields.io/github/license/karmasakshi/jet?color=green"
    /></a>
  <a href="https://developer.mozilla.org/en-US/observatory/analyze?host=jet-tau.vercel.app">
    <img
      alt="Mozilla HTTP Observatory grade"
      src="https://img.shields.io/mozilla-observatory/grade-score/jet-tau.vercel.app?color=green"
    /></a>
</div>

<div align="center">
  <a href="https://github.com/karmasakshi/jet/graphs/commit-activity">
    <img
      alt="Total commits"
      src="https://img.shields.io/github/commit-activity/t/karmasakshi/jet?color=green"
    /></a>
  <a href="https://github.com/karmasakshi/jet/graphs/contributors">
    <img
      alt="Contributors"
      src="https://img.shields.io/github/contributors/karmasakshi/jet?color=green"
    /></a>
  <a href="https://github.com/karmasakshi/jet/commits/main">
    <img
      alt="Last commit on main"
      src="https://img.shields.io/github/last-commit/karmasakshi/jet/main?color=green"
    /></a>
  <a href="https://github.com/karmasakshi/jet/releases">
    <img
      alt="Latest release"
      src="https://img.shields.io/github/v/release/karmasakshi/jet?color=green"
    /></a>
  <a href="https://github.com/karmasakshi/jet/pulls">
    <img
      alt="PRs welcome"
      src="https://img.shields.io/badge/prs-welcome-gold"
    /></a>
</div>

<div align="center">
  <a href="https://github.com/angular/angular/releases">
    <img
      alt="@angular/core version"
      src="https://img.shields.io/github/package-json/dependency-version/karmasakshi/jet/%40angular%2Fcore?color=blue"
    /></a>
  <a href="https://github.com/angular/components/releases">
    <img
      alt="@angular/material version"
      src="https://img.shields.io/github/package-json/dependency-version/karmasakshi/jet/%40angular%2Fmaterial?color=blue"
    /></a>
  <a href="https://github.com/supabase/supabase-js/releases">
    <img
      alt="@supabase/supabase-js version"
      src="https://img.shields.io/github/package-json/dependency-version/karmasakshi/jet/%40supabase%2Fsupabase-js?color=blue"
    /></a>
</div>

<div align="center">
  <img
    alt="Visitors"
    src="https://api.visitorbadge.io/api/visitors?path=https%3A%2F%2Fgithub.com%2Fkarmasakshi%2Fjet&countColor=white&style=plastic"
  />
</div>

<br />

## Highlights

- 🤖 **AI-ready**: Includes [AGENTS.md](https://agents.md/), [llms.txt](https://llmstxt.org/), and [MCP](https://modelcontextprotocol.io/specification/2026-07-28) boilerplate; supports WebMCP via [Angular WebMCP](https://angular.dev/ai/webmcp).
- 🅰️ **Modern Angular**: Uses the latest Angular APIs and largely follows the [Angular Style Guide](https://angular.dev/style-guide).
- 🔎 **SEO-optimized**: Includes [robots.txt](https://www.robotstxt.org/robotstxt.html) and [sitemap](https://www.sitemaps.org/protocol.html) boilerplate; generates [JSON-LD](https://json-ld.org/) and [Open Graph](https://ogp.me/) tags; supports SSG (default) and SSR via [Angular Hybrid Rendering](https://angular.dev/guide/performance).
- 📱 **PWA-ready**: Supports edge-to-edge layout, installability, offline use, and seamless updates via [Angular Service Workers](https://angular.dev/ecosystem/service-workers).
- ♿ **Accessible**: Uses battle-tested [Angular Material](https://material.angular.dev/) components.
- 🎨 **Themeable**: Supports light, dark, and automatic color schemes with [custom color palettes](https://material.angular.dev/guide/theming#custom-color-palettes).
- 🪶 **Minimal CSS**: Uses [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
- 🌍 **Internationalized**: Supports LTR and RTL languages with language-specific fonts via [Transloco](https://jsverse.gitbook.io/transloco).
- 🔐 **Authentication & authorization**: Includes authentication, profile management, and optional RBAC via [Supabase Auth](https://supabase.com/docs/guides/auth).
- 🐘 **Production-ready Supabase**: Includes migrations for local and production instances.
- 🛠️ **Built-in services**: Includes tree-shakeable [services](./src/app/services/) for alerts, analytics, PWA updates, web storage, and more.
- ⚡ **Performance-optimized**: Uses a lazy-loaded, tree-shakeable architecture scoring 90+ on [Google PageSpeed Insights](https://pagespeed.web.dev/).
- 🛡️ **Secure by default**: Includes CSP and security headers scoring 80+ on [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory).
- 🧹 **Code quality**: Enforces standards via strict ESLint, Prettier, and TypeScript configurations.
- 📦 **Automated releases**: Enforces conventional commits via [Commitlint](https://github.com/conventional-changelog/commitlint); automates versioning and changelogs via [Release Please](https://github.com/googleapis/release-please).
- ⚙️ **.env support**: Isolates environment-specific configuration via [@ngx-env/builder](https://github.com/chihab/dotenv-run/tree/main/packages/angular), following the [Twelve-Factor App](https://12factor.net/).
- 🔄 **Actively maintained**: Tracks Angular releases, web standards, and best practices, with regular updates since 2024.

<br />

<div align="center">
  <a href="https://www.star-history.com/?repos=karmasakshi%2Fjet&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=karmasakshi/jet&type=date&theme=dark&legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=karmasakshi/jet&type=date&legend=top-left" />
    <img alt="Star History chart" src="https://api.star-history.com/chart?repos=karmasakshi/jet&type=date&legend=top-left" />
  </picture>
  </a>
</div>

<br />

## Demo

<a href="https://jet-tau.vercel.app">
  <img
    alt="Open demo"
    src="https://img.shields.io/badge/click%20to-open-green?style=plastic"
  />
</a>

## Get started in a minute

<a href="https://github.com/karmasakshi/jet/generate">
  <img
    alt="Use this template"
    src="https://img.shields.io/badge/click%20to-use-green?style=plastic"
  />
</a>

1. Click the button above, create your repository, then clone it
2. Create a copy of [.env.template](./.env.template) and name it `.env`; optionally create `.env.production`
3. Delete [FUNDING.yml](./.github/FUNDING.yml)
4. Delete [CHANGELOG.md](./CHANGELOG.md) (a fresh one will be created on the first release)
5. Delete [LICENSE](./LICENSE) and the `license` property in [package.json](./package.json) and [package-lock.json](./package-lock.json)
6. Reset the `version` property in both [package.json](./package.json) and [package-lock.json](./package-lock.json) to `0.0.0`
7. Run `npm install`; this will also enable [Husky](https://typicode.github.io/husky/)
8. Commit

## Make it yours

- Update `NG_APP_APP_ID` in `.env` to your app's ID (e.g. `myapp`)
- Find and replace `jet-tau.vercel.app` with your app's URL; also update `NG_APP_APP_URL` in `.env.production`
- Delete [_theme-colors.scss](./_theme-colors.scss) and generate yours by running `ng generate @angular/material:theme-color`
- Update icons and other assets in [public](./public/)

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.
