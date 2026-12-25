import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import { useData } from 'vitepress'
import type { Theme } from 'vitepress'
import ToolCatalog from './ToolCatalog.vue'
import Landing from './Landing.vue'
import RouteStrip from './RouteStrip.vue'
import MermaidDiagram from './MermaidDiagram.vue'
import './custom.css'

declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string }) => void }
  }
}

// Custom pages are rendered through layout slots rather than as component tags in
// markdown, so the .md files stay plain (no inline-HTML lint).
// `home: true`    -> the custom Landing replaces the page body.
// `catalog: true` -> the tool catalog renders below the page intro.
// Every deep-dive page gets the route strip above its content; it renders nothing
// on pages outside /tools/<slug>/.
export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    // GoatCounter's count.js counts the page a visitor lands on by itself. After that no
    // new document loads, so each route change is sent here.
    if (!import.meta.env.SSR) {
      let last = location.pathname
      router.onAfterRouteChange = () => {
        if (location.pathname === last) return
        last = location.pathname
        window.goatcounter?.count?.({ path: location.host + last })
      }
    }
    app.component('ToolCatalog', ToolCatalog)
    app.component('Landing', Landing)
    // Takes over the name the mermaid plugin registers before enhanceApp runs.
    // See mermaid-render.ts for why.
    app.component('Mermaid', MermaidDiagram)
  },
  Layout() {
    const { lang, frontmatter } = useData()
    const locale = lang.value.startsWith('ja') ? 'ja' : 'en'
    const slots: Record<string, () => unknown> = {
      'doc-before': () => h(RouteStrip, { locale }),
    }
    if (frontmatter.value.home) slots['page-top'] = () => h(Landing, { locale })
    else if (frontmatter.value.catalog) slots['page-bottom'] = () => h(ToolCatalog, { locale, key: locale })
    return h(DefaultTheme.Layout, null, slots)
  },
} satisfies Theme
