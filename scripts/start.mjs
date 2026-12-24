// `npm start`: runs what `npm run build` made.
import { appEnv } from './env.mjs'

appEnv('production')
await import('../build/bin/server.js')
