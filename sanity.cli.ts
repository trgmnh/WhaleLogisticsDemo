import { defineCliConfig } from 'sanity/cli'

/* Used by the Sanity CLI (for example `npx sanity datasets list`). The site reads its own settings from .env.local. */
export default defineCliConfig({
  api: {
    projectId: '0iqif936',
    dataset: 'production',
  },
  deployment: {
    autoUpdates: true,
  },
})
