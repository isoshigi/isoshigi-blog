<script setup lang="ts">
const appConfig = useAppConfig()
const route = useRoute()

const isArticlePage = computed(() => route.path.startsWith('/articles/'))

const shareUrl = computed(() => {
  const url = appConfig.site.url + route.path
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(url)}&url=${encodeURIComponent(url)}`
})
</script>

<template>
  <header class="sticky top-0 z-40 bg-base-dark/90 backdrop-blur-md border-b border-white/10">
    <div class="h-1 w-full bg-gradient-to-r from-transparent via-neon-lime to-transparent opacity-50"></div>
    <div class="container mx-auto px-4 py-3 flex justify-between items-center">
      <SiteLogo />

      <nav class="hidden md:flex items-center space-x-1">
        <NavButton to="/">HOME</NavButton>
        <NavButton v-if="shareUrl" :href="shareUrl" target="_blank">
          <Icon name="i-lucide-share-2" class="w-4 h-4" />
          SHARE_MEMORANDUM
        </NavButton>
      </nav>

      <nav class="flex md:hidden items-center space-x-1">
        <NavButton to="/">HOME</NavButton>
        <NavButton v-if="shareUrl" :href="shareUrl" target="_blank">
          <Icon name="i-lucide-share-2" class="w-4 h-4" />
          SHARE
        </NavButton>
      </nav>
    </div>
  </header>
</template>
