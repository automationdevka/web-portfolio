import { getCollection, getEntry } from 'astro:content';
import { langs, localeOf, type Lang } from './i18n';

export const langPaths = () => langs.map((lang) => ({ params: { lang } }));

export async function getAbout(lang: Lang) {
  const entry = await getEntry('about', lang);
  if (!entry) throw new Error(`Нет файла src/content/about/${lang}.md`);
  return entry;
}

export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', (p) => localeOf(p.id) === lang && (import.meta.env.DEV || !p.data.draft));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getJobs(lang: Lang) {
  const jobs = await getCollection('experience', (j) => localeOf(j.id) === lang);
  return jobs.sort((a, b) => a.data.order - b.data.order);
}
