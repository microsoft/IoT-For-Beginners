# インターネット経由でナイトライトを操作する - 仮想IoTハードウェアとRaspberry Pi

このレッスンでは、MQTTブローカーからRaspberry Piまたは仮想IoTデバイスに送信されるコマンドを購読します。

## コマンドを購読する

次のステップでは、MQTTブローカーから送信されるコマンドを購読し、それに応答します。

### タスク

コマンドを購読します。

1. VS Codeでナイトライトのプロジェクトを開きます。

1. 仮想IoTデバイスを使用している場合は、ターミナルで仮想環境が実行されていることを確認してください。Raspberry Piを使用している場合は、仮想環境は使用しません。

1. 次のコードを追加する位置は、 `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    これは `server_command_topic` デバイスがLEDコマンドを受信するために購読するMQTTトピックです。

1. メインループの直前に追加するコードは、 `mqtt_client.loop_start()` 行の直後に置きます：

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    このコードは関数 `handle_command`を定義し、メッセージをJSONドキュメントとして読み込んで、 `led_on` プロパティの値を確認します。これが `True` に設定されていればLEDを点灯し、そうでなければ消灯します。

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. 課題の前のパートで実行したのと同じ方法でコードを実行します。仮想IoTデバイスを使用している場合は、CounterFitアプリが実行中であり、ライトセンサーとLEDが正しいピンに作成されていることを確認してください。

1. 物理デバイスまたは仮想デバイスで検出される光のレベルを調整してください。受信したメッセージと送信したコマンドがターミナルに表示されます。光のレベルに応じてLEDも点灯または消灯します。

> 💁 このコードは [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) フォルダー、または [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) フォルダーにあります。

😀 MQTTブローカーからのコマンドに応答するよう、デバイスのコードを作成できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->