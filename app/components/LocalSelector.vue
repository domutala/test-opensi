<script setup lang="ts">
import * as ulocales from "@nuxt/ui/locale";

const { locale, locales: $locales, setLocale } = useI18n();

const locales = computed(() => {
  return Object.values(ulocales).filter((lo) =>
    $locales.value.map((l) => l.code).includes(lo.code as "fr")
  );
});

watch(locale, () => {
  setLocale(locale.value);
});
</script>

<template>
  <ULocaleSelect v-model="locale" :locales variant="soft" trailing-icon="" />
</template>
