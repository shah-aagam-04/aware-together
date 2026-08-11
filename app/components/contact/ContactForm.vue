<script setup lang="ts">
    const subjects = [
        'General Inquiry',
        'Volunteer Opportunities',
        'Event Question',
        'Partnership',
        'Other',
    ]

    const form = reactive({
        name: '',
        email: '',
        subject: subjects[0],
        message: '',
    })

    const errors = reactive({ name: '', email: '', message: '' })
    const submitted = ref(false)
    const submitError = ref('')

    function onSubmit() {
        submitError.value = ''
        errors.name = ''
        errors.email = ''
        errors.message = ''

        let valid = true
        if (!form.name.trim()) {
            errors.name = 'Your name is required.'
            valid = false
        }
        if (!form.email.trim()) {
            errors.email = 'Email address is required.'
            valid = false
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            errors.email = 'Enter a valid email address.'
            valid = false
        }
        if (!form.message.trim()) {
            errors.message = 'A message is required.'
            valid = false
        }

        if (!valid) return
        submitted.value = true
    }

    const socials = [
        { label: 'Instagram', abbr: 'Ig', to: '#' },
        { label: 'Facebook', abbr: 'Fb', to: '#' },
        { label: 'LinkedIn', abbr: 'Li', to: '#' },
    ]
</script>

<template>
    <section class="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Form -->
        <form
            v-if="!submitted"
            class="shadow-soft-md relative overflow-hidden rounded-md border-t-4 border-[#aeceb9] bg-white px-6 py-11 sm:px-10 lg:col-span-7"
            @submit.prevent="onSubmit"
        >
            <div
                class="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-[#cabffa] opacity-30 mix-blend-multiply"
            />

            <h2 class="relative text-base text-[#342781]">Send a Message</h2>

            <p v-if="submitError" class="mt-4 text-sm text-red-600">
                {{ submitError }}
            </p>

            <div class="relative mt-6 flex flex-col gap-6">
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <UFormField
                        label="Full Name"
                        required
                        :error="errors.name"
                        class="w-full"
                    >
                        <UInput
                            v-model="form.name"
                            placeholder="Jane Doe"
                            autocomplete="name"
                            size="lg"
                            class="w-full"
                            :ui="{ base: 'bg-[#fdf8ff]' }"
                        />
                    </UFormField>
                    <UFormField
                        label="Email Address"
                        required
                        :error="errors.email"
                        class="w-full"
                    >
                        <UInput
                            v-model="form.email"
                            type="email"
                            placeholder="jane@example.com"
                            autocomplete="email"
                            size="lg"
                            class="w-full"
                            :ui="{ base: 'bg-[#fdf8ff]' }"
                        />
                    </UFormField>
                </div>

                <UFormField label="Subject" class="w-full">
                    <USelectMenu
                        v-model="form.subject"
                        :items="subjects"
                        :search-input="false"
                        size="lg"
                        class="w-full"
                        :ui="{ base: 'bg-[#fdf8ff]' }"
                    />
                </UFormField>

                <UFormField
                    label="Your Message"
                    required
                    :error="errors.message"
                    class="w-full"
                >
                    <UTextarea
                        v-model="form.message"
                        placeholder="How can we help together?"
                        :rows="4"
                        size="lg"
                        class="w-full"
                        :ui="{ base: 'bg-[#fdf8ff]' }"
                    />
                </UFormField>

                <UButton
                    type="submit"
                    label="Send Message"
                    leading-icon="i-lucide-send"
                    class="bg-brand hover:bg-brand-dark w-fit rounded-full px-10 py-4 text-base text-white"
                />
            </div>
        </form>

        <!-- Success -->
        <div
            v-else
            class="shadow-soft-md flex flex-col items-center gap-4 rounded-md border-t-4 border-[#aeceb9] bg-white px-6 py-16 text-center sm:px-10 lg:col-span-7"
        >
            <div
                class="flex size-14 items-center justify-center rounded-full bg-mint/50"
            >
                <UIcon name="i-lucide-mail-check" class="text-brand size-7" />
            </div>
            <p class="text-ink text-xl font-bold">Message sent!</p>
            <p class="text-body max-w-sm text-base">
                Thanks for reaching out. We typically respond within 24–48 hours.
            </p>
        </div>

        <!-- Sidebar -->
        <div class="flex flex-col gap-6 lg:col-span-5">
            <div
                class="shadow-soft-md flex gap-4 rounded-md border-t-4 border-[#c9ead4] bg-[#f7f1ff] px-6 pt-7 pb-6"
            >
                <div
                    class="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#e4dfff]"
                >
                    <UIcon name="i-lucide-mail" class="size-5 text-[#342781]" />
                </div>
                <div class="flex flex-col gap-2">
                    <h3 class="text-base text-[#342781]">Email Us</h3>
                    <p class="text-base text-[#474551]">
                        We typically respond within 24-48 hours.
                    </p>
                    <a
                        href="mailto:awaretogether22@gmail.com"
                        class="inline-flex items-center gap-2 text-base text-[#342781] hover:underline"
                    >
                        awaretogether22@gmail.com
                        <UIcon name="i-lucide-arrow-right" class="size-2.5" />
                    </a>
                </div>
            </div>

            <div
                class="shadow-soft-md flex flex-col gap-4 rounded-md border-t-4 border-[#cdc2fd] bg-[#f7f1ff] px-6 pt-7 pb-14"
            >
                <h3 class="text-base text-[#342781]">Connect Socially</h3>
                <p class="text-base text-[#474551]">
                    Follow our student-led journey and community impact.
                </p>
                <div class="flex flex-col gap-4 pt-2">
                    <NuxtLink
                        v-for="social in socials"
                        :key="social.label"
                        :to="social.to"
                        class="flex items-center gap-4 rounded-sm p-2 transition-colors hover:bg-white/60"
                    >
                        <span
                            class="flex size-10 items-center justify-center rounded-full bg-[#e6deff] text-base text-[#564d81]"
                        >
                            {{ social.abbr }}
                        </span>
                        <span class="text-base text-[#1c1830]">{{ social.label }}</span>
                    </NuxtLink>
                </div>
            </div>
        </div>
    </section>
</template>
