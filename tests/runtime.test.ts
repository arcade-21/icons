import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { build } from 'esbuild'
import { describe, expect, it, vi } from 'vitest'

import * as react from '../dist/index.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const manifest = JSON.parse(readFileSync(join(root, 'site/icons.json'), 'utf8')) as {
  icons: Array<{ name: string; export: string }>
}

describe('react components', () => {
  it('exports a component for every icon', () => {
    for (const icon of manifest.icons) {
      expect((react as Record<string, unknown>)[icon.export]).toBeTruthy()
    }
  })

  it('renders size, classes, and a11y attributes', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const html = renderToStaticMarkup(
      createElement(react.AlertTriangle, {
        size: 32,
        color: 'tomato',
        title: 'Heads up',
        className: 'my-icon',
      }),
    )
    consoleError.mockRestore()

    expect(consoleError).not.toHaveBeenCalled()

    expect(html).toContain('width="32"')
    expect(html).toContain('color="tomato"')
    expect(html).toContain('class="my-icon"')
    expect(html).toContain('role="img"')
    expect(html).toContain('<title>Heads up</title>')
    expect(html).not.toContain('aria-hidden')
    expect(html).toContain('fill="currentColor"')
  })

  it('is hidden from assistive tech by default', () => {
    const html = renderToStaticMarkup(createElement(react.AlertTriangle))
    expect(html).toContain('aria-hidden="true"')
    expect(html).toContain('width="16"')
  })

  it('forwards SVG attributes such as data-* ids', () => {
    const html = renderToStaticMarkup(
      createElement(react.AlertTriangle, { 'data-testid': 'icon' } as react.IconProps),
    )
    expect(html).toContain('data-testid="icon"')
  })
})

describe('tree-shaking', () => {
  async function bundleSize(specifier: string): Promise<number> {
    const result = await build({
      stdin: {
        contents: `import { Alert } from '${specifier}'; console.log(Alert)`,
        resolveDir: root,
        loader: 'js',
      },
      bundle: true,
      minify: true,
      format: 'esm',
      platform: 'browser',
      write: false,
      external: ['react', 'react/jsx-runtime'],
      logLevel: 'silent',
    })
    return result.outputFiles?.[0]?.text.length ?? Number.POSITIVE_INFINITY
  }

  it('pulls only the selected icon from the package', async () => {
    expect(await bundleSize('@nicked-nicky/pix-icons-react')).toBeLessThan(5_000)
  })
})
