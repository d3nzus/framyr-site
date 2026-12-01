import { createBrowserRouter } from 'react-router'
import SiteLayout from './SiteLayout'

// Follow an absolute Vite base (for example --base=/framyr-site/) so that
// subpath deployments route correctly. The default './' base means the site
// is served from the domain root.
function getBasename() {
  const base = import.meta.env.BASE_URL
  if (!base || base === './') return undefined
  return base.replace(/\/+$/, '') || undefined
}

const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: SiteLayout,
      children: [
        {
          index: true,
          lazy: {
            Component: async () => (await import('./pages/Home')).default,
          },
        },
        {
          path: 'docs',
          lazy: {
            Component: async () => (await import('./pages/Docs')).default,
          },
        },
        {
          path: 'playground',
          lazy: {
            Component: async () => (await import('./pages/Playground')).default,
          },
        },
        {
          path: '*',
          lazy: {
            Component: async () => (await import('./pages/NotFound')).default,
          },
        },
      ],
    },
  ],
  { basename: getBasename() },
)

export default router
