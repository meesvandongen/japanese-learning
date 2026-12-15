import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'japanese-learning',
    compatibilityDate: '2025-09-27',
    compatibilityFlags: ['nodejs_compat'],
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
})
