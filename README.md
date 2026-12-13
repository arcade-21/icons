<div align="center">

<img src="https://raw.githubusercontent.com/nicked-nicky/pix/main/public/favicon.svg" width="72" height="72" alt="Pix logo" />

<h1>Pix Icons</h1>

<p><strong>158 hand-drawn 16×16 pixel icons for React. For now.</strong><br />
Monochrome, themeable, tree-shakeable and typed.
The icon companion to <a href="https://github.com/nicked-nicky/pix">Pix</a>.</p>

<p>
  <a href="https://www.npmjs.com/package/@nicked-nicky/pix-icons-react"><img src="https://img.shields.io/npm/v/@nicked-nicky/pix-icons-react?style=flat-square&labelColor=0b1415&color=f3b958" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@nicked-nicky/pix-icons-react"><img src="https://img.shields.io/npm/dm/@nicked-nicky/pix-icons-react?style=flat-square&labelColor=0b1415&color=4bc292" alt="npm downloads" /></a>
  <a href="https://github.com/nicked-nicky/pix-icons/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/nicked-nicky/pix-icons/pages.yml?style=flat-square&labelColor=0b1415&color=009dff" alt="Pages status" /></a>
  <a href="https://github.com/nicked-nicky/pix-icons/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@nicked-nicky/pix-icons-react?style=flat-square&labelColor=0b1415&color=8867a5" alt="MIT license" /></a>
</p>

<p>
  <a href="https://nicked-nicky.github.io/pix-icons/"><img src="https://img.shields.io/badge/OPEN_THE_GALLERY-f3b958?style=for-the-badge&labelColor=0b1415" alt="Open the gallery" /></a>
</p>

</div>

## Features

- **158 icons** — hand-drawn on a 16×16 grid.
- **Themeable** — every glyph uses `currentColor`.
- **Tree-shakeable** — import only the icons you render.
- **Typed** — written in TypeScript; declarations are included.
- **Accessible** — `aria-hidden` by default; pass `title` for a label.

## Install

```sh
npm install @nicked-nicky/pix-icons-react
```

React 18 or newer is required as a peer dependency.

## Usage

```tsx
import { AlertTriangle } from "@nicked-nicky/pix-icons-react";

export function Warning() {
  return (
    <button type="button">
      <AlertTriangle size={16} aria-hidden />
      Warning
    </button>
  );
}
```

```tsx
// Accessible icon
<AlertTriangle size={24} color="tomato" title="Warning" />
```

Components accept all SVG props and forward `ref` to the `<svg>`. `size` defaults to `16`; multiples of 16 stay crispest.

## Gallery

Browse every icon at **[nicked-nicky.github.io/pix-icons](https://nicked-nicky.github.io/pix-icons/)**.

## Development

```sh
npm install
npm run dev
npm run build
npm run typecheck
npm test
```

Adding an icon? See [CONTRIBUTE.md](./CONTRIBUTE.md).

---

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#development">Development</a> ·
  <a href="https://nicked-nicky.github.io/pix-icons/">Gallery</a> ·
  <a href="https://www.npmjs.com/package/@nicked-nicky/pix-icons-react">npm</a> ·
  <a href="https://github.com/nicked-nicky/pix-icons">GitHub</a> ·
  <a href="https://www.figma.com/community/file/1714007280713305633/pixicons">Figma</a>
</p>

## License

MIT
