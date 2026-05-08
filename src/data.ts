export type Project = {
  name: string
  description: string
  url?: string
}

export const projects: Project[] = [
  {
    name: 'Tuslay',
    description: 'AI agent platform for Mongolia',
    url: 'https://www.tuslay.mn',
  },
  {
    name: 'Parrow',
    description: 'Language learning app',
  },
  {
    name: 'Tumen Travel',
    description: 'Travel booking platform',
    url: 'https://www.tumentravel.com/',
  },
  {
    name: 'Horse Racing',
    description: 'Digital take on the Mongolian ankle bone horse racing game',
  },
  {
    name: 'SubLingo',
    description: 'Subtitle translation tool for video content',
  },
  {
    name: 'Lime',
    description: 'Real-time voice and video communication platform',
    url: 'https://lime.mn/',
  },
  {
    name: 'Callpro Teams',
    description: 'Teams-style meeting and collaboration app',
    url: 'https://www.callpro.mn/service/teams',
  },
]

export type Link = {
  label: string
  href: string
}

export const links: Link[] = [
  { label: 'GitHub', href: 'https://github.com/blgn94' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bilguun-tuvshindelger-5795b4230/' },
  { label: 'Email', href: 'mailto:bilguun.bb94@gmail.com' },
]
