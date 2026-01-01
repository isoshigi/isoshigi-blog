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

const { data: articleData } = await useAsyncData(props.path, () => queryCollection('articles').path(props.path).first())
if (!articleData.value) {
  throw new Error(`Article not found: ${props.path}`)
}
const { data: person } = await useAsyncData(
  `author-${articleData.value.author}`,
  () => queryCollection('people').where('name', '=', articleData.value?.author).first()
)
if (!person.value) {
  throw new Error(`Author not found: ${articleData.value.author}`)
}

const article = articleData.value

const appConfig = useAppConfig()
const shareUrl = computed(() => {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(appConfig.site.url + article.path)}`
})

// Provide share URL and title to be used in header
provide('shareUrl', shareUrl)
provide('articleTitle', article.title)
</script>

<template>
  <main class="space-y-8">
    <div class="font-mono text-sm text-accent-orange mb-4 uppercase tracking-wide flex items-center justify-center gap-2">
      <Icon name="i-lucide-file-text" class="w-4 h-4" />
      Article
    </div>
    <ArticleCard
      :path="article.path"
      :title="article.title"
      :description="article.description"
      :date="article.date"
      :tags="article.tags"
      :author="article.author"
    />

    <ContentRenderer :value="article" class="prose prose-invert max-w-none w-full" />

    <div class="pt-8 border-t border-white/10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
          <div class="font-mono text-sm text-accent-orange mb-4 uppercase tracking-wide flex items-center justify-center gap-2">
            <Icon name="i-lucide-pen-tool" class="w-4 h-4" />
            Author
          </div>
          <PersonCard
            v-if="person"
            :name="person.name"
            :role="person.role"
            :bio="person.bio"
            :contacts="person.contacts"
          />
        </div>
        <div>
          <div class="font-mono text-sm text-accent-orange mb-4 uppercase tracking-wide flex items-center justify-center gap-2">
            <Icon name="i-lucide-message-circle" class="w-4 h-4" />
            Feedback
          </div>
          <FeedbackCard :share-url="shareUrl" :article-title="article.title" />
        </div>
      </div>
    </div>
  </main>
</template>
