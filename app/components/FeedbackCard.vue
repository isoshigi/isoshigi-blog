<script setup lang="ts">
interface FeedbackCardProps {
  shareUrl: string
  articleTitle: string
}

defineProps<FeedbackCardProps>()
</script>

<template>
  <BaseCard class="text-center">
    <div class="font-mono text-xs text-accent-orange mb-2">
      feedback
    </div>
    <p class="text-sm text-text-dim leading-relaxed mb-4">
      この記事を読んで感じたことをシェアしてください
    </p>
    <a
      :href="shareUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-2 px-4 py-2 font-mono text-sm text-neon-lime hover:bg-neon-lime/10 border-l border-transparent hover:border-neon-lime transition-all duration-300"
    >
      <Icon name="i-lucide-share-2" class="w-4 h-4" />
      SHARE_MEMORANDOM
    </a>
  </BaseCard>
</template>
