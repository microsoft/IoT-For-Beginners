# センサーを追加する - Wio Terminal

このレッスンでは、Wio Terminalの光センサーを使用します。

## ハードウェア

このレッスンで使用するセンサーは <strong>光センサー</strong> で、 [フォトダイオード](https://wikipedia.org/wiki/Photodiode) を使って光を電気信号に変換します。これはアナログセンサーで、測定単位としての [ルクス](https://wikipedia.org/wiki/Lux).

などに対応しない、相対的な光量を示す0～1,023の整数値を送信します。

![Wio Terminalの背面にある光センサー](../../../../../translated_images/ja/wio-light-sensor.b1f529f3c95f5165.webp)

## 光センサーをプログラムする

これで、内蔵の光センサーを使用するようにデバイスをプログラムできます。

### タスク

デバイスをプログラムします。

1. この課題の前のパートで作成したナイトライトプロジェクトをVS Codeで開きます

1. 次の行を `setup` 関数の末尾に追加します。

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    この行は、センサーのハードウェアとの通信に使用するピンを設定します。

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. 関数の内容をすべて削除します。 `loop` 関数。

1. 空になった `loop` 関数に次のコードを追加します。

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    このコードは、 `WIO_LIGHT` ピンからアナログ値を読み取ります。これにより、内蔵光センサーから0～1,023の値が読み取られます。この値はシリアルポートに送信されるため、コードの実行中にシリアルモニターで読み取ることができます。 `Serial.print` 末尾に改行を付けずにテキストを書き込むため、各行は `Light value:` で始まり、実際の光量値で終わります。

1. 1秒間の短い遅延を追加します (1,000ミリ秒) を `loop` の末尾に追加します。光量を連続して確認する必要はありません。遅延を入れることで、デバイスの消費電力を抑えられます。

    ```cpp
    delay(1000);
    ```

1. 前と同じように、Wio Terminalをコンピューターに再接続し、新しいコードを書き込みます。

1. シリアルモニターを接続します。光量値がターミナルに出力されます。Wio Terminalの背面にある光センサーを手で覆ったり、覆いを外したりすると、値が変化します。

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> このコードは [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) フォルダーにあります。

😀 ナイトライトプログラムへのセンサーの追加に成功しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->