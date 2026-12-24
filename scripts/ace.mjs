// `npm run dev`: an AdonisJS command with the environment filled in.
import { spawnSync } from 'node:child_process'
import { appEnv } from './env.mjs'

const [mode, ...args] = process.argv.slice(2)
const { status } = spawnSync(process.execPath, ['ace.js', ...args], { env: appEnv(mode), stdio: 'inherit' })
process.exitCode = status ?? 1
