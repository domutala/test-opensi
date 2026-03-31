<script setup lang="ts">
const { header, seo } = useAppConfig();
const { $navigation, $files: files } = useNuxtApp();

useHead({
  meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
  link: [{ rel: "icon", href: "/favicon.ico" }],
  // htmlAttrs: { lang: locale.value },
});

useSeoMeta({
  titleTemplate: `%s - ${seo?.siteName}`,
  ogSiteName: seo?.siteName,
  twitterCard: "summary_large_image",
});

// const navigation = inject<Ref<ContentNavigationItem[]>>("navigation");
const navigation = computed(() => {
  const navigation = $navigation.value;
  return navigation;
});
</script>

<template>
  <UContainer class="max-w-full px-0 sm:px-0 lg:px-0 min-h-screen relative">
    <UPage class="min-h-screen" :ui="{ left: 'max-w-75' }">
      <template #left>
        <UPageAside
          :ui="{
            container: 'h-full flex flex-col',
            topBody: 'px-0 mx-0',
            topHeader: 'px-0 mx-0',
            topFooter: 'px-0 mx-0',
          }"
          class="ui-docs-aside lg:py-0 lg:px-0! lg:ms-0 border-r border-default lg:max-h-screen lg:top-0 bg- relative bg-linear-to-tr from-primary/5 to-default"
        >
          <template #top>
            <div class="h-(--ui-header-height) flex items-center px-5">
              <NuxtLink :to="'/'">
                <div class="text-2xl">
                  <span class="font-bold">Autocomplete</span>
                </div>
              </NuxtLink>
            </div>
          </template>

          <UContentNavigation
            highlight
            class="px-5"
            :navigation
            :collapsible="false"
          />

          <template #bottom>
            <div
              class="mt-auto sticky bottom-0 z-50 bg-default/0 backdrop-blur flex items-center px-4 py-3"
            >
              <div class="mx-auto"></div>
            </div>
          </template>
        </UPageAside>
      </template>

      <DocHeader class="lg:hidden" />
      <slot />
    </UPage>
  </UContainer>

  <AppFooter />

  <ClientOnly>
    <LazyUContentSearch :files :navigation />
  </ClientOnly>
</template>

<style lang="scss">
.ui-docs-aside {
  &::-webkit-scrollbar {
    width: 3px;
    transition: all 0.5s ease;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--ui-border);
  }

  &::-webkit-scrollbar-track {
    border-left: 1px solid var(--ui-border);
  }
}
</style>
