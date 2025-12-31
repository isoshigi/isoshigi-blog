<script setup lang="ts">
/* 
 * SiteSidebar.vue
 * サイトのサイドバーコンポーネント
 * 
 * - タグ一覧
 * - 管理者情報（PersonCard）
 */
 const appConfig = useAppConfig()
 const { data: articles } = await useAsyncData('sidebar-articles', () => queryCollection('articles').all())
 const allTags = computed(() => {
    if (!articles.value) return []
    const tags = new Set<string>()
    articles.value.forEach(article => {
      article.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags)
  })

  const { data: person } = await useAsyncData(
    'sidebar-person',
    () => queryCollection('people').where('name', '=', appConfig.site.author).first()
  )
</script>

<template>
  <aside class="space-y-8">
    <ArchivesCard :tags="allTags" :articles="articles ?? []" />
    <section>
      <div class="font-mono text-sm text-accent-orange mb-4 uppercase tracking-wide flex items-center justify-center gap-2">
        <Icon name="i-lucide-shield" class="w-4 h-4" />
        Administrator
      </div>
      <PersonCard
        v-if="person"
        :name="person.name"
        :role="person.role"
        :bio="person.bio"
        :contacts="person.contacts"
      />
    </section>
  </aside>
</template>
