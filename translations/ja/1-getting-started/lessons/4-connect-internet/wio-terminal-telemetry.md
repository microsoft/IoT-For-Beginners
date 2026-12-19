# インターネット経由でナイトライトを操作する - Wio Terminal

このレッスンでは、Wio Terminalから光量のテレメトリをMQTTブローカーに送信します。

## JSON用Arduinoライブラリをインストールする

MQTTでメッセージを送信する一般的な方法は、JSONを使うことです。JSON用のArduinoライブラリを使うと、JSONドキュメントの読み書きが簡単になります。

### タスク

Arduino JSONライブラリをインストールします。

1. VS Codeでナイトライトのプロジェクトを開きます。

1. 次の行を追加します： `lib_deps` リストにある `platformio.ini` ファイル：

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    これにより [ArduinoJson](https://arduinojson.org)（Arduino用JSONライブラリ）がインポートされます。

## テレメトリをパブリッシュする

次の手順では、テレメトリを含むJSONドキュメントを作成し、MQTTブローカーに送信します。

### タスク - テレメトリをパブリッシュする

MQTTブローカーにテレメトリをパブリッシュします。

1. 次のコードを `config.h` ファイルの末尾に追加して、MQTTブローカーのテレメトリトピック名を定義します：

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    この `CLIENT_TELEMETRY_TOPIC` は、デバイスが光量をパブリッシュするトピックです。

1. 次の `main.cpp` ファイルを開きます

1. 次の `#include` ディレクティブをファイルの先頭に追加します：

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. 次のコードを `loop` 関数内に追加し、 `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    このコードは光量を読み取り、ArduinoJsonを使用してその値を含むJSONドキュメントを作成します。これを文字列にシリアライズし、MQTTクライアントを使ってテレメトリ用のMQTTトピックにパブリッシュします。

1. コードをWio Terminalにアップロードし、シリアルモニターでMQTTブローカーに送信される光量を確認します。

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 このコードは [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) フォルダーにあります。

😀 デバイスからテレメトリを正常に送信できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->