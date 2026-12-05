// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', '.expo/*', '.venv/*', 'scripts/*'],
  },
  {
    rules: {
      // An HTML rule: apostrophes in React Native <Text> render as typed, and
      // Bond's copy is full of them.
      'react/no-unescaped-entities': 'off',
      // React Compiler rules. Existing code (swipe deck, demo panel, a few
      // effects) breaks them, so they warn for now. Fix and set back to 'error'.
      'react-hooks/refs': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/purity': 'warn',
    },
  },
]);
