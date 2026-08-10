<template>
    <div class="flex min-h-screen flex-col bg-[#fdf8ff] font-sans text-gray-900">
        <LandingHeader />
        <main class="flex-1">
            <slot />
        </main>
        <LandingFooter />
    </div>
</template>
