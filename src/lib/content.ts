import { getCollection, render, type CollectionEntry } from 'astro:content'

export type Project = CollectionEntry<'projects'>
export type Article = CollectionEntry<'articles'>
export type TeamMember = CollectionEntry<'team'>
export type Service = CollectionEntry<'services'>

export { render }

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects')
  return projects.sort((a, b) => b.data.year - a.data.year)
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects()
  return projects.filter((p) => p.data.featured)
}

export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection('articles')
  return articles.sort(
    (a, b) =>
      new Date(b.data.publishedAt).getTime() -
      new Date(a.data.publishedAt).getTime()
  )
}

export async function getTeam(): Promise<TeamMember[]> {
  return await getCollection('team')
}

export async function getServices(): Promise<Service[]> {
  return await getCollection('services')
}

export async function getRelatedArticles(
  current: Article,
  count = 2
): Promise<Article[]> {
  const all = await getArticles()
  return all
    .filter((a) => a.id !== current.id)
    .filter((a) => {
      const tags = current.data.tags ?? []
      return (a.data.tags ?? []).some((t) => tags.includes(t))
    })
    .slice(0, count)
}
