<script setup lang="ts">
const route = useRoute()
const path = `/articles/${route.params.yyyy}/${route.params.mm}/${route.params.dd}/${route.params.slug}`
const appConfig = useAppConfig()

const { data: article } = await useAsyncData(path, () => queryCollection('articles').path(path).first())

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

useHead({
  title: article.value.title,
  meta: [
    { name: 'description', content: article.value.description },
    { property: 'og:title', content: article.value.title },
    { property: 'og:description', content: article.value.description },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: appConfig.site.url + route.path },
    { property: 'og:site_name', content: appConfig.site.name },
    { property: 'article:author', content: article.value.author },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: article.value.title },
    { name: 'twitter:description', content: article.value.description },
  ],
  link: [
    { rel: 'canonical', href: appConfig.site.url + route.path },
  ],
})

defineOgImageComponent('OgImageDefault', {
  path,
  title: article.value.title,
  description: article.value.description,
  date: article.value.date,
  tags: article.value.tags,
  author: article.value.author,
  width: 600,
  height: 315,
})
</script>

<template>
  <CombinationArticleMainContents :path="path" />
</template>