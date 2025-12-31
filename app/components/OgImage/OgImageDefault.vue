<script setup lang="ts">
interface Props {
  path: string
  title: string
  description: string
  date?: string
  tags?: string[]
  author?: string
}

withDefaults(defineProps<Props>(), {
  path: '',
  title: '',
  description: '',
  date: undefined,
  tags: undefined,
  author: undefined,
})
</script>

<template>
  <div class="bg-base-green p-12 relative w-full h-full">
    <div class="text-center">
      <div class="font-mono text-xl text-accent-orange mb-5">
        {{ path.replace(/^\//, '') }}
      </div>
      <h3 class="font-display text-4xl text-white mb-6 text-neon-lime">
        {{ title }}
      </h3>
      <p class="font-body text-xl text-text-dim mb-8">
        {{ description }}
      </p>
      <div v-if="date || (tags && tags.length > 0) || author" class="text-lg font-mono text-gray-500 relative mt-8">
        <time v-if="date" class="block mb-4">{{ date }}</time>
        <div v-if="tags && tags.length > 0" class="text-neon-lime text-left">
          <span v-for="tag in tags" :key="tag" class="mr-4 px-4 py-3 border-l border-neon-lime">
            {{ tag }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
