<script setup lang="ts">
/* 
 * BaseCard.vue
 * カード状のコンポーネントのベース
 */
</script>

<template>
  <div class="bg-base-panel border border-white/10 p-1 relative overflow-hidden group">
    <div class="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-neon-lime"></div>
    <div class="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-neon-lime"></div>
    <div class="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-neon-lime"></div>
    <div class="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-neon-lime"></div>

    <div class="bg-base-green p-6 relative z-10">
      <slot />
    </div>
  </div>
</template>
