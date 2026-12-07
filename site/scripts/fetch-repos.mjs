// Build-time fetch of public repos -> src/data/repos.json. The browser never calls the API.
// On failure (rate limit, offline) the committed JSON is kept so builds still succeed.
import { readFileSync, writeFileSync } from 'node:fs'

const USER = 'EztelTechMagePriest'
const OUT = new URL('../src/data/repos.json', import.meta.url)
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function fetchAll() {
  const repos = []
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100&page=${page}`, { headers })
    if (!res.ok) throw new Error(`GitHub API ${res.status} ${res.statusText}`)
    const batch = await res.json()
    repos.push(...batch)
    if (batch.length < 100) return repos
  }
}

try {
  const repos = (await fetchAll())
    .filter((r) => !r.fork && r.name.toLowerCase() !== USER.toLowerCase())
    .sort((a, b) => (b.pushed_at ?? '').localeCompare(a.pushed_at ?? ''))
    // keep only plain fields; everything is rendered as text by React
    .map((r) => ({
      name: String(r.name),
      url: `https://github.com/${USER}/${encodeURIComponent(r.name)}`,
      description: r.description ? String(r.description) : null,
      language: r.language ? String(r.language) : null,
      stars: Number(r.stargazers_count) || 0,
      pushedAt: String(r.pushed_at ?? '').slice(0, 10),
    }))
  writeFileSync(OUT, JSON.stringify(repos, null, 2) + '\n')
  console.log(`repos.json: ${repos.length} repos`)
} catch (err) {
  const kept = JSON.parse(readFileSync(OUT, 'utf8')).length
  console.warn(`fetch-repos: ${err.message}; keeping existing repos.json (${kept} repos)`)
}
