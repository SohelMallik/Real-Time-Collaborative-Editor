// ESLint built-in JavaScript rules and browser global definitions
import js from '@eslint/js'
import globals from 'globals'
// Plugins for React Hooks rules and Vite Fast Refresh compatibility
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Skip linting the compiled build output folder
  globalIgnores(['dist']),
  {
    // Apply these rules to all .js and .jsx files
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended, // Standard recommended JS rules
      reactHooks.configs['recommended-latest'], // Enforce React Hooks rules
      reactRefresh.configs.vite, // Warn if components aren't exported properly for Fast Refresh
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser, // Allow browser globals like window, document, console
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true }, // Enable JSX syntax parsing
        sourceType: 'module', // Use ES modules (import/export)
      },
    },
    rules: {
      // Flag unused variables as errors, except constants/components starting with uppercase or _
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
