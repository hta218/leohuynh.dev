/**
 * Projects shown on `/builds`, ported from the legacy `data/projects.ts`.
 * `work` = professional/commercial, `self` = personal/open-source.
 * Image paths resolve against the symlinked `/static` assets.
 */
export interface ProjectLink {
  title: string
  url: string
}

/**
 * Contextual HugeIcon used when a project has no real brand logo, instead of a
 * generic icons8 stock image. Must be a subset of HugeIcon's `IconName`.
 */
export type ProjectIcon =
  | 'book'
  | 'globe'
  | 'keyboard'
  | 'land-plot'
  | 'puzzle'
  | 'refresh'
  | 'rocket'
  | 'store'
  | 'tag'

export interface Project {
  type: 'work' | 'self'
  title: string
  description?: string
  /** Real brand logo. Omit when there's no genuine logo — use `icon` instead. */
  imgSrc?: string
  /** Fallback HugeIcon shown when `imgSrc` is absent. */
  icon?: ProjectIcon
  url?: string
  /** `owner/name` GitHub repo, rendered as a github.com link. */
  repo?: string
  builtWith: string[]
  links?: ProjectLink[]
}

export const PROJECTS: Project[] = [
  {
    type: 'work',
    title: 'Weaverse Hydrogen Studio',
    description:
      'The visual page builder & headless CMS dedicated for Shopify Hydrogen. Weaverse lets you design and ship enterprise-grade storefronts in minutes.',
    imgSrc: '/static/images/weaverse-logo.png',
    url: 'https://www.weaverse.io?ref=leohuynh.dev',
    builtWith: ['Shopify', 'Hydrogen', 'React Router', 'TailwindCSS', 'OpenAI'],
    links: [
      { title: 'Website', url: 'https://www.weaverse.io?ref=leohuynh.dev' },
      { title: 'GitHub Org', url: 'https://github.com/Weaverse' },
    ],
  },
  {
    type: 'work',
    title: 'Weaverse SDKs',
    description:
      'Open-source SDKs / toolkit for seamless integration and development of Shopify Hydrogen themes and headless commerce solutions.',
    imgSrc: '/static/images/weaverse-logo.png',
    repo: 'Weaverse/weaverse',
    builtWith: ['Turborepo', 'Hydrogen', 'React', 'Typescript'],
  },
  {
    type: 'work',
    title: 'Pilot - Shopify Hydrogen theme',
    description:
      'A fully-featured Shopify Hydrogen theme crafted to help you launch modern, high-performing headless storefronts in minutes.',
    icon: 'land-plot',
    repo: 'Weaverse/pilot',
    url: 'https://pilot.weaverse.dev',
    builtWith: ['Hydrogen', 'React Router', 'TailwindCSS', 'Radix UI'],
  },
  {
    type: 'work',
    title: 'Forward - Next.js Shopify theme',
    description:
      'A fresh Next.js storefront theme for Shopify, powered by Weaverse — the Hydrogen toolkit and Weaverse sections running on the Next.js App Router.',
    icon: 'rocket',
    repo: 'Weaverse/forward',
    url: 'https://forward-shopify-hydrogen.vercel.app',
    builtWith: ['NextJS', 'Hydrogen', 'TailwindCSS', 'Typescript'],
  },
  {
    type: 'work',
    title: 'Shopify Hydrogen Skills',
    description:
      'Dedicated agent skills for building, upgrading, and maintaining Shopify Hydrogen storefronts — works with Claude, Cursor, Copilot, and more.',
    icon: 'book',
    repo: 'Weaverse/shopify-hydrogen-skills',
    builtWith: ['Claude', 'Hydrogen', 'Markdown', 'Typescript'],
  },
  {
    type: 'work',
    title: 'Minimog - Next-gen Shopify theme',
    description:
      'The Next Generation of highest-converting and extensible Shopify theme (Weekly bestseller & Top trending in Themeforest eCommerce category).',
    icon: 'store',
    url: 'https://themeforest.net/item/minimog-the-high-converting-shopify-theme/33380968?ref=leohuynh.dev',
    builtWith: ['ThemeKit', 'Liquid', 'Webpack', 'TailwindCSS'],
    links: [
      { title: 'Demo site', url: 'https://demo.minimog.co' },
      {
        title: 'Envato item',
        url: 'https://themeforest.net/item/minimog-the-high-converting-shopify-theme/33380968',
      },
    ],
  },
  {
    type: 'work',
    title: 'FoxKit AIO Upsell Cross‑sell',
    description:
      'Upsell and cross-sell tools that boost conversion for Shopify merchants, built as an add-on to power up the Minimog theme.',
    icon: 'tag',
    url: 'https://apps.shopify.com/foxkit?ref=leohuynh.dev',
    builtWith: ['KoaJS', 'JWT', 'MongoDB', 'Polaris'],
    links: [
      { title: 'App store', url: 'https://apps.shopify.com/foxkit' },
      {
        title: 'Product site',
        url: 'https://foxecom.com/products/foxkit-shopify-app',
      },
    ],
  },
  {
    type: 'self',
    title: 'leohuynh.dev',
    description:
      'My personal space on the cloud where I document my programming journey, sharing lessons, insights, and resources for fellow developers.',
    icon: 'globe',
    repo: 'hta218/leohuynh.dev',
    builtWith: ['Astro', 'TailwindCSS', 'Typescript', 'Supabase', 'Umami'],
  },
  {
    type: 'self',
    title: 'Animate loading bar',
    description:
      'A 1kb, dependency-free loading bar — like the ones on Shopify, GitHub, and JSFiddle — that just works out of the box.',
    icon: 'refresh',
    repo: 'Weaverse/animate-loading',
    builtWith: ['Typescript', 'CSS'],
  },
  {
    type: 'self',
    title: 'Travel Egypt',
    description:
      'Solve sliding-picture puzzles and meet the gods of Egypt — a Python + Pygame game I later ported to the browser as a React/TypeScript mini-game, playable in this site’s Lab section.',
    icon: 'puzzle',
    repo: 'hta218/Travel_Egypt',
    builtWith: ['Python', 'Pygame', 'Typescript', 'React'],
  },
  {
    type: 'self',
    title: 'Store Manager',
    description:
      'A simple desktop application for managing store inventory, sales, and customers, built with Java and backed by a MySQL database.',
    icon: 'store',
    repo: 'hta218/StoreManager',
    builtWith: ['Java', 'MySQL'],
  },
  {
    type: 'self',
    title: 'Dotfiles',
    description:
      'My personal macOS development environment — shell config, Git aliases, editor settings, and the tools I install on every new machine.',
    icon: 'keyboard',
    repo: 'hta218/dotfiles',
    builtWith: ['Shell', 'Bash'],
  },
]
