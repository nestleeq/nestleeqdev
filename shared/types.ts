export interface SiteSettings {
  name: string
  brand: string
  title: string
  tagline: string
  bio: string
  email: string
  location: string
  github: string
  x: string
  linkedin: string
  instagram: string
  availability: string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  url: string
  repo: string
  year: string
  featured: boolean
  createdAt: string
}

export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  tags: string[]
  published: boolean
  createdAt: string
  updatedAt: string
}

export interface Message {
  id: string
  name: string
  email: string
  message: string
  read: boolean
  createdAt: string
}

export interface SiteData {
  settings: SiteSettings
  projects: Project[]
  posts: Post[]
  messages: Message[]
}

export type PublicPost = Omit<Post, 'content'> & { readingTime: number }

export interface PublicSite {
  settings: SiteSettings
  projects: Project[]
  posts: PublicPost[]
}

export interface AdminOverview {
  storage: 'redis' | 'file' | 'memory'
  passwordIsDefault: boolean
  stats: {
    projects: number
    posts: number
    published: number
    messages: number
    unread: number
  }
  recentMessages: Message[]
}
