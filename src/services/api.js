const GITHUB_USER = 'Art-Cansado'

export async function fetchRepositories(signal) {
  const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`, {
    headers: { Accept: 'application/vnd.github+json' }, signal,
  })
  if (!response.ok) throw new Error(`Não foi possível carregar os repositórios (${response.status}).`)
  const data = await response.json()
  if (!Array.isArray(data)) throw new Error('Resposta inesperada da API.')
  return data.filter(repo => !repo.fork).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
}
