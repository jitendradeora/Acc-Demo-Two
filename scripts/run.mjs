import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const flag = '--no-deprecation'
const current = process.env.NODE_OPTIONS ?? ''
if (!current.split(/\s+/).includes(flag)) {
  process.env.NODE_OPTIONS = `${current} ${flag}`.trim()
}

const [binName, ...args] = process.argv.slice(2)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const bins = {
  next: path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next'),
  payload: path.join(root, 'node_modules', 'payload', 'bin.js'),
}

const bin = bins[binName]
if (!bin) {
  console.error('Usage: node scripts/run.mjs <next|payload> [args...]')
  process.exit(1)
}

const finalArgs = [...args]
if (binName === 'next' && args[0] === 'dev') {
  if (!finalArgs.includes('--port')) {
    finalArgs.push('--port', process.env.PORT || '3000')
  }
  if (!finalArgs.includes('--hostname')) {
    finalArgs.push('--hostname', process.env.FIGMA_DEV_SERVER_HOST || '0.0.0.0')
  }
}

const child = spawn(process.execPath, [bin, ...finalArgs], {
  stdio: 'inherit',
  env: process.env,
})

child.on('exit', (code) => {
  process.exit(code ?? 1)
})
child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})
