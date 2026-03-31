<script setup lang="ts">
const { uid, searchTerm, history } = useAutocomplete({
  uid: "077GCzhOiCn5ds4sds",

  history: [
    {
      id: "uvhwNq4rR8AQ",
      isHistory: true,
      label: "Sandro Circi",
      suffix: "sandros94",
      avatar: {
        src: "https://github.com/sandros94.png",
      },
    },
    {
      id: "53D9Cyu2YPxC",
      isHistory: true,
      label: "Daniel Roe",
      suffix: "danielroe",
      avatar: {
        src: "https://github.com/danielroe.png",
      },
    },
    {
      id: "TtlUpTblBNN2",
      isHistory: true,
      label: "Jakub Michálek",
      suffix: "J-Michalek",
      avatar: {
        src: "https://github.com/J-Michalek.png",
      },
    },
    {
      id: "Lk7AW7MIdaKW",
      isHistory: true,
      label: "Eugen Istoc",
      suffix: "genu",
      avatar: {
        src: "https://github.com/genu.png",
      },
    },
  ],

  async getItems(options) {
    const result = await $fetch<{
      hits: { id: number; title: string; poster_path?: string }[];
    }>(
      "https://ms-6e8611c7e696-106.sfo.meilisearch.io/indexes/movies-en-US/search",
      {
        query: { q: options.q, limit: 8 },
        signal: options.signal,
        headers: {
          authorization: `Bearer 6287312fd043d3fca95136cd40483a26154d37dc99aa2e79417f88794a80cd1c`,
        },
      }
    );

    const items = result.hits.map((v) => {
      return {
        ...v,
        label: v.title,
        potser: v.poster_path,
      };
    });

    return items as any;
  },
});

const open = ref(false);
const openModal = ref(false);

defineShortcuts({
  meta_k: {
    usingInput: true,
    handler: () => {
      open.value = false;
      openModal.value = true;
    },
  },
});
</script>

<template>
  <div class="py- h-screen overflow-hidden relative mx-auto">
    <div
      class="fixed top-0 right-5 z-30 flex items-center gap-3 py-3 px-5 border-t border-default"
    >
      <u-button
        to="/docs/introduction"
        icon="i-lucide-newspaper"
        color="neutral"
        variant="soft"
        class="rounded-full"
      >
        docs
      </u-button>
    </div>

    <div
      class="max-w-180 w-11/12 absolute left-1/2 bottom-1/2 -translate-x-1/2"
    >
      <div
        class="flex items-center justify-center gap-2 text-7xl font-semibold mb-5"
      >
        Open SI
      </div>

      <autocomplete-input
        v-model:open="open"
        :uid
        :class="{ 'rounded-3xl!': searchTerm }"
        :ui="{ base: 'shadow-lg ring ring-default' }"
        class="sm:hidden bg-muted rounded-full"
        hide-separator
        readonly
        @input-click="open = true"
      />
    </div>

    <div
      class="overflow-hidden max-w-180 w-11/12 absolute left-1/2 top-1/2 bottom-5 -translate-x-1/2 not-sm:hidden z-50"
    >
      <autocomplete
        class="sticky top-0 z-50"
        :ui="{ content: 'shadow-lg ring ring-default' }"
        :uid
      >
        <template #after>
          <div class="flex items-center h-12.5 group-focus-within:hidden">
            <u-kbd :value="'meta'" />
            <u-kbd :value="'k'" />
          </div>
        </template>
      </autocomplete>
    </div>

    <div
      v-if="open"
      class="overflow-hidden w-full fixed inset-0 bg-muted sm:hidden z-50"
    >
      <autocomplete
        v-model:open="open"
        :uid
        :ui="{ content: 'm-0' }"
        :on-select="
          () => {
            open = false;
          }
        "
        class="rounded-none"
        autofocus
        not-click-outside
      >
      </autocomplete>
    </div>

    <u-modal
      v-model:open="openModal"
      :ui="{ content: 'max-w-4xl rounded-3xl' }"
    >
      <template #content>
        <Autocomplete
          v-if="openModal"
          :uid
          :on-select="
            () => {
              openModal = false;
            }
          "
          :ui="{
            content: 'm-0 bg-transparent',
            input: { separator: 'mx-0 border-b-0' },
          }"
          autofocus
          not-click-outside
          always-open
        />
      </template>
    </u-modal>
  </div>

  <AppFooter
    class="fixed bottom-0 w-full z-30 bg-accented/35 dark:bg-accented/10"
  />
</template>
