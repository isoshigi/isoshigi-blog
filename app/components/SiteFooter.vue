<script setup lang="ts">
/* 
 * SiteFooter.vue
 * サイトのフッターコンポーネント
 * 
 * - コピーライト情報
 */
const appConfig = useAppConfig()
</script>

<template>
  <footer class="border-t border-white/10 bg-base-dark/90 relative mt-12">
    <div class="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <SiteLogo />

        <div class="text-xs text-white/20 font-mono">
          <p>&copy; {{ appConfig.site.copyrightYear }} {{ appConfig.site.name }}. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </div>

    <div class="h-1 w-full bg-gradient-to-r from-transparent via-neon-lime to-transparent opacity-50"></div>
  </footer>
</template>
