# エッジで他のサービスを実行する

## 手順

エッジで実行できるのは画像分類器だけではありません。コンテナーにパッケージ化できるものは何でも、IoT Edge デバイスにデプロイできます。Azure Functions として実行されるサーバーレスコード（以前のレッスンで作成したトリガーなど）は、コンテナー内で実行できるため、IoT Edge 上でも実行できます。

以前のレッスンから1つ選び、Azure Functions アプリを IoT Edge コンテナーで実行してみましょう。別の Functions アプリプロジェクトを使ってその方法を説明するガイドは、 [チュートリアル: Azure Functions を IoT Edge モジュールとしてデプロイする（Microsoft のドキュメント）](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## 評価基準

| 基準 | 優秀 | 十分 | 改善が必要 |
| -------- | --------- | -------- | ----------------- |
| Azure Functions アプリを IoT Edge にデプロイする | Azure Functions アプリを IoT Edge にデプロイし、IoT デバイスで使用して IoT データからトリガーを実行できた | Functions アプリを IoT Edge にデプロイできたが、トリガーを起動できなかった | Functions アプリを IoT Edge にデプロイできなかった |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->