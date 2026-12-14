# Contributing

## Add an icon

1. Clone the repo and install dependencies:

```sh
git clone https://github.com/arcade-21/icons.git
cd icons
npm install
git checkout -b icon/my-icon
```

2. Add the SVG to `icons/`:

```
icons/My Icon.svg
```

- Use `viewBox="0 0 16 16"` exactly.
- Keep it monochrome and draw it on the 16×16 grid.
- Use `currentColor` for `fill` and `stroke`.
- Keep the SVG flat: no nested groups, definitions, masks, or embedded images.

```svg
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="..." fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" />
</svg>
```

3. Generate the components:

```sh
npm run generate
```

There is no registry file. The generator discovers every SVG in `icons/` and updates `src/icons.generated.tsx`. It also refreshes the icon count in the `package.json` description and `README.md`. Commit those files with the SVG.

If the generated name is wrong, add an override to `NAME_OVERRIDES` in `tools/generate.ts` and run the generator again. Do not edit `src/icons.generated.tsx` by hand.

4. Preview and verify:

```sh
npm run dev        # gallery at http://localhost:4173
npm run typecheck
npm test
```

5. Commit and open a PR against `main`:

```sh
git add "icons/My Icon.svg" src/icons.generated.tsx
git commit -m "feat: add my-icon"
git push origin icon/my-icon
```

Include a 16px and 32px preview in the PR. Do not commit `site/` or `dist/`; both are generated.
