<script setup lang="ts">
/* 
 * SiteSidebar.vue
 * サイトのサイドバーコンポーネント
 * 
 * - タグ一覧
 * - 管理者情報（PersonCard）
 */
const articles = await queryCollection('articles').all()
const allTags = computed(() => {
  const tags = new Set<string>()
  articles.forEach(article => {
    article.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const person = await queryCollection('people').where('name', '=', 'いそしぎ').first()
</script>

<template>
  <aside>
    <section>
      <h2>タグ一覧</h2>
      <ul>
        <li v-for="tag in allTags" :key="tag">
          <TagButton :tag="tag" />
        </li>
      </ul>
    </section>
    <section>
      <h2>管理者</h2>
      <PersonCard
        v-if="person"
        :name="person.name"
        :bio="person.bio"
        :contacts="person.contacts"
      />
    </section>
  </aside>
</template>
