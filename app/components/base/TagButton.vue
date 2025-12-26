<script setup lang="ts">
interface TagButtonProps {
  tag: string
}

const props = defineProps<TagButtonProps>()
</script>

<template>
  <BaseButton>
    <NuxtLink :to="`/tags/${tag}`">{{ tag }}</NuxtLink>
  </BaseButton>
</template>
