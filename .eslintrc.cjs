module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // propTypes are deprecated, and React 19 no longer checks them.
    'react/prop-types': 'off',
  },
  overrides: [
    {
      // Config files run in Node, not the browser.
      files: ['*.config.js'],
      env: { node: true },
    },
    {
      // React Three Fiber scenes: their JSX props are Three.js object
      // properties (intensity, args, castShadow...), not DOM attributes.
      files: ['src/components/canvas/**/*.jsx'],
      rules: { 'react/no-unknown-property': 'off' },
    },
  ],
}
