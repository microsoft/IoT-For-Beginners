# インターネット経由でナイトライトを操作する - Wio Terminal

このレッスンでは、MQTTブローカーからWio Terminalに送信されるコマンドを購読します。

## コマンドを購読する

次の手順では、MQTTブローカーから送信されるコマンドを購読し、それに応答します。

### タスク

コマンドを購読します。

1. VS Codeでナイトライトのプロジェクトを開きます。

1. 次のコードを `config.h` ファイルの末尾に追加して、コマンドのトピック名を定義します：

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    これは `SERVER_COMMAND_TOPIC` デバイスがLEDコマンドを受信するために購読するトピックです。

1. 次の行を `reconnectMQTTClient` 関数の末尾に追加し、MQTTクライアントが再接続されたときにコマンドトピックを購読するようにします：

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. 次のコードを `reconnectMQTTClient` 関数の下に追加します。

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    この関数は、サーバーからメッセージを受信したときにMQTTクライアントが呼び出すコールバックになります。

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. 次のコードを `createMQTTClient` 関数に追加します：

    ```cpp
    client.setCallback(clientCallback);
    ```

    このコードは、 `clientCallback` をMQTTブローカーからメッセージを受信したときに呼び出されるコールバックとして設定します。

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. コードをWio Terminalにアップロードし、シリアルモニターでMQTTブローカーに送信される照度を確認します。

1. 物理デバイスまたは仮想デバイスが検出する照度を調整します。ターミナルにメッセージが受信され、コマンドが送信される様子が表示されます。また、照度に応じてLEDが点灯・消灯する様子も確認できます。

> このコードは [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) フォルダーで確認できます。

😀 MQTTブローカーからのコマンドに応答するよう、デバイスのコードを正常に作成できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->