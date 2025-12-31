<script setup lang="ts">
interface ArchivesCardProps {
  tags: string[]
  articles: any[]
}

const props = defineProps<ArchivesCardProps>()
</script>

<template>
  <h2 class="font-display text-accent-orange text-sm mb-4 flex items-center justify-center gap-2">
    <Icon name="i-lucide-folder-open" class="w-4 h-4" />
    ARCHIVES
  </h2>
  <BaseCard>
    <ul class="space-y-1 font-mono text-sm">
      <li v-for="tag in tags" :key="tag">
        <NuxtLink :to="`/tags/${tag}`" class="block py-2 px-3 text-gray-400 hover:bg-neon-lime/20 hover:text-neon-lime transition-all flex justify-between border-b border-white/5">
          <span>> {{ tag }}</span>
          <span class="opacity-50">{{ articles?.filter(a => a.tags.includes(tag)).length ?? 0 }}</span>
        </NuxtLink>
      </li>
    </ul>
  </BaseCard>
</template>
