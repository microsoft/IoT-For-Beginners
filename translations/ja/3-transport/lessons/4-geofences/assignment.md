# Twilioを使用して通知を送信する

## 手順

これまでのコードでは、ジオフェンスまでの距離をログに記録しただけです。この課題では、GPS座標がジオフェンス内にあるときに、テキストメッセージまたはメールで通知する機能を追加する必要があります。

Azure Functionsには、通信プラットフォームであるTwilioなどのサードパーティサービス向けを含め、バインディングに関する多くのオプションがあります。

* 無料アカウントに登録する [Twilio.com](https://www.twilio.com)
* Azure FunctionsをTwilio SMSにバインドする方法について、次の [Microsoft DocsのAzure Functions向けTwilioバインディングのページを読む](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* メールを送信するためにAzure FunctionsをTwilio SendGridにバインドする方法について、次の [Microsoft DocsのAzure Functions向けSendGridバインディングのページを読む](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* GPS座標がジオフェンスの内側または外側のどちらかにあるとき（両方ではなく）に通知されるよう、Functionsアプリにバインディングを追加します。

## 評価基準

| 基準 | 優秀 | 十分 | 要改善 |
| -------- | --------- | -------- | ----------------- |
| 関数バインディングを構成し、メールまたはSMSを受信する | ジオフェンスの内側または外側のどちらかで（両方ではなく）メールまたはSMSを受信できるよう、関数バインディングを構成できた | バインディングは構成できたがメールまたはSMSを送信できなかった、または座標がジオフェンスの内側と外側の両方にある場合にのみ送信できた | バインディングを構成してメールまたはSMSを送信することができなかった |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->