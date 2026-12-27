/**
 * @file eslint
 * @module config/eslint
 * @see https://eslint.org/docs/user-guide/configuring
 */

import fldv from '@flex-development/eslint-config'
import pathe from '@flex-development/pathe'

/**
 * The eslint configuration.
 *
 * @type {import('eslint').Linter.Config[]}
 * @const config
 */
const config = [
  ...fldv.configs.node,
  {
    ignores: ['__fixtures__/*.md', 'example.md', 'example.mjs']
  },
  {
    files: ['**/*.+(cjs|cts|js|jsx|mjs|mts|ts|tsx)'],
    languageOptions: {
      parserOptions: {
        project: false,
        projectService: true,
        tsconfigRootDir: pathe.cwd()
      }
    },
    rules: {
      'unicorn/escape-case': [2, 'lowercase']
    }
  },
  {
    files: ['dprint/shfmt.mts'],
    rules: {
      '@typescript-eslint/no-misused-promises': 0
    }
  }
]

export default config
