import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const versionFile = resolve(root, 'src/version.js')
const source = readFileSync(versionFile, 'utf8')
const match = source.match(/V(\d+)\.(\d{2})/)

if (!match) {
  console.error('Versão não encontrada em src/version.js')
  process.exit(1)
}

const major = Number(match[1])
const minor = Number(match[2]) + 1
const nextMinor = minor >= 100 ? 0 : minor
const nextMajor = minor >= 100 ? major + 1 : major
const nextVersion = `V${nextMajor}.${String(nextMinor).padStart(2, '0')}`

writeFileSync(versionFile, source.replace(match[0], nextVersion))
console.log(`Versão atualizada para ${nextVersion}`)
