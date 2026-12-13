/** Remove generated sources and build output. icons/ and hand-written files stay. */
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))

const targets = ['site', 'dist', 'src/icons.generated.tsx']

for (const target of targets) {
  rmSync(join(root, target), { recursive: true, force: true })
}

console.log('Removed generated files and build output.')
