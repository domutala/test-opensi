<script setup lang="ts">
import { findPageHeadline } from "@nuxt/content/utils";
import type { Collections } from "@nuxt/content";

definePageMeta({ layout: "docs" });

const route = useRoute();
const { $navigation: navigation } = useNuxtApp();

// const locale = defineModel<string>("locale", { required: true });
const { locale } = useI18n();
const { toc } = useAppConfig();

const { data: page, status } = await useAsyncData(
  route.path,
  async () => {
    const collection = ("docs_" + locale.value) as keyof Collections;
    const content = await queryCollection(collection).path(route.path).first();

    return content;
  },
  { watch: [locale] }
);

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Page not found",
    fatal: true,
  });
}

const { data: surround } = await useAsyncData(
  `${route.path}-surround`,
  async () => {
    const collection = ("docs_" + locale.value) as keyof Collections;

    const surround = queryCollectionItemSurroundings(collection, route.path, {
      fields: ["description"],
    });

    return surround;
  },
  { watch: [locale] }
);

const headline = computed(() =>
  findPageHeadline(navigation?.value, page.value?.path)
);

defineOgImageComponent("Docs", {
  headline: headline.value,
});

const links = computed(() => {
  const links = [];
  if (toc?.bottom?.edit) {
    links.push({
      icon: "i-lucide-external-link",
      label: "Edit this page",
      to: `${toc.bottom.edit}/${page?.value?.stem}.${page?.value?.extension}`,
      target: "_blank",
    });
  }

  return [...links, ...(toc?.bottom?.links || [])].filter(Boolean);
});
</script>

<template>
  <template v-if="status === 'pending'">pendind</template>
  <UPage
    v-else-if="page"
    :ui="{ right: '-mx-0 sm:-mx-0 top-0 max-h-screen' }"
    class="ui-doc-body"
  >
    <u-container class="max-w-200 mx-auto py-5">
      <UPageHeader :title="page.title" :description="page.description">
        <template #links>
          <UButton
            v-for="(link, index) in page.links"
            :key="index"
            v-bind="link"
          />

          <PageHeaderLinks />
        </template>
      </UPageHeader>

      <UPageBody>
        <Soon v-if="!page.body.value.length" />
        <ContentRenderer v-else-if="page" :value="page" />

        <USeparator v-if="surround?.length" />

        <UContentSurround
          :surround="surround"
          :ui="{ link: 'py-5 px-5 border-0' }"
        />
      </UPageBody>
    </u-container>

    <template v-if="page?.body?.toc?.links?.length" #right>
      <UContentToc
        :title="toc?.title"
        :links="page.body?.toc?.links"
        :ui="{ indicator: 'ms-1', content: '[&>ul]:ms-1' }"
        highlight
      >
        <template #leading>
          <u-icon name="i-lucide-text" class="size-5.5" />
        </template>

        <template v-if="toc?.bottom" #bottom>
          <div
            class="hidden lg:block space-y-6"
            :class="{ 'mt-6!': page.body?.toc?.links?.length }"
          >
            <USeparator v-if="page.body?.toc?.links?.length" type="dashed" />

            <UPageLinks :title="toc.bottom.title" :links="links" />
          </div>
        </template>
      </UContentToc>
    </template>
  </UPage>
</template>

<style lang="scss">
.ui-doc-body {
  @media (width >= 64rem) {
    --ui-header-height: 0;
  }
}
</style>
