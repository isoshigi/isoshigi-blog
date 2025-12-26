<script setup lang="ts">
const route = useRoute()
const tag = route.params.slug as string
</script>

<template>
  <CombinationArticleList :tag="tag" />
</template>
