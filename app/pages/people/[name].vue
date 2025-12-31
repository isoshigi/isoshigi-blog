<script setup lang="ts">
const route = useRoute()
const name = route.params.name as string
const appConfig = useAppConfig()

const { data: personData } = await useAsyncData(route.path, () => queryCollection('people').where(`name`, `=`, name).first())
if (!personData.value) {
  throw new Error(`person not found: ${name}`)
}

const person = personData.value

const title = `${person.name} - PROFILE`
const description = `${person.role} | ${person.bio} - ${appConfig.site.name}`

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'profile' },
    { property: 'og:url', content: appConfig.site.url + route.path },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ],
  link: [
    { rel: 'canonical', href: appConfig.site.url + route.path },
  ],
})

defineOgImageComponent('OgImageDefault', {
  path: route.path,
  title,
  description,
  width: 600,
  height: 315,
})
</script>

<template>
  <section class="space-y-12">
    <h1 class="font-display text-2xl md:text-4xl font-bold text-white">
      // PROFILE
    </h1>
    <PersonCard
      :name="person.name"
      :role="person.role"
      :bio="person.bio"
      :contacts="person.contacts"
      :certifications="person.certifications"
    />
  </section>
</template>
