import { FlatCompat } from '@eslint/eslintrc';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import js from '@eslint/js';
import baseConfig from '../eslint.config.mjs';
import nx from '@nx/eslint-plugin';

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
  recommendedConfig: js.configs.recommended,
});

const eslintConfig = [
  ...baseConfig,
  ...nx.configs['flat/react'],
  ...compat.extends('plugin:playwright/recommended').map((config) => ({
    ...config,
    files: ['e2e/**/*.{ts,js,tsx,jsx}'],
  })),
  {
    files: ['e2e/**/*.{ts,js,tsx,jsx}'],
    // Override or add rules here
    rules: {},
  },
];

export default eslintConfig;
