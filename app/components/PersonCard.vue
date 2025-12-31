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
  role: string
  bio: string
  contacts: Array<{
    site: string
    url: string
  }>
  certifications?: Array<{
    name: string
    date: string
  }>
}

const props = defineProps<PersonCardProps>()

const imagePath = computed(() => `/people/${props.name}.png`)
const imageLoaded = ref(false)
const imageError = ref(false)

const getIcon = (site: string) => {
  switch (site.toLowerCase()) {
    case 'github':
      return 'i-lucide-github'
    case 'x':
    case 'twitter':
      return 'i-lucide-twitter'
    default:
      return 'i-lucide-link'
  }
}
</script>

<template>
  <BaseCard class="text-center">
    <div class="cursor-pointer group" @click="navigateTo('/people/' + name)">
      <div class="font-mono text-xs text-accent-orange mb-2">
        {{ `people/${name}` }}
      </div>
      <div class="w-24 h-24 mx-auto mb-4 relative">
      <div class="absolute inset-0 rounded-full border-2 border-neon-lime border-dashed animate-spin-slow" style="animation-duration: 10s;"></div>
      <div class="w-full h-full rounded-full bg-base-dark flex items-center justify-center border-2 border-base-dark overflow-hidden">
        <img
          v-if="!imageError"
          :src="imagePath"
          :alt="name"
          class="w-full h-full object-cover"
          @load="imageLoaded = true"
          @error="imageError = true"
        />
        <Icon v-else name="i-lucide-user" class="w-12 h-12 text-neon-lime" />
      </div>
      <div class="absolute bottom-0 right-0 w-6 h-6 bg-accent-orange rounded-full flex items-center justify-center border-2 border-base-dark">
        <Icon name="i-lucide-star" class="w-3 h-3 text-black" />
      </div>
    </div>
    <h3 class="font-display text-white text-lg tracking-wide">{{ name }}</h3>
    <p class="font-mono text-neon-lime text-xs mb-4">{{ role }}</p>
    <p class="text-sm text-text-dim leading-relaxed mb-6">
      {{ bio }}
    </p>
    <div v-if="certifications && certifications.length > 0" class="mb-6">
      <h4 class="font-mono text-accent-orange text-xs mb-3">CERTIFICATIONS</h4>
      <ul class="space-y-2">
        <li
          v-for="cert in certifications"
          :key="cert.name"
          class="flex justify-between items-center text-sm text-white/70"
        >
          <span>{{ cert.name }}</span>
          <span class="text-xs text-text-dim">{{ cert.date }}</span>
        </li>
      </ul>
    </div>
    <div class="flex justify-center gap-3">
      <a
        v-for="contact in contacts"
        :key="contact.site"
        :href="contact.url"
        target="_blank"
        rel="noopener noreferrer"
        @click.stop
        class="text-white/50 hover:text-accent-orange transition-colors"
      >
        <Icon :name="getIcon(contact.site)" class="w-5 h-5" />
      </a>
    </div>
    </div>
  </BaseCard>
</template>
