import { localizedPath } from '../lib/locale'
import type { Language } from '../contexts/useAppContext'
import { awardProject, persoProjects, proProjects } from './projects'
import { serviceLandings } from './serviceLandings'
import { PERSON_ID, SITE_URL, WEBSITE_ID, absoluteUrl, clipMetaDescription, projectRoleTitleHint, type PageSeo } from './seo'

type Meta = { title: string; description: string; name?: string }

const staticPages: Record<string, Meta> = {
  '/': { title: 'Ayman Boujjar | Développeur Full-Stack & Mobile à Casablanca', description: 'Développeur full-stack et mobile freelance à Casablanca. Applications Laravel, React, React Native et Expo pour des équipes au Maroc et ailleurs.' },
  '/about': { title: 'À propos d’Ayman Boujjar — Développeur Full-Stack & Mobile', description: 'Développeur full-stack et mobile à Casablanca : Laravel, React, React Native et Expo. Disponible à distance dans le monde entier.' },
  '/services': { title: 'Développement Full-Stack & Mobile Freelance — Ayman Boujjar', description: 'Développement web et mobile en freelance par Ayman Boujjar : Laravel, React, React Native, Expo. À distance depuis Casablanca.' },
  '/projects': { title: 'Projets — Ayman Boujjar | Développeur Full-Stack & Mobile', description: 'Projets web et mobiles d’Ayman Boujjar : Laravel, React, React Native et Expo. À distance depuis Casablanca, Maroc.' },
  '/contact': { title: 'Contact — Ayman Boujjar | Freelance Full-Stack & Mobile', description: 'Contactez Ayman Boujjar pour un projet web ou mobile en freelance : Laravel, React, React Native, Expo. Travail à distance.' },
}

function frenchMeta(path: string): Meta {
  if (staticPages[path]) return staticPages[path]
  const service = serviceLandings.find(item => path === `/services/${item.slug}`)
  if (service) return { title: `${service.name.fr} à Casablanca — Ayman Boujjar`, description: clipMetaDescription(service.positioning.fr), name: service.name.fr }
  const project = [awardProject, ...proProjects, ...persoProjects].find(item => path === `/project/${item.name.replace(/\s+/g, '-')}`)
  if (project) {
    const hint = projectRoleTitleHint(project, 'fr')
    const relation = project.authorship === 'sole' ? 'Réalisé par Ayman Boujjar.' : (hint ? `Rôle d’Ayman Boujjar : ${hint}.` : 'Contribution d’Ayman Boujjar.')
    return { title: `${project.name} — ${hint ?? 'Projet'} | Ayman Boujjar`, description: clipMetaDescription(`${relation} ${project.desc.fr}`), name: project.name }
  }
  return { title: 'Page introuvable — Ayman Boujjar', description: 'Cette page n’est pas disponible. Découvrez les projets web et mobiles d’Ayman Boujjar.' }
}

const crumbs: Record<string, string> = { Home: 'Accueil', Projects: 'Projets' }
const pageTypes = ['WebPage', 'ProfilePage', 'CollectionPage', 'ContactPage']

/** Point page URLs and texts at the French version; the Person and WebSite identities stay shared. */
function localizeNode(value: unknown, meta: Meta): unknown {
  if (Array.isArray(value)) return value.map(item => localizeNode(item, meta))
  if (!value || typeof value !== 'object') return value
  const node = value as Record<string, unknown>
  if (node['@type'] === 'Person' || node['@type'] === 'WebSite') return node
  const next = Object.fromEntries(Object.entries(node).map(([key, item]) => {
    if (['url', 'item', '@id'].includes(key) && typeof item === 'string' && item.startsWith(`${SITE_URL}/`) && item !== PERSON_ID && item !== WEBSITE_ID) {
      const url = new URL(item)
      url.pathname = localizedPath(url.pathname, 'fr')
      return [key, url.toString()]
    }
    return [key, localizeNode(item, meta)]
  }))
  const type = String(next['@type'])
  if (next.inLanguage) next.inLanguage = 'fr'
  if (pageTypes.includes(type)) Object.assign(next, { name: meta.title, ...(next.description ? { description: meta.description } : {}) })
  if (type === 'Service') Object.assign(next, { name: meta.name, serviceType: meta.name, description: meta.description })
  if (type === 'SoftwareApplication' || type === 'CreativeWork') next.description = meta.description
  if (type === 'ListItem' && typeof next.name === 'string') next.name = crumbs[next.name] ?? (next.position === 3 ? meta.name ?? next.name : next.name)
  return next
}

/** Pages are described once, in English with their unprefixed path. */
export function localizeSeo(page: PageSeo, language: Language): PageSeo {
  if (language === 'en') return page
  const meta = frenchMeta(page.path)
  return {
    ...page,
    title: meta.title,
    description: meta.description,
    path: localizedPath(page.path, 'fr'),
    jsonLd: page.jsonLd && localizeNode(page.jsonLd, meta) as PageSeo['jsonLd'],
  }
}

export function alternatesFor(path: string) {
  const english = absoluteUrl(path)
  return [['en', english], ['fr', absoluteUrl(localizedPath(path, 'fr'))], ['x-default', english]]
}
