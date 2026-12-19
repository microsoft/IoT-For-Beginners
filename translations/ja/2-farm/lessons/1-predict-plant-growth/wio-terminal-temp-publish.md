# 温度をパブリッシュする - Wio Terminal

このレッスンでは、Wio Terminalが検出した温度の値をMQTT経由でパブリッシュします。これらの値は後でGDDの計算に使用できます。

## 温度をパブリッシュする

温度を読み取ったら、MQTT経由で何らかの「サーバー」コードにパブリッシュできます。そのコードは値を読み取り、GDDの計算に使用できるよう保存します。マイクロコントローラーは、初期状態ではインターネットから時刻を取得したり、リアルタイムクロックで時刻を記録したりしません。必要なハードウェアがある場合は、その処理を行うようデバイスをプログラムする必要があります。

このレッスンでは手順を簡単にするため、センサーデータと一緒に時刻を送信することはしません。代わりに、メッセージを受信したサーバーコードが後から時刻を追加できます。

### 課題

温度データをパブリッシュするようデバイスをプログラムします。

1. 開きます： `temperature-sensor` Wio Terminalプロジェクト

1. レッスン4で行った手順を繰り返してMQTTに接続し、テレメトリを送信します。同じパブリックMosquittoブローカーを使用します。

    手順は次のとおりです。

    - Seeed WiFiライブラリとMQTTライブラリを次のファイルに追加します： `.ini` ファイル
    - WiFiに接続するための設定ファイルとコードを追加します
    - MQTTブローカーに接続するコードを追加します
    - テレメトリをパブリッシュするコードを追加します

    > ⚠️ 必要に応じて、レッスン4の [MQTTへの接続手順](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) と [テレメトリの送信手順](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) を参照してください。

1. 必ず `CLIENT_NAME` にある `config.h` ヘッダーファイルの内容がこのプロジェクトに対応していることを確認してください：

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. テレメトリでは、光の値を送信する代わりに、DHTセンサーから読み取った温度値をJSONドキュメントの `temperature` というプロパティで送信するよう、次の `loop` 関数を変更します： `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. 温度の値は頻繁に読み取る必要はありません。短時間ではあまり変化しないため、次の値を `delay` の `loop` 関数で10分に設定します：

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` 関数は時間をミリ秒単位で受け取ります。値を読みやすくするため、計算結果を渡しています。1秒は1,000ms、1分は60秒なので、10 × (1分あたり60秒) × (1秒あたり1,000ms) で10分の遅延になります。

1. これをWio Terminalにアップロードし、シリアルモニターを使って、MQTTブローカーに送信される温度を確認します。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 このコードは、次の [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) フォルダーにあります。

😀 デバイスから温度をテレメトリとして正常にパブリッシュできました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->