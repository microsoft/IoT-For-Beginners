# インターネット経由でナイトライトを制御する - 仮想IoTハードウェアとRaspberry Pi

このレッスンでは、Raspberry Piまたは仮想IoTデバイスから、光の強さのテレメトリをMQTTブローカーに送信します。

## テレメトリのパブリッシュ

次のステップでは、テレメトリを含むJSONドキュメントを作成し、MQTTブローカーに送信します。

### タスク

MQTTブローカーにテレメトリをパブリッシュします。

1. VS Codeでナイトライトのプロジェクトを開きます。

1. 仮想IoTデバイスを使用している場合は、ターミナルで仮想環境が実行されていることを確認してください。Raspberry Piを使用している場合は、仮想環境を使用しません。

1. 次のインポートを `app.py` ファイルの先頭に追加します：

    ```python
    import json
    ```

    この `json` ライブラリは、テレメトリをJSONドキュメントとしてエンコードするために使用されます。

1. 次のコードを `client_name` 宣言の後に追加します：

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    この `client_telemetry_topic` は、デバイスが光の強さをパブリッシュするMQTTトピックです。

1. ファイル末尾の `while True:` ループの内容を次のコードに置き換えます：

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    このコードは光の強さをJSONドキュメントにまとめ、MQTTブローカーにパブリッシュします。その後、メッセージの送信頻度を下げるためにスリープします。

1. 前の課題で実行したのと同じ方法でコードを実行します。仮想IoTデバイスを使用している場合は、CounterFitアプリが実行中で、光センサーとLEDが正しいピンに作成されていることを確認してください。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> このコードは [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) フォルダー、または [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) フォルダーにあります。

😀 デバイスからテレメトリを正常に送信できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->