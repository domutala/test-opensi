import {
  defineNuxtModule,
  addComponentsDir,
  createResolver,
  addImportsDir,
} from "@nuxt/kit";

type Options = { onlyCore?: boolean; prefix?: string };

export default defineNuxtModule<Options>({
  meta: {
    name: "autocomplete",
    configKey: "autocomplete",
  },

  defaults: { prefix: "Autocomplete" },

  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url);

    if (!options.onlyCore) {
      addComponentsDir({
        path: resolver.resolve("./runtime/components"),
        pathPrefix: false,
        prefix: options.prefix,
      });

      nuxt.options.css.push(resolver.resolve("./runtime/assets/style.css"));
    }

    addImportsDir(resolver.resolve("./runtime/composables"));
  },
});
