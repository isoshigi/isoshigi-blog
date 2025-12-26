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
    <NuxtLink :to="path">{{ props.title }}</NuxtLink>
    <p>{{ description }}</p>
    <time>{{ date }}</time>
    <ul>
      <li v-for="tag in tags" :key="tag">
        <TagButton :tag="tag" />
      </li>
    </ul>
    <p>{{ author }}</p>
  </BaseCard>
</template>
