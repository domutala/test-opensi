import { onClickOutside, onKeyDown, useStorage } from "@vueuse/core";
import type { AutocompleteReturnState, Item, Options } from "../types";
import type { ShallowRef } from "vue";
import _ from "lodash";

const states = new Map<string, AutocompleteReturnState>();
const subStates = new Map<string, { open: ShallowRef<boolean> }>();

function normalizeString(value: string): string {
  return _.chain(value)
    .toLower()
    .deburr()
    .replace(/[^a-z0-9]/g, "")
    .value();
}

function getState({
  uid,
  history: _history,
  onInit,
  getItems,
}: Omit<Options, "uid"> & { uid: string }) {
  const state = states.get(uid);

  if (!state) {
    const debouncedGetDatas = _.debounce(async () => {
      await getDatas();
    }, 300);

    const _searchTerm = ref<string>();
    const searchTerm = computed({
      get: () => _searchTerm.value,
      set(val?: string) {
        val ??= "";
        _searchTerm.value = val.replace(/^temp\:/, "");

        if (!val.startsWith("temp:")) {
          // Si la recherche est courte (ex: < 2 caractères), on peut décider
          // d'afficher l'historique immédiatement sans debounce
          if (_searchTerm.value.length < 2) getDatas();
          else debouncedGetDatas();
        }
      },
    });

    const results = ref<Item[]>([]);
    const onSelects = ref<((r: Item) => void)[]>([]);
    const controller = ref<AbortController>();

    const history = useStorage<Item[]>(
      `${uid}-history`,
      _history ?? [],
      undefined,
      {
        deep: true,
        serializer: {
          read: (v) => JSON.parse(v || "[]"),
          write: (v) => {
            v = _.uniqBy(v, "id").slice(0, 8);
            return JSON.stringify(v);
          },
        },
      }
    );

    getDatas();
    async function getDatas() {
      let _results: Item[] = [];

      if (!searchTerm.value) {
        _results = history.value as any;
      } else {
        // @ts-ignore
        _results = history.value.filter((item) => {
          if (!item.label) return false;

          return normalizeString(item.label).includes(
            normalizeString(searchTerm.value!)
          );
        }) as Item[];

        if (getItems) {
          try {
            // currentItem.value = undefined;
            controller.value = new AbortController();
            const signal = controller.value.signal;

            _results.push(...(await getItems({ q: searchTerm.value, signal })));
          } catch (error) {
            console.log(error);
          }
        }
      }

      results.value = _.uniqBy(_results, "id");
    }

    const state = {
      uid,
      searchTerm,
      results,
      history,
      controller,
      onSelects,

      getDatas,
    } as AutocompleteReturnState;

    states.set(uid, state);
    onInit?.();
  }

  return states.get(uid)!;
}

export const useAutocomplete = ({
  el,
  uid,
  index,
  notClickOutside,
  alwaysOpen,
  history: _history,
  getItems,
  onSelect,
  onInit,
}: Options & { open?: ShallowRef<boolean> }) => {
  uid ??= Random();
  index ??= Random();

  if (!subStates.has(index)) {
    subStates.set(index, { open: shallowRef(false) });
  }

  const { searchTerm, results, history, controller, onSelects, getDatas } =
    getState({ uid, history: _history, getItems, onInit });

  if (onSelect) onSelects.value.push(onSelect);

  const maskSearchTerm = ref<string>();
  const currentItemID = ref<string>();
  const currentItem = computed({
    // @ts-ignore
    get: () => results.value.find((r) => r.id === currentItemID.value),
    set: (id?: string) => (currentItemID.value = id),
  });

  function nav(sens: "up" | "down") {
    let i = 0;

    if (currentItem.value) {
      i = results.value.findIndex((item) => item.id === currentItem.value!.id);

      if (i === -1) i = 0;
      i += sens === "down" ? 1 : -1;
      i = Math.min(Math.max(0, i), results.value.length - 1);
    }

    maskSearchTerm.value = results.value.at(i)?.label;
    currentItem.value = undefined;

    if (maskSearchTerm.value) {
      searchTerm.value = `temp:${maskSearchTerm.value}`;
    }

    setCurrentItem(results.value.at(i)?.id);
  }

  function setCurrentItem(id?: string) {
    currentItem.value = id;

    if (currentItem.value) {
      el?.value
        ?.querySelector(`[data-item="${currentItem.value.id}"]`)
        ?.scrollIntoView();
    }
  }

  function goto(term?: string) {
    const item = {
      id: Random(),
      ...(currentItem.value ?? {}),
      label: searchTerm.value || currentItem.value?.label,
      isHistory: true,
    };

    for (const onSelect of onSelects.value) {
      onSelect(item);
    }

    history.value.unshift(item);

    subStates.get(index!)!.open.value = false;
    currentItem.value = undefined;
  }

  if (el) {
    onClickOutside(
      el,
      () => {
        if (notClickOutside) return;
        subStates.get(index!)!.open.value = false;
      },
      {}
    );

    onKeyDown(
      ["ArrowDown", "ArrowUp", "Enter"],
      (event) => {
        if (event.shiftKey) return;
        if (event.ctrlKey) return;
        if (event.metaKey) return;

        event.preventDefault();

        if (event.key === "Enter") {
          if (!searchTerm.value) return;
          goto(currentItem.value?.label || searchTerm.value);
        } else {
          subStates.get(index!)!.open.value = true;
          nav(event.key === "ArrowDown" ? "down" : "up");
        }
      },
      {
        target() {
          return el.value?.querySelector("textarea");
        },
      }
    );
  }

  return {
    uid,
    searchTerm,
    results,
    history,
    currentItem,
    controller,
    setCurrentItem,
    goto,
    nav,
    getDatas,

    // private
    el,
    maskSearchTerm,
    index,
    ...subStates.get(index)!,
  };
};
