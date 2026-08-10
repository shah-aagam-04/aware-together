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
        slug: '10-tips-to-ace-your-next-job-interview',
        title: '10 Tips to Ace Your Next Job Interview.',
        excerpt:
            "In today's competitive job market, nailing the interview is crucial to landing your dream job. This article provides ten actionable tips to help you prepare, present yourself confidently, and leave a lasting impression on potential employers.",
        image: '/images/blogs/featured.jpg',
        readTime: '8 min read',
        date: '14 Jun 2024',
        category: 'Articles',
        featured: true,
    },
    {
        slug: 'ultimate-guide-to-crafting-a-resume',
        title: 'The Ultimate Guide to Crafting a Resume That…',
        image: '/images/blogs/post-1.jpg',
        readTime: '3 min read',
        date: '12 Jun 2024',
        category: 'Articles',
    },
    {
        slug: 'how-to-navigate-a-career-change',
        title: 'How to Navigate a Career Change',
        image: '/images/blogs/post-2.jpg',
        readTime: '5 min read',
        date: '8 Jun 2024',
        category: 'News',
    },
    {
        slug: 'top-5-emerging-industries-to-watch',
        title: 'Top 5 Emerging Industries to Watch',
        image: '/images/blogs/post-3.jpg',
        readTime: '6 min read',
        date: '2 Jun 2024',
        category: 'Interviews',
    },
]
