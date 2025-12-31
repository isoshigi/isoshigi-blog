<script setup lang="ts">
/* 
 * ArticleCard.vue
 * 記事のカードコンポーネント
 * 
 * - タイトル
 * - 作成日
 * - タグ
 * - 概要
 * - 著者名
 */
interface ArticleCardProps {
  path: string
  title: string
  description: string
  date: string
  tags: string[]
  author: string
}

const props = defineProps<ArticleCardProps>()
</script>

<template>
  <BaseCard>
    <div class="cursor-pointer group" @click="navigateTo(path)">
      <div class="text-center">
        <div class="font-mono text-xs text-accent-orange mb-2">
          {{ path.replace(/^\//, '') }}
        </div>
        <h3 class="font-display text-lg text-white mb-3 group-hover:text-neon-lime transition-colors">
          {{ title }}
        </h3>
        <p class="text-sm text-text-dim mb-4 line-clamp-3">
          {{ description }}
        </p>
      </div>
      <div class="flex justify-between items-center text-xs font-mono text-gray-500">
        <time>{{ date }}</time>
        <div class="flex flex-wrap gap-2">
          <TagButton v-for="tag in tags" :key="tag" :tag="tag" @click.stop />
        </div>
        <span class="group-hover:translate-x-1 transition-transform text-neon-lime">>>></span>
      </div>
    </div>
  </BaseCard>
</template>
