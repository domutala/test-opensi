<script setup lang="ts">
import { tv } from "@nuxt/ui/utils/tv";
import { input } from "../types/theme";
import _ from "lodash";

const emit = defineEmits<(e: "inputClick", event: PointerEvent) => void>();

const props = defineProps<{
  uid: string;
  index?: string;
  hideSeparator?: boolean;
  readonly?: boolean;
  autofocus?: boolean;
  ui?: Partial<typeof input>;
}>();

const { searchTerm, open, maskSearchTerm } = useAutocomplete({
  uid: props.uid,
  index: props.index,
});

// const open = defineModel<boolean>("open", { default: false });

const ui = computed(() => {
  const ui = _.cloneDeep<typeof input>(input);
  _.unset(ui, "input");

  return tv({ extend: tv({ slots: ui }) })();
});

const uiProp = computed(() => {
  const ui = _.cloneDeep<typeof input>((props.ui as any) ?? {});
  return ui;
});

function onFocus() {
  if (maskSearchTerm.value) {
    searchTerm.value = maskSearchTerm.value;
    maskSearchTerm.value = "";
  }

  open.value = true;
}
</script>

<template>
  <div :class="[ui.base({ class: uiProp?.base })]">
    <div class="min-h-12.5 relative flex group">
      <template v-if="$slots.before">
        <div class="pr-3"></div>
        <slot name="before" />
      </template>
      <div v-else>
        <div class="w-13 flex justify-center items-center h-12.5">
          <u-icon name="i-lucide-search" class="opacity-50 size-6" />
        </div>
      </div>

      <u-textarea
        v-model="searchTerm"
        type="search"
        class="outline-0 text-[16px] w-full"
        autocomplete="off"
        autocapitalize="off"
        aria-autocomplete="both"
        aria-expanded="true"
        :autoresize="true"
        :rows="1"
        :ui="{ base: 'bg-transparent ring-0! py-2' }"
        :readonly
        :autofocus
        @focus="onFocus"
        @click="(e: any) => emit('inputClick', e)"
      >
      </u-textarea>

      <div
        v-if="searchTerm && !readonly"
        class="justify-center items-center h-12.5 group-focus-within:flex hidden"
      >
        <u-tooltip :text="'Effacer'" :content="{ sideOffset: 0 }">
          <u-button
            size="md"
            variant="ghost"
            icon="i-lucide-x"
            color="neutral"
            class="cursor-pointer"
            square
            @click="searchTerm = ''"
          />
        </u-tooltip>
      </div>

      <slot name="after" />
      <div class="pr-3"></div>
    </div>

    <div
      v-if="!hideSeparator"
      class="separator"
      :class="[
        { 'hidden bg-primary': !open },
        ui.separator({ class: uiProp?.separator }),
      ]"
    ></div>
  </div>
</template>

<style lang="scss" scoped>
textarea {
  &::-webkit-scrollbar {
    width: 0px;
    transition: all 0.5s ease;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--ui-border);
  }
}
</style>
