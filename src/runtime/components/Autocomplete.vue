<script setup lang="ts">
import { tv } from "@nuxt/ui/utils/tv";
import { content, input } from "../types/theme";
import type { Item } from "../types";
import { omit } from "@nuxt/ui/utils";
import AutocomplteInput from "./Input.vue";
import _ from "lodash";

const slots = defineSlots();
const getProxySlots = () => omit(slots, ["default"]);

const props = defineProps<{
  uid: string;

  hideSeparator?: boolean;
  readonly?: boolean;
  autofocus?: boolean;

  alwaysOpen?: boolean;
  notClickOutside?: boolean;
  ui?: Partial<typeof content & { input: Partial<typeof input> }>;

  onSelect?(r: Item): void;
}>();

const ui = computed(() => {
  const ui = _.cloneDeep<Omit<typeof content, "input">>(content);
  _.unset(ui, "input");

  return tv({ extend: tv({ slots: ui }) })();
});

const uiProp = computed(() => {
  const ui = _.cloneDeep<Omit<typeof content, "input">>(
    (props?.ui as any) || {}
  );
  _.unset(ui, "input");

  return ui;
});

const el = useTemplateRef("el");
const _open = defineModel<boolean>("open", { default: false });

const { searchTerm, results, currentItem, setCurrentItem, goto, open, index } =
  useAutocomplete({
    el,
    uid: props.uid,
    alwaysOpen: props.alwaysOpen,
    notClickOutside: props.notClickOutside,
    open: _open,
    onSelect(item) {
      props.onSelect?.(item);
    },
  });

onMounted(() => {
  if (props.alwaysOpen) open.value = true;
});
</script>

<template>
  <div
    ref="el"
    class="max-h-full overflow-hidden flex flex-1 flex-col"
    :class="{
      'sm:rounded-3xl': searchTerm,
      'rounded-3xl': open,
      'rounded-full': !open,
    }"
  >
    <slot name="top" />

    <div
      role="combobox"
      aria-haspopup="listbox"
      class="content rounded-[inherit] overflow-auto flex flex-col"
      :class="[ui.content({ class: uiProp?.content })]"
    >
      <slot name="input" />
      <AutocomplteInput
        v-if="!$slots.input"
        v-bind="props"
        class="sticky top-0 z-50 bg-inherit"
        :ui="props.ui?.input"
        :index
        :hide-separator="!results.length && !searchTerm"
        :aria-activedescendant="
          currentItem ? uid + '-' + currentItem.id : undefined
        "
      >
        <template v-for="(_, name) in getProxySlots()" #[name]="slotData">
          <slot :name="name" v-bind="slotData" />
        </template>
      </AutocomplteInput>

      <slot name="dropdown" :results />
      <div v-if="!$slots.dropdown" class="dropdown" :class="{ hidden: !open }">
        <div
          v-for="item in results"
          :key="item.id"
          :data-item="item.id"
          :aria-selected="currentItem?.id === item.id"
          :id="uid + '-' + item.id"
          :class="{ 'bg-accented/50': currentItem?.id === item.id }"
          class="px-5 py-0.5 hover:bg-accented/50 cursor-pointer flex items-center gap-2"
          @click="
            setCurrentItem(item.id);
            goto(item.label!);
          "
          @mouseover="setCurrentItem(item.id)"
        >
          <div class="size-10 flex items-center justify-center">
            <UAvatar v-if="item.potser" :src="item.potser" class="rounded-lg" />

            <u-icon v-else-if="item.isHistory" name="i-ic-baseline-history" />
            <u-icon v-else name="i-ic-sharp-search" />
          </div>

          {{ item.label }}
        </div>

        <div
          v-if="searchTerm && !results.length"
          class="p-5 text-center py-16 opacity-50"
        >
          Aucun résultat trouvé.
        </div>

        <slot name="content-bottom" />
      </div>
    </div>

    <slot name="bottom" />
  </div>
</template>

<style lang="scss" scoped>
.content {
  &::-webkit-scrollbar {
    width: 0px;
    transition: all 0.5s ease;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--ui-border);
  }
}
</style>
