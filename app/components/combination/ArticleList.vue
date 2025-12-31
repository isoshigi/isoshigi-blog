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

const { data: articles } = await useAsyncData('articles-list', () => queryCollection('articles').order('date', 'DESC').all())
if (articles.value && articles.value.length === 0) {
  throw new Error('articles not found')
}

const filteredArticles = computed(() => {
  if (!articles.value) return []
  if (!props.tag) return articles.value
  return articles.value.filter(article => article.tags.includes(props.tag!))
})
</script>

<template>
  <section class="space-y-12">
    <h1 class="font-display text-2xl md:text-4xl font-bold text-white">
      {{ tag ? `// ${tag}` : '// LATEST_MEMORANDUMS' }}
    </h1>
    <div class="space-y-8">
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
    </div>
  </section>
</template>
