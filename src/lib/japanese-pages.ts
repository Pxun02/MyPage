import { getCollection } from 'astro:content';
import BlogPost from '../components/jp/archive/blog/[...slug].astro';

export async function getJapanesePages() {
    const pageDirectory = '../components/jp/archive/';
    const pages = import.meta.glob<typeof BlogPost>(
        [
            '../components/jp/archive/{ntu_tips,tips,rlist}.astro',
            '../components/jp/archive/{beancurd,gohan}/*.astro',
            '../components/jp/archive/blog/page-*.astro',
        ],
        { eager: true, import: 'default' },
    );
    const sections = Object.entries(pages).map(([file, Page]) => {
        const section = file.slice(pageDirectory.length, -'.astro'.length).replace(/(^|\/)index$/, '');
        return { params: { section }, props: { Page, entry: undefined } };
    });
    const articles = (await getCollection('blog')).map((entry) => ({
        params: { section: `blog/${entry.slug}` },
        props: { Page: BlogPost, entry },
    }));
    return [...sections, ...articles];
}
