<script setup lang="ts">
interface NavButtonProps {
  to?: string
  href?: string
  target?: string
}

const props = defineProps<NavButtonProps>()
</script>

<template>
  <NuxtLink v-if="to" :to="to" class="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm text-neon-lime hover:bg-neon-lime/10 border-l border-transparent hover:border-neon-lime transition-all duration-300">
    <slot />
  </NuxtLink>
  <a v-else :href="href" :target="target" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm text-neon-lime hover:bg-neon-lime/10 border-l border-transparent hover:border-neon-lime transition-all duration-300">
    <slot />
  </a>
</template>
