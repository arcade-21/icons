<div align="center">

<img src="https://raw.githubusercontent.com/arcade-21/icons/main/public/logo.svg" width="600" alt="Arcade 21 Icons" />

<p><strong>162 hand-drawn 16×16 pixel icons for React. For now.</strong><br />
Monochrome, themeable, tree-shakeable and typed.
The icon companion to <a href="https://github.com/arcade-21/ui">Arcade 21 UI</a>.</p>

<p>
  <a href="https://www.npmjs.com/package/@arcade-21/icons"><img src="https://img.shields.io/npm/v/@arcade-21/icons?style=flat-square&labelColor=0b1415&color=f3b958" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@arcade-21/icons"><img src="https://img.shields.io/npm/dm/@arcade-21/icons?style=flat-square&labelColor=0b1415&color=4bc292" alt="npm downloads" /></a>
  <a href="https://github.com/arcade-21/icons/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/arcade-21/icons/pages.yml?style=flat-square&labelColor=0b1415&color=009dff" alt="Pages status" /></a>
  <a href="https://github.com/arcade-21/icons/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@arcade-21/icons?style=flat-square&labelColor=0b1415&color=8867a5" alt="MIT license" /></a>
</p>

<p>
  <a href="https://arcade-21.github.io/icons/"><img src="https://img.shields.io/badge/OPEN_THE_GALLERY-f3b958?style=for-the-badge&labelColor=0b1415" alt="Open the gallery" /></a>
</p>

</div>

## Features

- **162 icons** — hand-drawn on a 16×16 grid.
- **Themeable** — every glyph uses `currentColor`.
- **Tree-shakeable** — import only the icons you render.
- **Typed** — written in TypeScript; declarations are included.
- **Accessible** — `aria-hidden` by default; pass `title` for a label.

## Install

```sh
npm install @arcade-21/icons
```

React 18 or newer is required as a peer dependency.

## Usage

```tsx
import { AlertTriangle } from "@arcade-21/icons";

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

Browse every icon at **[arcade-21.github.io/icons](https://arcade-21.github.io/icons/)**.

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
  <a href="https://arcade-21.github.io/icons/">Gallery</a> ·
  <a href="https://www.npmjs.com/package/@arcade-21/icons">npm</a> ·
  <a href="https://github.com/arcade-21/icons">GitHub</a> ·
  <a href="https://www.figma.com/community/file/1714007280713305633/pixicons">Figma</a>
</p>

## License

MIT
