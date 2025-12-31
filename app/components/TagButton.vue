<script setup lang="ts">
interface TagButtonProps {
  tag: string
}

const props = defineProps<TagButtonProps>()
</script>

<template>
  <NuxtLink :to="`/tags/${tag}`" class="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm text-neon-lime hover:bg-neon-lime/10 border-l border-transparent hover:border-neon-lime transition-all duration-300">
    <slot>{{ tag }}</slot>
  </NuxtLink>
</template>
