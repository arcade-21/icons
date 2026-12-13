# Pix Icons

**Version 0.1.0** — 158 hand-drawn 16×16 pixel icons, shipped as **React** components. Icons are monochrome and use `currentColor`.

## Links

- [Gallery](https://nicked-nicky.github.io/pix-icons/)
- [Figma icon pack](https://www.figma.com/community/file/1714007280713305633/pixicons)
- [Pix kit on GitHub](https://github.com/nicked-nicky/pix)
- [Pix kit on npm](https://www.npmjs.com/package/@nicked-nicky/pix)
- [This repository](https://github.com/nicked-nicky/pix-icons)
- npm: [`@nicked-nicky/pix-icons-react`](https://www.npmjs.com/package/@nicked-nicky/pix-icons-react)

## Structure

```
icons/                          original SVGs (source of truth)
src/
  Icon.tsx                      shared renderer, types, component factory
  icons.generated.tsx           icon data + components in one generated file
  index.ts                      public exports
tools/
  generate.ts                   writes the React components + the site
  serve.ts                      local gallery server
  gallery.html                  the editable gallery page
tests/                          runtime and generated-output checks
site/                           generated static site: SVGs, sprite, manifest, gallery
dist/                           generated package build (ESM, CJS, types)
.github/workflows/              Pages deploy + npm publish
```

## Install

```sh
npm install @nicked-nicky/pix-icons-react
```

## Usage

```tsx
import { AlertTriangle } from '@nicked-nicky/pix-icons-react'

<button type="button">
  <AlertTriangle size={16} aria-hidden />
  Warning
</button>

// Accessible icon
<AlertTriangle size={24} color="tomato" title="Warning" />
```

Components accept all SVG props (`className`, `style`, `onClick`, …) and forward `ref` to the `<svg>`. `IconProps`, `IconComponent`, and `IconNode` are exported for typing your own wrappers.

## Accessibility

- `aria-hidden` by default, because icons are usually decorative.
- Pass `title="…"` for an accessible name (`role="img"` + `<title>`).
- `size` defaults to `16`. Multiples of 16 stay crispest: `16`, `32`, `48`.

## Gallery and local server

```sh
npm run dev      # generate + serve
# or
npm run generate
npm run serve
```

`http://localhost:4173` shows a plain searchable gallery with a size slider and click-to-copy React snippets. The page follows the OS light/dark preference.

`tools/gallery.html` is the editable gallery source. `site/` is generated from it and from `icons/`, so it is gitignored — the Pages workflow rebuilds it before deploying.

| Endpoint | Description |
| --- | --- |
| `GET /` | Gallery |
| `GET /icons/<name>.svg` | One standalone SVG |
| `GET /icons.json` | Manifest: name, export, title, relative URL, source file |
| `GET /sprite.svg` | `<symbol>` sprite, ids are `pix-<name>` |

Everything in `site/` is static and uses relative paths, so it works at a domain root or under a GitHub Pages subpath.

## Icon names

Names are normalized from the originals and fixed by hand where needed (overrides in `tools/generate.ts`).

| Original file | Name | Export |
| --- | --- | --- |
| `Alert Triangle.svg` | `alert-triangle` | `AlertTriangle` |
| `Baterry Level 0.svg` | `battery-level-0` | `BatteryLevel0` |
| `Chevron2 Left.svg` | `chevron-2-left` | `Chevron2Left` |
| `Clock 1 O’Clock.svg` | `clock-1-oclock` | `Clock1Oclock` |
| `Mic ON.svg` | `mic-on` | `MicOn` |
| `Wi-Fi Full.svg` | `wi-fi-full` | `WiFiFull` |

The full list is in `site/icons.json`.

## Development

```sh
npm install
npm run generate     # regenerate components and site/
npm run build        # generate + build the package into dist/
npm run typecheck    # tsc
npm test             # build + validate everything
npm run clean        # remove generated files (keeps icons/)
```

To add an icon, drop it in `icons/` with `viewBox="0 0 16 16"` and run `npm run build`. The generator validates the viewBox, rejects duplicate names, and converts hardcoded hex fills to `currentColor`.

## Publishing

The repo publishes the React package plus the GitHub Pages gallery. CI uses **npm trusted publishing (OIDC)** — there is no `NPM_TOKEN` secret.

`.github/workflows/publish.yml` runs on `v*` tags or manual dispatch, installs with `npm ci`, runs typecheck and tests, then publishes `@nicked-nicky/pix-icons-react` with provenance.

### Prerequisites

- GitHub-hosted runner (trusted publishing does not support self-hosted runners)
- npm CLI 11.15.0+ (the workflow upgrades to `^11.15.0`)
- `id-token: write` in the workflow (already set)
- A trusted publisher on the package pointing at `nicked-nicky/pix-icons` and `publish.yml`
- The package's `repository.url` must match the GitHub repo (already set)

### One-time bootstrap: create the package, then trust it

Trusted publishing is configured on packages that already exist, so the first `0.1.0` publish has to happen locally:

```sh
npm login
npm run build
npm publish --access public --dry-run   # verify the tarball
npm publish --access public
```

Then configure the trusted publisher:

```sh
npm trust github @nicked-nicky/pix-icons-react \
  --repo nicked-nicky/pix-icons \
  --file publish.yml \
  --allow-publish
```

It requires npm 11.15+ and 2FA, and runs against the published package.

Or configure it at **npmjs.com → package → Settings → Trusted publishing**:

| Field | Value |
| --- | --- |
| Organization or user | `nicked-nicky` |
| Repository | `pix-icons` |
| Workflow filename | `publish.yml` |
| Environment name | leave empty |
| Allowed actions | enable **npm publish** |

The first successful OIDC publish must happen within **48 hours**, or the configuration expires and must be recreated. After it works, lock the package down under **Settings → Publishing access → Require two-factor authentication and disallow tokens**. Trusted publishers keep working after tokens are disabled.

### Enabling Pages

Open **Settings → Pages** and set **Source** to **GitHub Actions**. Every push to `main` then runs `.github/workflows/pages.yml`, builds `site/`, and deploys `https://nicked-nicky.github.io/pix-icons/`.

### Release a new version

```sh
npm version 0.1.1
git push origin main --follow-tags
```

`npm version` bumps `package.json` and the lockfile, then creates the release commit and `v0.1.1` tag. Pushing the tag runs the Release workflow.

- Tags (`v0.1.1`) publish under `latest` after typecheck and tests pass.
- Manual **Actions → Release → Run workflow** publishes the version currently in `package.json`; bump it first.

Publishing an existing version fails, so bump before rerunning.

## License

MIT
