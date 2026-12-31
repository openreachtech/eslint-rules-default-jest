import jestPlugin from './lib/index.js'

/**
 * ESLint Config
 *
 * @type {Array<import('eslint').Linter.Config>}
 */
export default [
  jestPlugin,

  /*
   * The existing code is not written as the exported ruleset asks yet.
   * lib/index.js is left out, so that the exported ruleset is validated on it.
   */
  {
    ignores: [
      'lib/index.js',
    ],
    rules: {
      'jest/consistent-test-it': [
        'off', // 'error'
      ],
      'jest/no-identical-title': [
        'off', // 'error'
      ],
      'jest/prefer-expect-assertions': [
        'off', // 'error'
      ],
      'jest/prefer-importing-jest-globals': [
        'off', // 'error'
      ],
      'jest/prefer-strict-equal': [
        'off', // 'error'
      ],
    },
  },
]
