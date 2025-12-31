<script setup lang="ts">
const appConfig = useAppConfig()

const title = appConfig.site.title
const description = appConfig.site.description

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: appConfig.site.url },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ],
  link: [
    { rel: 'canonical', href: appConfig.site.url },
  ],
})

defineOgImageComponent('OgImageDefault', {
  path: '/',
  title,
  description,
  width: 600,
  height: 315,
})
</script>

<template>
  <CombinationArticleList />
</template>
