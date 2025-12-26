<script setup lang="ts">
/* 
 * ArticleMainContents.vue
 * 記事のメインコンテンツコンポーネント
 * 
 * - 記事概要（ArticleCard）
 * - 記事本文
 * - 著者情報（PersonCard）
 * - Xシェアボタン
 */
const props = defineProps<{
  path: string
}>()

const article = await queryCollection('articles').path(props.path).first()
if (article === null) {
  throw new Error(`Article not found: ${props.path}`)
}
const person = await queryCollection('people').where('name', '=', article.author).first()
if (person === null) {
  throw new Error(`Author not found: ${article.author}`)
}

const shareUrl = computed(() => {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent('https://blog.isoshigi.dev' + article.path)}`
})
</script>

<template>
  <main>
    <ArticleCard
      :path="article.path"
      :title="article.title"
      :description="article.description"
      :date="article.date"
      :tags="article.tags"
      :author="article.author"
    />
    <ContentRenderer :value="article" />
    <PersonCard
      v-if="person"
      :name="person.name"
      :bio="person.bio"
      :contacts="person.contacts"
    />
    <BaseButton>
      <a :href="shareUrl" target="_blank" rel="noopener noreferrer">Xでシェア</a>
    </BaseButton>
  </main>
</template>
