# 関数バインディングを調べる

## 手順

関数から返すことで、コードから BLOB ストレージに BLOB を保存できます `main` 。Azure Storage アカウント、コレクション、その他の詳細は `function.json` ファイルで設定します。

Azure やその他の Microsoft テクノロジーを扱う際、最も信頼できる情報源は [docs.com にある Microsoft のドキュメント](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)です。この課題では、出力バインディングの設定方法を確認するために、Azure Functions のバインディングに関するドキュメントを読む必要があります。

まずは、次のページを確認してください。

* [Azure Functions のトリガーとバインディングの概念](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions の Azure Blob Storage バインディングの概要](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions の Azure Blob Storage 出力バインディング](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## 評価基準

| 評価項目 | 優秀 | 十分 | 改善が必要 |
| -------- | --------- | -------- | ----------------- |
| Blob Storage 出力バインディングを構成する | 出力バインディングを構成し、BLOB を返して、Blob Storage に正常に保存できた | 出力バインディングの構成、または BLOB の返却はできたが、Blob Storage への保存には成功しなかった |  出力バインディングを構成できなかった |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->