# クイズ

これは、 [IoT入門](https://aka.ms/iot-beginners)の講義前・講義後クイズです。このアプリはVue 3、Vue Router 4、Vue I18n 11を使用し、開発ビルドと本番ビルドにはViteを使用しています。

クイズの質問は `src/assets/translations`からまとめて読み込まれます。質問を編集する際は、既存のJSON形式を維持してください。質問文はプレーンテキストとして表示され、HTMLや翻訳メッセージ式としては扱われません。

## プロジェクトのセットアップ

Node.js 22系の22.12以降、またはNode.js 24以降をインストールしてください。 `quiz-app` フォルダーから、ロックファイルに記録された正確なバージョンをインストールします。

```sh
npm ci
```

開発サーバーを起動し、ターミナルに表示されたlocalhostのURLを開きます。

```sh
npm run serve
```

開発サーバーは `127.0.0.1`にバインドされます。ローカルでのみ使用してください。本番サーバーではないため、インターネットに公開しないでください。

## ビルドと確認

静的な本番用ファイルを `dist`にビルドし、次にESLintでソースをチェックします。

```sh
npm run build
npm run lint
```

本番ビルドをローカルで試すには、次を実行します `npm run preview`。開発用コマンドとプレビュー用コマンドは、どちらもローカル環境でのみ使用してください。

ブラウザーの回帰テストでは、サポート対象の4つのロケール、クイズの回答と完了、ナビゲーション、サポート対象外のロケール入力をすべて検証します。上記のクイズアプリをビルドした後、リポジトリのルートから次のコマンドを実行して、テストの依存関係とブラウザーをインストールし、テストを実行してください。

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Azureへのデプロイ

次の内容をデプロイしてください： `quiz-app/dist`。ソースツリーや開発サーバーではありません。 [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)では、フォークを接続し、次のビルド設定を使用します。

| 設定 | 値 |
| --- | --- |
| アプリの場所 | `quiz-app` |
| APIの場所 | 空欄のままにする |
| 出力先 | `dist` |
| Node.js | サポート対象のバージョン `package.json` |

Azureにデプロイワークフローを生成させ、デプロイトークンをGitHub Actionsのシークレットとして保存してください。トークンをソースコードに記載しないでください。

同梱の `public/staticwebapp.config.json` は、たとえば次のようなクライアント側ルートを `/quiz/1` から `index.html`へ書き換えるため、クイズのURLを再読み込みしても正しく動作します。他の静的ホストでも同じ履歴フォールバックが必要です。サブディレクトリにデプロイするには、Viteの `base` オプションを `vite.config.mjs`で設定してください。ルーターはそのベースを自動的に使用します。

クレジット：ベースにしたのは [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->