// The environment AdonisJS asks for, with a default for everything that is not set.
import { randomBytes } from 'node:crypto'
import { existsSync } from 'node:fs'
import { loadEnvFile } from 'node:process'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)

export function appEnv(mode) {
  const file = fileURLToPath(new URL('.env', root))
  if (existsSync(file)) loadEnvFile(file)
  const env = process.env
  env.NODE_ENV ||= mode
  env.PORT ||= '3333'
  env.HOST ||= mode === 'development' ? 'localhost' : '0.0.0.0'
  env.LOG_LEVEL ||= 'info'
  env.APP_URL ||= `http://localhost:${env.PORT}`
  if (!env.APP_KEY) {
    // Never a value from this repository: it is public, so cookies signed with it could be forged.
    env.APP_KEY = randomBytes(24).toString('base64url')
    console.log('APP_KEY is not set: using a random one until the next restart. Set it before you use cookies or encryption.')
  }
  return env
}
