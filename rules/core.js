import jestPlugin from 'eslint-plugin-jest'

const jestFlatConfigRecommended = jestPlugin.configs['flat/recommended']

export default {
  ...jestFlatConfigRecommended,

  rules: {
    ...jestFlatConfigRecommended.rules,

    'jest/consistent-test-it': [
      'error',
      {
        fn: 'test',
        withinDescribe: 'it',
      },
    ],
    'jest/expect-expect': [
      'error',
      {
        assertFunctionNames: [
          'expect',
        ],
        additionalTestBlockFunctions: [],
      },
    ],
    'jest/max-expects': [
      'error',
      {
        max: 5,
      },
    ],
    'jest/max-nested-describe': [
      'error',
      {
        max: 5,
      },
    ],
    'jest/no-alias-methods': [
      'error',
    ],
    'jest/no-commented-out-tests': [
      'error',
    ],
    'jest/no-conditional-expect': [
      'error',
    ],
    'jest/no-conditional-in-test': [
      'error',
      {
        allowOptionalChaining: true,
      },
    ],
    'jest/no-confusing-set-timeout': [
      'error',
    ],
    'jest/no-deprecated-functions': [
      'error',
    ],
    'jest/no-disabled-tests': [
      'error',
    ],
    'jest/no-done-callback': [
      'error',
    ],
    'jest/no-duplicate-hooks': [
      'error',
    ],

    /*
     * NOTE: Off by default, because the rule depends on a specific parser.
     * It needs type information of typescript-eslint,
     * and ESLint stops with an error where it runs without that.
     * Turn it on where the files are linted with that information.
     */
    'jest/no-error-equal': [
      'off', // 'error'
    ],
    'jest/no-export': [
      'error',
    ],
    'jest/no-focused-tests': [
      'error',
    ],
    'jest/no-hooks': [
      'error',

      /*
       * NOTE: Commented out because ESLint rejects the default of allow:.
       * The schema of the rule requires at least one hook name,
       * so an empty array stops ESLint with an error.
       */
      // {
      //   allow: [],
      // },
    ],
    'jest/no-identical-title': [
      'error',
    ],
    'jest/no-interpolation-in-snapshots': [
      'error',
    ],
    'jest/no-jasmine-globals': [
      'error',
    ],
    'jest/no-large-snapshots': [
      'error',
      {
        maxSize: 12,
        inlineMaxSize: 6,
        allowedSnapshots: {},
      },
    ],
    'jest/no-mocks-import': [
      'error',
    ],
    'jest/no-restricted-jest-methods': [
      'error',
      {},
    ],
    'jest/no-restricted-matchers': [
      'error',
      {},
    ],
    'jest/no-standalone-expect': [
      'error',
      {
        additionalTestBlockFunctions: [],
      },
    ],
    'jest/no-test-prefixes': [
      'error',
    ],
    'jest/no-test-return-statement': [
      'error',
    ],

    /*
     * NOTE: Off by default, because the rule depends on a specific parser.
     * It needs type information of typescript-eslint,
     * and ESLint stops with an error where it runs without that.
     * Turn it on where the files are linted with that information.
     */
    'jest/no-unnecessary-assertion': [
      'off', // 'error'
    ],
    'jest/no-unneeded-async-expect-function': [
      'error',
    ],
    'jest/no-untyped-mock-factory': [
      'error',
    ],
    'jest/padding-around-after-all-blocks': [
      'error',
    ],
    'jest/padding-around-after-each-blocks': [
      'error',
    ],
    'jest/padding-around-all': [
      'error',
    ],
    'jest/padding-around-before-all-blocks': [
      'error',
    ],
    'jest/padding-around-before-each-blocks': [
      'error',
    ],
    'jest/padding-around-describe-blocks': [
      'error',
    ],
    'jest/padding-around-expect-groups': [
      'error',
    ],
    'jest/padding-around-test-blocks': [
      'error',
    ],
    'jest/prefer-called-with': [
      'error',
    ],
    'jest/prefer-comparison-matcher': [
      'error',
    ],
    'jest/prefer-each': [
      'error',
    ],
    'jest/prefer-ending-with-an-expect': [
      'error',
      {
        assertFunctionNames: [
          'expect',
        ],
        additionalTestBlockFunctions: [],
      },
    ],
    'jest/prefer-equality-matcher': [
      'error',
    ],
    'jest/prefer-expect-assertions': [
      'error',
      {
        onlyFunctionsWithAsyncKeyword: false,
        onlyFunctionsWithExpectInLoop: false,
        onlyFunctionsWithExpectInCallback: false,
      },
    ],
    'jest/prefer-expect-resolves': [
      'error',
    ],
    'jest/prefer-hooks-in-order': [
      'error',
    ],
    'jest/prefer-hooks-on-top': [
      'error',
    ],
    'jest/prefer-importing-jest-globals': [
      'error',
      {
        types: [
          'hook',
          'describe',
          'test',
          'expect',
          'jest',
          'unknown',
        ],
      },
    ],
    'jest/prefer-jest-mocked': [
      'error',
    ],
    'jest/prefer-lowercase-title': [
      'error',
      {
        ignore: [],
        allowedPrefixes: [],
        ignoreTopLevelDescribe: false,
        ignoreTodos: false,
      },
    ],
    'jest/prefer-mock-promise-shorthand': [
      'error',
    ],
    'jest/prefer-mock-return-shorthand': [
      'error',
    ],
    'jest/prefer-snapshot-hint': [
      'error',
      'multi',
    ],
    'jest/prefer-spy-on': [
      'error',
    ],
    'jest/prefer-strict-equal': [
      'error',
    ],
    'jest/prefer-to-be': [
      'error',
    ],
    'jest/prefer-to-contain': [
      'error',
    ],
    'jest/prefer-to-have-been-called': [
      'error',
    ],
    'jest/prefer-to-have-been-called-times': [
      'error',
    ],
    'jest/prefer-to-have-length': [
      'error',
    ],
    'jest/prefer-todo': [
      'error',
    ],
    'jest/require-hook': [
      'error',
      {
        allowedFunctionCalls: [],
      },
    ],
    'jest/require-to-throw-message': [
      'error',
    ],
    'jest/require-top-level-describe': [
      'error',
      {
        maxNumberOfTopLevelDescribes: Infinity,
      },
    ],
    'jest/unbound-method': [
      'error',
      // {
      //   ignoreStatic: false,
      // },
      /*
       * NOTE: The schema of this rule comes from @typescript-eslint/eslint-plugin.
       * Without that plugin installed it falls back to an empty schema, which
       * rejects any option. Therefore, we cannot give the default explicitly
       * here.
       */
    ],
    'jest/valid-describe-callback': [
      'error',
    ],
    'jest/valid-expect-in-promise': [
      'error',
    ],
    'jest/valid-expect': [
      'error',
      {
        alwaysAwait: false,
        asyncMatchers: [
          'toReject',
          'toResolve',
        ],
        minArgs: 1,
        maxArgs: 1,
      },
    ],

    /*
     * NOTE: Off by default, because the rule depends on a specific parser.
     * It needs type information of typescript-eslint,
     * and ESLint stops with an error where it runs without that.
     * Turn it on where the files are linted with that information.
     */
    'jest/valid-expect-with-promise': [
      'off', // 'error'
      {
        checkThenables: false,
      },
    ],
    'jest/valid-mock-module-path': [
      'error',
      {
        moduleFileExtensions: [
          '.js',
          '.ts',
          '.tsx',
          '.jsx',
          '.json',
        ],
        moduleNameMapper: {},

        /*
         * NOTE: Commented out because the default is the working directory of ESLint,
         * which no fixed value can stand for.
         */
        // rootDir: '<absolute path of the project>',
      },
    ],
    'jest/valid-title': [
      'error',
      {
        ignoreSpaces: false,
        ignoreTypeOfDescribeName: false,
        ignoreTypeOfTestName: false,
        disallowedWords: [],
        mustMatch: {},
        mustNotMatch: {},
      },
    ],
  },
}
