<script setup lang="ts">
const appConfig = useAppConfig()
const route = useRoute()

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | ${appConfig.site.name}` : appConfig.site.title
  },
  htmlAttrs: {
    lang: appConfig.site.locale,
  },
  meta: [
    { name: 'description', content: appConfig.site.description },
    { property: 'og:title', content: appConfig.site.name },
    { property: 'og:description', content: appConfig.site.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: appConfig.site.url + route.path },
    { property: 'og:site_name', content: appConfig.site.name },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: appConfig.site.name },
    { name: 'twitter:description', content: appConfig.site.description },
    { name: 'twitter:site', content: appConfig.site.twitterHandle },
    { name: 'twitter:creator', content: appConfig.site.twitterHandle },
  ],
  link: [
    { rel: 'canonical', href: appConfig.site.url + route.path },
  ],
})
</script>

<template>
  <div class="font-body relative min-h-screen overflow-x-clip flex flex-col">
    <div class="fixed top-0 left-0 w-full h-full scanlines pointer-events-none z-50"></div>
    <NuxtRouteAnnouncer />
    <SiteHeader />
    <div class="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-1 whitespace-pre-line">
      <main class="lg:col-span-9">
        <NuxtPage />
      </main>
      <aside class="lg:col-span-3 lg:sticky lg:top-[108px] h-fit">
        <CombinationSiteSidebar />
      </aside>
    </div>
    <SiteFooter />
  </div>
</template>
