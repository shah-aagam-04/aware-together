<template>
    <div class="flex min-h-screen flex-col bg-background font-sans text-ink">
        <LandingHeader />
        <main class="flex-1">
            <slot />
        </main>
        <LandingFooter />
    </div>
</template>
