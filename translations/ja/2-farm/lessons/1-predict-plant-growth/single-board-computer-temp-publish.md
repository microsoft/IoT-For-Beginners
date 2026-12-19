# 温度の公開 - 仮想IoTハードウェアとRaspberry Pi

このレッスンでは、Raspberry Piまたは仮想IoTデバイスが検出した温度値をMQTT経由で公開します。これらの値は後でGDDの計算に使用できます。

## 温度を公開する

温度を読み取ったら、MQTT経由で「サーバー」コードに公開できます。このコードが値を読み取り、GDDの計算に使用できるよう保存します。

### タスク - 温度を公開する

温度データを公開するようにデバイスをプログラムします。

1. を開きます `temperature-sensor` アプリプロジェクトがまだ開いていない場合は開きます

1. レッスン4で行った手順を繰り返してMQTTに接続し、テレメトリを送信します。同じパブリックMosquittoブローカーを使用します。

    手順は次のとおりです。

    - MQTT pipパッケージを追加する
    - MQTTブローカーに接続するコードを追加する
    - テレメトリを公開するコードを追加する

    > ⚠️ 次を参照してください： [MQTTへの接続手順](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) および [テレメトリの送信手順](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) 必要に応じてレッスン4を参照してください。

1. 次の `client_name` がこのプロジェクトの名前を反映していることを確認してください：

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. テレメトリでは、ライト値の代わりに、DHTセンサーから読み取った温度値をJSONドキュメント内の `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. 温度値を頻繁に読み取る必要はありません。短時間ではあまり変化しないため、 `time.sleep` を10分に設定します：

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` 関数は時間を秒単位で指定するため、値を読みやすくするために計算結果を渡します。1分は60秒なので、10 × (1分あたり60秒) で10分の遅延になります。

1. 課題の前のパートで実行したのと同じ方法でコードを実行します。仮想IoTデバイスを使用している場合は、CounterFitアプリが実行中で、湿度センサーと温度センサーが正しいピンに作成されていることを確認してください。

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 このコードは [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) フォルダー、または [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) フォルダーにあります。

😀 デバイスからテレメトリとして温度を正常に公開できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->