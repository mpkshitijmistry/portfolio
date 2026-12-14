import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { createContactHandler } from './api/contact.js'
import { seoPlugin } from './build/seo.js'

const cv = '/documents/Kshitij_Mistry_Internship_CV.pdf'

export default defineConfig({
  define: {
    'import.meta.env.CV_URL': JSON.stringify(existsSync(`public${cv}`) ? cv : null),
  },
  plugins: [
    react(),
    seoPlugin(),
    {
      name: 'local-contact',
      configureServer(server) {
        const { mode, root } = server.config
        const env = loadEnv(mode, root, ['RESEND_API_KEY', 'CONTACT_EMAIL', 'CONTACT_FROM_EMAIL'])
        const contact = createContactHandler(env)
        server.middlewares.use((req, res, next) => {
          if (req.url.split('?')[0] !== '/api/contact') return next()
          return contact(req, res)
        })
      },
    },
  ],
})
