<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<template>
  <div class="flex items-center space-x-4">
    <div class="w-10 h-10 bg-accent-orange flex items-center justify-center cut-corner shadow-neon-orange">
      <Icon name="i-lucide-code-xml" class="text-black w-6 h-6" />
    </div>
    <div>
      <h1 class="font-display text-2xl font-bold tracking-wider text-white">{{ appConfig.site.name }}</h1>
      <div class="text-[10px] font-mono text-neon-lime/70 tracking-[0.2em] uppercase">{{ appConfig.site.slogan }} // {{ appConfig.site.version }}</div>
    </div>
  </div>
</template>
