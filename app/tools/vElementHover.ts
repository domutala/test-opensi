import { useElementHover, type UseElementHoverOptions } from "@vueuse/core";
import type { ObjectDirective } from "vue";

type BindingValueFunction$7 = (state: boolean) => void;
type VElementHover = ObjectDirective<
  HTMLElement,
  | BindingValueFunction$7
  | [handler: BindingValueFunction$7, options: UseElementHoverOptions]
>;

export const vElementHover: VElementHover = {
  mounted(el, binding) {
    console.log(el, binding, "--------------");

    // const value = binding.value;
    // if (typeof value === "function")
    //   watch(useElementHover(el), (v) => value(v));
    // else {
    //   const [handler, options] = value;
    //   watch(useElementHover(el, options), (v) => handler(v));
    // }
  },
};
