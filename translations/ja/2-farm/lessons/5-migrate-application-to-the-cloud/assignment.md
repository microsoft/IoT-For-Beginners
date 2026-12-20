# 手動でリレーを制御する

## 手順

サーバーレスコードは、HTTP リクエストを含むさまざまなイベントによってトリガーできます。HTTP トリガーを使うと、リレー制御に手動のオーバーライドを追加し、Web リクエストからリレーをオンまたはオフにできるようになります。

この課題では、Functions App に HTTP トリガーを 2 つ追加し、リレーをオン・オフできるようにします。このレッスンで学んだことを再利用して、デバイスにコマンドを送信してください。

ヒント：

* 次のコマンドを使うと、既存の Functions App に HTTP トリガーを追加できます。

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    置き換えます `<trigger name>` を HTTP トリガーの名前に置き換えます。たとえば、 `relay_on` や `relay_off`

* HTTP トリガーではアクセス制御を設定できます。既定では、実行時に URL とともに関数固有の API キーを渡す必要があります。この課題では、誰でも関数を実行できるよう、この制限を解除できます。そのためには、 `authLevel` 設定を含む `function.json` ファイルで、HTTP トリガーの設定を次のように変更します：

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 このアクセス制御について詳しくは、 [関数アクセスキーのドキュメント](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP トリガーは既定で GET リクエストと POST リクエストに対応しています。そのため、Web ブラウザーから呼び出せます。Web ブラウザーは GET リクエストを送信します。

    Functions App をローカルで実行すると、トリガーの URL が表示されます：

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    URL をブラウザーに貼り付けて、 `return`を押すか、 `Ctrl+click` (`Cmd+click` macOS では) VS Code のターミナル ウィンドウにあるリンクをクリックして、既定のブラウザーで開きます。これによりトリガーが実行されます。

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Functions App をデプロイすると、HTTP トリガーの URL は次のようになります：

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    ここで `<functions app name>` は Functions App の名前、 `<trigger name>` はトリガーの名前です。

## 評価基準

| 評価項目 | 優秀 | 十分 | 要改善 |
| -------- | --------- | -------- | ----------------- |
| HTTP トリガーを作成する | リレーをオン・オフする 2 つのトリガーを、適切な名前で作成した | 適切な名前のトリガーを 1 つ作成した | トリガーを作成できなかった |
| HTTP トリガーからリレーを制御する | 両方のトリガーを IoT Hub に接続し、リレーを適切に制御できた | 1 つのトリガーを IoT Hub に接続し、リレーを適切に制御できた | トリガーを IoT Hub に接続できなかった |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->