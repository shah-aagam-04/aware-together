<script setup lang="ts">
    const roles = [
        {
            title: 'Content Researcher',
            description:
                'Investigate medical claims, gather peer-reviewed data, and help create accurate, easy-to-understand resources for the community.',
            tag: 'Research',
            icon: 'i-lucide-search',
            accentClass: 'border-t-[#c9ead4]',
            tagClass: 'bg-[#c9ead4] text-[#1f3c2d]',
        },
        {
            title: 'Community Outreach',
            description:
                'Engage with local communities, organize workshops, and distribute informational materials to ensure everyone has access to vital health info.',
            tag: 'Engagement',
            icon: 'i-lucide-users',
            accentClass: 'border-t-[#c7bfff]',
            tagClass: 'bg-[#e6deff] text-[#61578b]',
        },
        {
            title: 'Social Media Advocate',
            description:
                'Amplify our message online, manage social media campaigns, and foster a supportive digital community dedicated to health literacy.',
            tag: 'Digital',
            icon: 'i-lucide-megaphone',
            accentClass: 'border-t-[#c9ead4]',
            tagClass: 'bg-[#c9ead4] text-[#1f3c2d]',
        },
    ]
</script>

<template>
    <section class="bg-[#fdf8ff] px-4 pb-16 sm:px-8">
        <UContainer class="flex max-w-[1120px] flex-col gap-16">
            <div class="flex flex-col items-center gap-2 text-center">
                <h2 class="text-3xl font-bold tracking-tight text-[#342781] sm:text-4xl">
                    Find Your Role
                </h2>
                <p class="text-base text-[#474551]">
                    Discover how you can contribute your unique skills to our cause.
                </p>
            </div>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="role in roles"
                    :key="role.title"
                    class="flex flex-col gap-2 rounded-xl border-t-4 bg-white px-6 pt-7 pb-6 shadow-sm"
                    :class="role.accentClass"
                >
                    <div class="flex size-12 items-center justify-center rounded-full bg-[#e6deff]">
                        <UIcon :name="role.icon" class="size-[18px] text-[#342781]" />
                    </div>

                    <h3 class="pt-2 text-2xl font-semibold text-[#1c1830]">{{ role.title }}</h3>

                    <p class="pb-[18px] text-base text-[#474551]">{{ role.description }}</p>

                    <span
                        class="w-fit rounded-full px-2 py-1 text-xs font-bold"
                        :class="role.tagClass"
                    >
                        {{ role.tag }}
                    </span>
                </article>
            </div>
        </UContainer>
    </section>
</template>
