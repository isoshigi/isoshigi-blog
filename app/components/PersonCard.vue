<script setup lang="ts">
/* 
 * PersonCard.vue
 * 人物のカードコンポーネント
 * 
 * - 名前
 * - 写真（リンク）
 * - 簡単な紹介文
 * - SNSリンク
 */
interface PersonCardProps {
  name: string
  bio: string
  contacts: Array<{
    site: string
    url: string
  }>
}

const props = defineProps<PersonCardProps>()
</script>

<template>
  <BaseCard>
    <h2>{{ name }}</h2>
    <p>{{ bio }}</p>
    <ul>
      <li v-for="contact in contacts" :key="contact.site">
        <BaseButton>
          <a :href="contact.url" target="_blank" rel="noopener noreferrer">
            {{ contact.site }}
          </a>
        </BaseButton>
      </li>
    </ul>
  </BaseCard>
</template>
