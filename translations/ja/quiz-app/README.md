# クイズ

これらは、 [IoT for Beginners](https://aka.ms/iot-beginners)の講義前および講義後のクイズです。このアプリは Vue 3、Vue Router 4、Vue I18n 11 を使用し、開発および本番ビルドには Vite を使用しています。

クイズの質問は `src/assets/translations`からバンドルされています。質問を編集する際は、既存の JSON 形式を維持してください。質問文はプレーンテキストとして表示され、HTML や翻訳メッセージ式としては扱われません。

## プロジェクトのセットアップ

Node.js 22 系の 22.12 以降、または Node.js 24 以降をインストールします。 `quiz-app` フォルダーから、ロックファイルに記録された正確なバージョンをインストールします：

```sh
npm ci
```

開発サーバーを起動し、ターミナルに表示された localhost の URL を開きます：

```sh
npm run serve
```

開発サーバーは `127.0.0.1`にバインドされます。ローカルでのみ使用してください。本番サーバーではないため、インターネットに公開しないでください。

## ビルドと確認

で静的な本番用ファイルをビルドし、その後 ESLint でソースをチェックします： `dist`で静的な本番用ファイルをビルドし、その後 ESLint でソースをチェックします：

```sh
npm run build
npm run lint
```

本番ビルドをローカルで試すには、 `npm run preview`を実行します。開発用とプレビュー用のコマンドは、どちらもローカルでのみ使用します。

ブラウザーの回帰テストでは、サポート対象の4つのロケール、クイズの回答と完了、ナビゲーション、サポート対象外のロケール入力をすべて網羅しています。上記のクイズアプリをビルドした後、リポジトリのルートから次のコマンドを実行して、テスト依存関係とブラウザーをインストールし、テストを実行します：

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Azure へのデプロイ

ソースツリーや開発サーバーではなく、 `quiz-app/dist`の内容をデプロイします。 [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)では、フォークを接続し、次のビルド設定を使用します：

| 設定 | 値 |
| --- | --- |
| アプリの場所 | `quiz-app` |
| API の場所 | 空欄のままにする |
| 出力先の場所 | `dist` |
| Node.js | がサポートするバージョン `package.json` |

Azure にデプロイワークフローを生成させ、デプロイトークンを GitHub Actions のシークレットとして保存します。トークンをソースコードに記述しないでください。

同梱の `public/staticwebapp.config.json` は、 `/quiz/1` に書き換えるため `index.html`、クイズの URL を再読み込みしても機能します。他の静的ホストでも同じ履歴フォールバックが必要です。サブディレクトリにデプロイするには、Vite の `base` オプションを `vite.config.mjs`で設定します。ルーターはそのベースを自動的に使用します。

クレジット：以下をベースにしています： [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->