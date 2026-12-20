# プロジェクトをクリーンアップする

各プロジェクトを完了したら、クラウド リソースを削除することをお勧めします。

各プロジェクトのレッスンでは、次のリソースを作成した可能性があります。

* リソース グループ
* IoT Hub
* IoT デバイスの登録
* ストレージ アカウント
* Functions App
* Azure Maps アカウント
* カスタム ビジョン プロジェクト
* Azure Container Registry
* Cognitive Services リソース

これらのリソースのほとんどは、完全に無料であるか、無料枠を利用しているため、費用はかかりません。有料プランが必要なサービスについても、無料枠に含まれる範囲で利用しているか、費用は数セント程度です。

比較的費用は低いものの、使い終わったらこれらのリソースを削除する価値があります。たとえば、無料枠を使用できる IoT Hub は 1 つだけなので、別のものを作成する場合は有料プランを使用する必要があります。

すべてのサービスはリソース グループ内に作成されているため、管理が簡単です。リソース グループを削除すると、そのリソース グループ内のすべてのサービスも一緒に削除されます。

リソース グループを削除するには、ターミナルまたはコマンド プロンプトで次のコマンドを実行します。

```sh
az group delete --name <resource-group-name>
```

次の値 `<resource-group-name>` を、対象のリソース グループ名に置き換えてください。

確認メッセージが表示されます。

```output
Are you sure you want to perform this operation? (y/n): 
```

確認するには `y` を入力して、リソース グループの削除を確定します。

すべてのサービスの削除にはしばらく時間がかかります。

> 💁 リソース グループの削除について詳しくは、次の [Microsoft Docs の Azure Resource Manager のリソース グループとリソースの削除に関するドキュメント](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->