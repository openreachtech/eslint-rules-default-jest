# eslint-rules-default-jest

此のパッケージは ESLint の Jest plugin の全ルールをディフォルトオプションと共に提供します。

## 言語

* [English](./README.md)
* [日本語](./README.ja.md)

## 概要

他の ESLint 構成リポジトリの基本ルールセットとして使用すると、すべてのルールが機能します。無効にしたいルールは、各ルールを明示的にオフにする必要があります。

プラグインで deprecated となったルールは、エクスポートされるルールセットに含めません。それらのディフォルトオプションは `rules/deprecated.js` に記録し、`deprecated` としてエクスポートします。現在のプラグインに deprecated ルールはないため、エクスポートされるルールセットはプラグインの全ルールを含みます。2 つのルールセットを合わせると、常にプラグインの全ルールを網羅します。

`jest/no-error-equal` と `jest/no-unnecessary-assertion` と `jest/valid-expect-with-promise` は型情報を必要とします。型情報がないと ESLint がエラーで停止するため `off` にしています。`typescript-eslint` の型情報を使って検査するファイルでは有効にしてください。

此のパッケージは、Flat Config 専用です。

## インストール

ESLint v10 以降が必要です。

```sh
npm install --save-dev \
  eslint \
  @openreachtech/eslint-rules-default-jest
```

ES モジュール（`"type": "module"`）です。ESM の `import` 構文でインポートしてください。

## 使い方

### 設定

`eslint.config.js` ファイルで `@openreachtech/eslint-rules-default-jest` をインポートしルールセットを展開して変更するルールを上書きします。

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

### 行コメントでの変更の記録

各 ESLint Config パッケージでディフォルトの値を上書きする時は上の例で `✅` を付けた箇所のようにディフォルトの値をラインコメントで残しておく方法がお薦めです。

## コントリビューション

バグレポートや機能リクエストおよびルールセットの貢献を歓迎します。

GitHub Issues または Pull Request を通じてお気軽にご提案ください。

私たちはユーザーの期待に応えるよう活動していて貢献を高く評価します。

```sh
git clone https://github.com/openreachtech/eslint-rules-default-jest.git
cd eslint-rules-default-jest
npm install
npm run lint
npm test
```

## ライセンス

本プロジェクトは Apache License 2.0 で公開されています。

詳細は [LICENSE ファイル](./LICENSE) を参照してください。

## 開発者

[Open Reach Tech Inc.](https://openreach.tech)

## 著作権

© 2024 Open Reach Tech Inc.
