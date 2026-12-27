import js from '@eslint/js'
import globals from 'globals'
import eslintConfigPrettier from 'eslint-config-prettier/flat'

export default [
  // Mengabaikan folder dependency dan hasil build
  {
    ignores: ['node_modules/**', 'dist/**', 'dist-ssr/**', 'coverage/**'],
  },

  // Menerapkan aturan standar linting JavaScript
  {
    files: ['**/*.{js,mjs,cjs}'],
    rules: {
      ...js.configs.recommended.rules,
    },
  },

  // Mendefinisikan environment browser
  {
    files: ['src/**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // Mendefinisikan environment Node.js
  {
    files: ['*.config.{js,mjs,cjs}', 'scripts/**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: globals.node,
    },
  },

  // Menghindari konflik ESLint dengan Prettier
  eslintConfigPrettier,
]
