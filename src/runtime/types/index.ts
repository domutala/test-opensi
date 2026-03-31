import type { DropdownMenuItem } from "@nuxt/ui";
import type { ShallowRef } from "vue";

export type Options = {
  uid?: string;
  index?: string;
  history?: Item[];
  el?: ShallowRef<HTMLElement | null>;
  notClickOutside?: boolean;
  alwaysOpen?: boolean;
  onSelect?(r: Item): void;
  onInit?(): void;

  getItems?(options: {
    q: string;
    signal: AbortSignal;
  }): Promise<Item[]> | Item[];
};

export type Item = DropdownMenuItem & {
  id: string;
  isHistory?: boolean;
  potser?: string;
};

export type AutocompleteReturnState = {
  uid: string;
  searchTerm: ShallowRef<string | undefined, string | undefined>;
  results: ShallowRef<Item[]>;
  history: ShallowRef<Item[]>;
  controller: ShallowRef<AbortController | undefined>;
  getDatas(): Promise<void>;

  onSelects: ShallowRef<((r: Item) => void)[]>;
};
