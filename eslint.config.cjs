// @ts-check
'use strict';

const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const prettierPlugin = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');

/** @type {import('eslint').Linter.FlatConfig[]} */
module.exports = [
  {
    ignores: ['dist/**', 'node_modules/**', '*.cjs'],
  },
  {
    files: ['src/**/*.ts', 'workspaces/**/*.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        // tsconfig.workspaces.json includes both src/ and workspaces/ so
        // typed linting works for all TypeScript files in the project.
        project: './tsconfig.workspaces.json',
        ecmaVersion: 2022,
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      prettier: prettierPlugin,
    },
    rules: {
      // ── TypeScript recommended rules ────────────────────────────────────
      ...tsPlugin.configs['recommended'].rules,

      // ── Code quality ────────────────────────────────────────────────────
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',

      // ── General best practices ───────────────────────────────────────────
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'always'],

      // ── Prettier integration ────────────────────────────────────────────
      'prettier/prettier': 'error',

      // Disable ESLint rules that conflict with Prettier
      ...prettierConfig.rules,
    },
  },
];
