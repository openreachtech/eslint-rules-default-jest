# eslint-rules-default-jest

This package provides all rules of the ESLint Jest plugin with their default options.

## Language

* [English](./README.md)
* [日本語](./README.ja.md)

## Overview

If this package is used as a base ruleset in another ESLint config repository, all rules
are enabled by default. You must explicitly turn off each rule that you want to disable.

Rules deprecated in the plugin are kept out of the exported ruleset. Their default
options are documented in `rules/deprecated.js` and exported as `deprecated` instead.
The plugin carries no deprecated rule at present, so the exported ruleset holds every
rule of it. The two rulesets together always cover the whole plugin.

Three rules need type information: `jest/no-error-equal`, `jest/no-unnecessary-assertion`
and `jest/valid-expect-with-promise`. ESLint stops with an error where they run without it,
so they are turned off. Turn them on for files linted with type information of
`typescript-eslint`.

This package is only for Flat Config.

## Installation

Requires ESLint v10 or later.

```sh
npm install --save-dev \
  eslint \
  @openreachtech/eslint-rules-default-jest
```

It is an ES module (`"type": "module"`); import it with ESM `import` syntax.

## Usage

### Configuring

In your `eslint.config.js` file, import `@openreachtech/eslint-rules-default-jest`, spread the ruleset and override the rules to change.

```js
// eslint.config.js
import jestPlugin from '@openreachtech/eslint-rules-default-jest'

export default [
  {
    ...jestPlugin,

    rules: {
      ...jestPlugin.rules,

      'jest/consistent-test-it': [
        'error',
        {
          fn: 'test',
          withinDescribe: 'test', // 'it' <--- ✅
        },
      ],
      'jest/prefer-lowercase-title': [
        'error',
        {
          ignore: [],
          allowedPrefixes: [],
          ignoreTopLevelDescribe: true, // false <--- ✅
          ignoreTodos: false,
        },
      ],
    },
  },
]
```

### Track of Changes with Line Comments

When overwriting default values in each ESLint Config package, we recommend leaving the default values as line comments, as marked with `✅` in the example above.

## Contribution

Bug reports, feature requests, and ruleset contributions are welcome.

Please feel free to contact us through GitHub Issues or Pull Requests.

We strive to meet user expectations and your contributions are highly appreciated!

```sh
git clone https://github.com/openreachtech/eslint-rules-default-jest.git
cd eslint-rules-default-jest
npm install
npm run lint
npm test
```

## License

This project is released under the Apache License 2.0.

For more details, please see [in the LICENSE file](./LICENSE).

## Developer

[Open Reach Tech Inc.](https://openreach.tech)

## Copyright

© 2024 Open Reach Tech Inc.
