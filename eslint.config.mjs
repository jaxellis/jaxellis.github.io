import eslint from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier';

const config = [
  eslint.configs.recommended,
  ...nextVitals,
  ...nextTypescript,
  prettierConfig,
  { rules: { semi: ['error', 'always'] } },
  { ignores: ['.cache/**'] },
];

export default config;
