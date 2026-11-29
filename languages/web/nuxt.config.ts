import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// a Nuxt layer: the core app extends it (see web/nuxt.config.ts), its app/ and server/ merge in.
// The language data files (server/data/<lang>-alpha.json, <lang>-vocab.json, <lang>-grammar-*.json) are found here at build time and handed
// to the server as one virtual module, so a new file (or a new language) needs no code change.
const dir = join(import.meta.dirname, 'server', 'data')
const files = existsSync(dir) ? readdirSync(dir).filter(f => /^[a-z]{2,3}-(alpha|vocab|grammar(-[\w]+)?)\.json$/.test(f)).sort() : []
const virtual = () => [
  ...files.map((f, i) => `import d${i} from ${JSON.stringify(join(dir, f))}`),
  `export default { ${files.map((f, i) => `${JSON.stringify(f.replace(/\.json$/, ''))}: d${i}`).join(', ')} }`,
].join('\n')

export default defineNuxtConfig({
  nitro: { virtual: { '#lang-data': virtual } },
})
