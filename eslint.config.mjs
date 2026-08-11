// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    'vue/multi-word-component-names': 'off',
    // Formatting is owned by Prettier; disable the Vue rule that fights it.
    'vue/html-self-closing': 'off',
    // Multiple root nodes are valid in Vue 3 and used intentionally by pages.
    'vue/no-multiple-template-root': 'off',
  },
})
