# IoT Edge ベースの画像分類器を使って画像を分類する - Wio Terminal

このレッスンでは、IoT Edge デバイス上で実行される画像分類器を使用します。

## IoT Edge 分類器を使用する

IoT デバイスを、IoT Edge の画像分類器を使用するように切り替えられます。画像分類器の URL は `http://<IP address or name>/image`で、 `<IP address or name>` を、IoT Edge を実行しているコンピューターの IP アドレスまたはホスト名に置き換えてください。

### タスク - IoT Edge 分類器を使用する

1. まだ開いていない場合は、 `fruit-quality-detector` アプリプロジェクトを開いてください。

1. 画像分類器は HTTPS ではなく HTTP を使用する REST API として実行されるため、HTTP 呼び出しのみで動作する WiFi クライアントを使用する必要があります。つまり、証明書は不要です。削除してください： `CERTIFICATE` を `config.h` ファイルから。

1. 予測 URL は `config.h` ファイル内で新しい URL に更新する必要があります。また、不要な `PREDICTION_KEY` も削除できます。

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    次の値を `<URL>` 分類器の URL に置き換えてください。

1. では `main.cpp`、WiFi Client Secure の include ディレクティブを、標準の HTTP 版をインポートするように変更します：

    ```cpp
    #include <WiFiClient.h>
    ```

1. の宣言を `WiFiClient` HTTP 版に変更します：

    ```cpp
    WiFiClient client;
    ```

1. WiFi クライアントに証明書を設定する行を選択します。次の行を削除してください： `client.setCACert(CERTIFICATE);` を `connectWiFi` 関数から。

1. の `classifyImage` 関数から `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` 行を削除してください。これはヘッダーに予測キーを設定する行です。

1. コードをアップロードして実行します。カメラを果物に向け、C ボタンを押してください。シリアルモニターに出力が表示されます：

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> このコードは [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) フォルダーにあります。

😀 果物の品質分類プログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->