import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = fileURLToPath(new URL('..', import.meta.url))
const manifest = JSON.parse(readFileSync(join(root, 'site/icons.json'), 'utf8')) as {
  count: number
  viewBox: string
  icons: Array<{ name: string; export: string; title: string; source: string; url: string }>
}
const originals = readdirSync(join(root, 'icons')).filter((file) => file.endsWith('.svg'))
const read = (path: string) => readFileSync(join(root, path), 'utf8')

describe('generated icon set', () => {
  it('covers every original with a unique name and export', () => {
    expect(manifest.count).toBe(originals.length)
    expect([...manifest.icons.map((icon) => icon.source)].sort()).toEqual([...originals].sort())
    expect(new Set(manifest.icons.map((icon) => icon.name)).size).toBe(manifest.icons.length)
    expect(new Set(manifest.icons.map((icon) => icon.export)).size).toBe(manifest.icons.length)
    for (const icon of manifest.icons) {
      expect(icon.name).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(icon.export).toMatch(/^[A-Z][A-Za-z0-9]*$/)
    }
  })

  it('emits a React component for every icon', () => {
    const react = read('src/icons.generated.tsx')
    for (const icon of manifest.icons) {
      expect(react).toContain(`const ${icon.export}Icon: IconNode`)
      expect(react).toContain(`export const ${icon.export} = /*#__PURE__*/ createIconComponent(`)
      expect(read(`site/icons/${icon.name}.svg`)).toContain('<svg')
    }
  })

  it('normalizes colors, viewBox, and file layout', () => {
    expect(manifest.viewBox).toBe('0 0 16 16')
    for (const icon of manifest.icons) {
      const svg = read(`site/icons/${icon.name}.svg`)
      expect(svg).not.toMatch(/#F1EEE4|#D9D9D9/i)
      expect(svg).toContain('currentColor')
    }
    expect(read('site/sprite.svg')).not.toMatch(/#F1EEE4|#D9D9D9/i)
  })

  it('applies the documented name fixes', () => {
    const byName = new Map(manifest.icons.map((icon) => [icon.name, icon]))
    expect(byName.get('battery-level-0')?.source).toBe('Baterry Level 0.svg')
    expect(byName.get('clock-1-oclock')?.source).toBe('Clock 1 O’Clock.svg')
    expect(byName.get('chevron-2-left')?.source).toBe('Chevron2 Left.svg')
    expect(byName.get('mic-on')?.source).toBe('Mic ON.svg')
  })

  it('copies public assets into the site', () => {
    expect(read('site/logo.svg')).toBe(read('public/logo.svg'))
    expect(read('site/favicon.svg')).toBe(read('public/favicon.svg'))
  })

  it('is deployable under a GitHub Pages subpath', () => {
    expect(existsSync(join(root, 'site/.nojekyll'))).toBe(true)
    for (const icon of manifest.icons) expect(icon.url.startsWith('/')).toBe(false)

    const gallery = read('site/index.html')
    expect(gallery).toContain('href="sprite.svg#arcade-')
    expect(gallery).toContain("fetch('icons.json')")
    expect(gallery).toContain('href="favicon.svg"')
    expect(gallery).toContain('src="logo.svg"')
    expect(gallery).not.toContain('src="/')
  })
})
