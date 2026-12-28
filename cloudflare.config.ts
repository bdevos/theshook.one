import { bindings, defineConfig, triggers } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'theshookone',
    compatibilityDate: '2026-12-28',
    entrypoint: './worker/index.js',
    placement: {
      mode: 'smart',
    },
    triggers: [
      triggers.scheduled({
        schedule: '0 * * * *',
      }),
    ],
    env: {
      THE_SHOOK_ONE: bindings.kv({
        id: '5a9d5dd04b8f4c4ea19992d4e81bab3b',
      }),
      ASSETS: bindings.assets(),
    },
  },
})
