<script lang="ts" setup>
definePageMeta({ layout: "docs" });

const { $navigation: navigation, $files: files } = useNuxtApp();
</script>

<template>
  <nuxt-page />

  <ClientOnly>
    <LazyUContentSearch :files :navigation />
  </ClientOnly>
</template>
