<script setup lang="ts">
const route = useRoute()
const tag = route.params.slug as string
const appConfig = useAppConfig()

const title = `タグ: ${tag}`
const description = `"${tag}"タグが付いた記事一覧 - ${appConfig.site.name}`

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: appConfig.site.url + route.path },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ],
  link: [
    { rel: 'canonical', href: appConfig.site.url + route.path },
  ],
})

defineOgImageComponent('OgImageDefault', {
  path: route.path,
  title,
  description,
  width: 600,
  height: 315,
})
</script>

<template>
  <CombinationArticleList :tag="tag" />
</template>
