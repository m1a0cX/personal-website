import { getCollection, type CollectionEntry } from 'astro:content'
import { template } from '@/settings'

export type Post = CollectionEntry<'blog'>
export const blogRoot = `${template.base}/blog`
export const postUrl = (post: Post) => `${blogRoot}/${post.id}/`
export const tagId = (tag: string) => 'tag-' + tag.trim().replace(/\s+/g, '-')

// The feed always requests published posts, even during local development.
export async function getPosts({ includeDrafts = true } = {}) {
	const showDrafts = import.meta.env.DEV && includeDrafts
	const posts = await getCollection('blog', ({ data }) => !data.draft || showDrafts)
	return posts.sort((a, b) => Date.parse(b.data.date) - Date.parse(a.data.date))
}

const formatter = new Intl.DateTimeFormat('en-US', {
	year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
})
export const formatDate = (date: string) => formatter.format(new Date(date))

// Count Chinese characters separately so a paragraph without spaces isn't one word.
export function readingMinutes(body = '') {
	const text = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\]\([^)]*\)/g, ']')
	const han = text.match(/\p{Script=Han}/gu)?.length ?? 0
	const words = text.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]+/gu)?.length ?? 0
	return Math.max(1, Math.ceil(han / 350 + words / 220))
}
