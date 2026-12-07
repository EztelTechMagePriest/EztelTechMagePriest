import reposJson from '../data/repos.json'

export type Repo = {
  name: string
  url: string
  description: string | null
  language: string | null
  stars: number
  pushedAt: string
}

export const repos = reposJson as Repo[]
export const GITHUB = 'https://github.com/EztelTechMagePriest'
export const BINARY = '01000101 01011010 01010100 01000101 01001100' // "EZTEL"

export const STACK = {
  core: ['C++17/20', 'Python', 'R', 'C', 'JavaScript'],
  learning: ['Java', 'Assembly', 'React'],
  tools: ['Arch Linux', 'VS Code', 'CMake', 'poetry'],
}

export const INTERESTS: [string, string][] = [
  ['lore', '40K tech-priests · D&D and high fantasy'],
  ['reading', 'wuxia & xianxia · manga · light novels · books'],
  ['writing', 'webnovels'],
  ['watching', 'anime · The Matrix'],
  ['offline', 'urban sketching · tennis'],
]
