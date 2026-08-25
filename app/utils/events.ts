export type EventTakeaway = {
    title: string
    description: string
}

export type EventSpeaker = {
    name: string
    role: string
    bio: string
    image: string
}

export type EventDetail = {
    slug: string
    title: string
    image: string
    badge: string
    badgeClass: string
    accentClass: string
    description: string
    date: string
    time: string
    location: string
    metaDate: string
    metaTime: string
    metaLocation: string
    heroSummary: string
    heroImage: string
    freeEntry: boolean
    aboutTitle: string
    aboutParagraphs: string[]
    takeaways: EventTakeaway[]
    whoShouldAttend: string
    detailDate: string
    detailTime: string
    detailLocation: string[]
    registerLabel: string
    registrationCloses: string
    additionalDetails: string
    speakers: EventSpeaker[]
}

export const events: EventDetail[] = [
    {
        slug: 'community-wellness-workshop',
        title: 'Community Wellness Workshop',
        image: '/images/events/upcoming-1.jpg',
        badge: 'Workshop',
        badgeClass: 'bg-[#c9ead4] text-[#304d3d]',
        accentClass: 'border-t-[#c9ead4]',
        description:
            'Join our community events to fight medical misinformation and promote holistic health.',
        date: 'August 22, 2026',
        time: '7:00 PM - 9:00 PM',
        location: 'Downtown Community Center',
        metaDate: 'AUG 22, 2026',
        metaTime: '19:00 - 21:00',
        metaLocation: 'COMMUNITY CENTER',
        heroSummary:
            'Join our community for a hands-on workshop focused on fighting medical misinformation and promoting holistic health practices you can use every day.',
        heroImage: '/images/events/upcoming-1.jpg',
        freeEntry: true,
        aboutTitle: 'About the Workshop',
        aboutParagraphs: [
            'This interactive workshop brings community members together to practice spotting medical misinformation and building healthier habits as a group.',
            'Facilitators will guide discussions, share practical resources, and help you leave with a personal action plan for wellness in your community.',
        ],
        takeaways: [
            {
                title: 'Spot Misinformation',
                description: 'Learn practical checks for evaluating health claims you see online.',
            },
            {
                title: 'Holistic Habits',
                description: 'Build simple routines that support physical and mental well-being.',
            },
            {
                title: 'Community Support',
                description: 'Connect with neighbors who share your commitment to medical truth.',
            },
        ],
        whoShouldAttend:
            'Anyone interested in community health, students, caregivers, and neighbors who want practical tools for wellness and fact-checking.',
        detailDate: 'Saturday, August 22, 2026',
        detailTime: '7:00 PM - 9:00 PM EST',
        detailLocation: ['Downtown Community Center', '450 Main Street, Cityville'],
        registerLabel: 'Register for Workshop',
        registrationCloses: 'Registration closes Aug 20.',
        additionalDetails:
            'Street parking is available nearby. Please arrive 10 minutes early. Light refreshments will be provided.',
        speakers: [
            {
                name: 'Dr. Marcus Thorne',
                role: 'Associate Professor of Health Sciences',
                bio: 'A pioneer in health literacy research, bridging the gap between clinical research and community understanding.',
                image: '/images/events/detail/speaker-marcus.jpg',
            },
            {
                name: 'Dr. Sarah Jenkins',
                role: 'Patient Advocacy Specialist',
                bio: 'Expert in patient-centered communication and navigating complex healthcare systems for families.',
                image: '/images/events/detail/speaker-sarah.jpg',
            },
            {
                name: 'Alex Rivera',
                role: 'Public Health Advocate',
                bio: 'Dedicated to community health education and improving access to medical resources in urban areas.',
                image: '/images/events/detail/speaker-alex.jpg',
            },
        ],
    },
    {
        slug: 'health-literacy-seminar',
        title: 'Health Literacy Seminar',
        image: '/images/events/upcoming-2.jpg',
        badge: 'Seminar',
        badgeClass: 'bg-[#ffe7b0] text-[#8b6c1a]',
        accentClass: 'border-t-[#efcb76]',
        description: 'Learn how to navigate complex medical information safely and confidently.',
        date: 'September 12, 2026',
        time: '6:00 PM - 8:00 PM',
        location: 'Main Library Auditorium',
        metaDate: 'SEP 12, 2026',
        metaTime: '18:00 - 20:00',
        metaLocation: 'MAIN LIBRARY',
        heroSummary:
            'Join us for an empowering evening focused on navigating complex medical information safely and confidently. Learn how to advocate for yourself and your loved ones in modern healthcare settings.',
        heroImage: '/images/events/detail/hero.jpg',
        freeEntry: true,
        aboutTitle: 'About the Seminar',
        aboutParagraphs: [
            'Understanding medical terminology, treatment plans, and health insurance can often feel overwhelming. This comprehensive seminar is designed to demystify the healthcare process, providing you with practical tools to make informed decisions about your health.',
            "Led by experienced healthcare educators and patient advocates, this session will break down complex concepts into easy-to-understand language. We'll cover everything from preparing for doctor's appointments to interpreting lab results and understanding medication instructions.",
        ],
        takeaways: [
            {
                title: 'Effective Communication',
                description:
                    'Learn strategies for asking the right questions during medical appointments.',
            },
            {
                title: 'Information Verification',
                description:
                    'Identify reliable sources for health information online and avoid misinformation.',
            },
            {
                title: 'Understanding Rights',
                description:
                    'Gain clarity on patient rights and how to navigate health insurance policies.',
            },
        ],
        whoShouldAttend:
            'This event is highly recommended for young adults transitioning to managing their own healthcare, caregivers assisting family members, and anyone looking to feel more confident when interacting with the medical system. No prior medical knowledge is necessary.',
        detailDate: 'Saturday, September 12, 2026',
        detailTime: '6:00 PM - 8:00 PM EST',
        detailLocation: ['Main Library Auditorium', '123 Education Way, Cityville'],
        registerLabel: 'Register for Seminar',
        registrationCloses: 'Registration closes Sept 10.',
        additionalDetails:
            'Parking is available in the Main Library garage. Please arrive 15 minutes early for check-in. Light refreshments will be provided.',
        speakers: [
            {
                name: 'Dr. Marcus Thorne',
                role: 'Associate Professor of Health Sciences',
                bio: 'A pioneer in health literacy research, bridging the gap between clinical research and community understanding.',
                image: '/images/events/detail/speaker-marcus.jpg',
            },
            {
                name: 'Dr. Sarah Jenkins',
                role: 'Patient Advocacy Specialist',
                bio: 'Expert in patient-centered communication and navigating complex healthcare systems for families.',
                image: '/images/events/detail/speaker-sarah.jpg',
            },
            {
                name: 'Alex Rivera',
                role: 'Public Health Advocate',
                bio: 'Dedicated to community health education and improving access to medical resources in urban areas.',
                image: '/images/events/detail/speaker-alex.jpg',
            },
        ],
    },
    {
        slug: 'youth-health-advocates',
        title: 'Youth Health Advocates',
        image: '/images/events/upcoming-3.jpg',
        badge: 'Meetup',
        badgeClass: 'bg-[#c9ead4] text-[#304d3d]',
        accentClass: 'border-t-[#c9ead4]',
        description:
            'A casual meetup for students to discuss mental health and peer support strategies.',
        date: 'September 26, 2026',
        time: '4:00 PM - 5:30 PM',
        location: 'City Park Pavilion',
        metaDate: 'SEP 26, 2026',
        metaTime: '16:00 - 17:30',
        metaLocation: 'CITY PARK',
        heroSummary:
            'A casual meetup for students to discuss mental health and peer support strategies in a welcoming outdoor setting.',
        heroImage: '/images/events/upcoming-3.jpg',
        freeEntry: true,
        aboutTitle: 'About the Meetup',
        aboutParagraphs: [
            'Youth Health Advocates is a peer-led gathering where students share experiences, resources, and practical strategies for supporting mental wellness.',
            'Expect open conversation, optional small-group activities, and take-home resources you can use on campus and at home.',
        ],
        takeaways: [
            {
                title: 'Peer Support Skills',
                description:
                    'Practice listening and supporting friends through everyday challenges.',
            },
            {
                title: 'Mental Health Resources',
                description: 'Learn where to find trusted campus and community support services.',
            },
            {
                title: 'Advocacy Basics',
                description: 'Discover how young people can speak up for healthier communities.',
            },
        ],
        whoShouldAttend:
            'Students, young adults, and peer mentors interested in mental health advocacy and community support. No prior experience required.',
        detailDate: 'Saturday, September 26, 2026',
        detailTime: '4:00 PM - 5:30 PM EST',
        detailLocation: ['City Park Pavilion', '88 Park Avenue, Cityville'],
        registerLabel: 'Register for Meetup',
        registrationCloses: 'Registration closes Sept 24.',
        additionalDetails:
            'Meet at the pavilion entrance. Bring a water bottle and a blanket if you prefer. Light snacks will be provided.',
        speakers: [
            {
                name: 'Dr. Marcus Thorne',
                role: 'Associate Professor of Health Sciences',
                bio: 'A pioneer in health literacy research, bridging the gap between clinical research and community understanding.',
                image: '/images/events/detail/speaker-marcus.jpg',
            },
            {
                name: 'Dr. Sarah Jenkins',
                role: 'Patient Advocacy Specialist',
                bio: 'Expert in patient-centered communication and navigating complex healthcare systems for families.',
                image: '/images/events/detail/speaker-sarah.jpg',
            },
            {
                name: 'Alex Rivera',
                role: 'Public Health Advocate',
                bio: 'Dedicated to community health education and improving access to medical resources in urban areas.',
                image: '/images/events/detail/speaker-alex.jpg',
            },
        ],
    },
]

export function getEventBySlug(slug: string) {
    return events.find((event) => event.slug === slug)
}

export function eventPath(slug: string) {
    return `/events/${slug}`
}
