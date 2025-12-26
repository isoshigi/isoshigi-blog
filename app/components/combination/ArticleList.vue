<script setup lang="ts">
/* 
 * ArticleList.vue
 * 記事一覧コンポーネント
 * 
 * - タグ別記事一覧の場合はタグ名表示、indexページの場合は「最新記事」表示
 * - 記事カード一覧（ArticleCard）
 */
const props = defineProps<{
  tag?: string
}>()

const articles = await queryCollection('articles').order('date', 'DESC').all()
if (articles.length === 0) {
  throw new Error('articles not found')
}

const filteredArticles = computed(() => {
  if (!props.tag) return articles
  return articles.filter(article => article.tags.includes(props.tag!))
})
</script>

<template>
  <section>
    <h1>{{ tag ? `${tag}の記事` : '最新記事' }}</h1>
    <ArticleCard
      v-for="article in filteredArticles"
      :key="article.path"
      :path="article.path"
      :title="article.title"
      :description="article.description"
      :date="article.date"
      :tags="article.tags"
      :author="article.author"
    />
  </section>
</template>
