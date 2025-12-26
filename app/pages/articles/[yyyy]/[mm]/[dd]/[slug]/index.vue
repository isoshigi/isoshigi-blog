<script setup lang="ts">
const route = useRoute()
const path = `/articles/${route.params.yyyy}/${route.params.mm}/${route.params.dd}/${route.params.slug}`
</script>

<template>
  <CombinationArticleMainContents :path="path" />
</template>