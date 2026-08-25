export type BlogCategory = 'Articles' | 'News' | 'Interviews'

export type BlogPost = {
    slug: string
    title: string
    excerpt?: string
    image: string
    readTime: string
    date: string
    category: BlogCategory
    featured?: boolean
}

export const blogCategories: BlogCategory[] = ['Articles', 'News', 'Interviews']

export const blogPosts: BlogPost[] = [
    {
        slug: 'how-to-spot-health-misinformation-online',
        title: 'How to Spot Health Misinformation Online',
        excerpt:
            'Learn practical tools to evaluate health claims on social media, from checking sources to understanding how viral myths spread — and what you can do to stop them.',
        image: '/images/blogs/featured.jpg',
        readTime: '6 min read',
        date: '2 Aug 2026',
        category: 'Articles',
        featured: true,
    },
    {
        slug: 'vaccine-myths-debunked-by-the-evidence',
        title: 'Vaccine Myths, Debunked by the Evidence',
        image: '/images/blogs/post-1.jpg',
        readTime: '5 min read',
        date: '18 Jul 2026',
        category: 'Articles',
    },
    {
        slug: 'meet-the-students-building-health-literacy',
        title: 'Meet the Students Building Health Literacy',
        image: '/images/blogs/post-2.jpg',
        readTime: '4 min read',
        date: '3 Jul 2026',
        category: 'News',
    },
    {
        slug: 'why-community-health-education-matters',
        title: 'Why Community Health Education Matters',
        image: '/images/blogs/post-3.jpg',
        readTime: '7 min read',
        date: '20 Jun 2026',
        category: 'Interviews',
    },
]
