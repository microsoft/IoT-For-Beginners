# 土壌水分を測定する - Wio Terminal

このレッスンでは、Wio Terminalに静電容量式土壌水分センサーを追加し、その値を読み取ります。

## ハードウェア

Wio Terminalには、静電容量式土壌水分センサーが必要です。

ここで使用するセンサーは、 [静電容量式土壌水分センサー](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)です。土壌の静電容量を検出して土壌水分を測定します。静電容量は土壌水分の変化に応じて変わる性質です。土壌水分が増えると、電圧は低下します。

これはアナログセンサーなので、Wio Terminalのアナログピンに接続します。内蔵ADCを使用して、0～1,023の値に変換します。

### 土壌水分センサーを接続する

Grove土壌水分センサーは、Wio Terminalの設定可能なアナログ/デジタルポートに接続できます。

#### タスク - 土壌水分センサーを接続する

土壌水分センサーを接続します。

![Grove土壌水分センサー](../../../../../translated_images/ja/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Groveケーブルの一方の端を土壌水分センサーのソケットに差し込みます。向きは一方向にしか差し込めません。

1. Wio Terminalをコンピューターやその他の電源に接続していない状態で、画面を見たときに右側にあるGroveソケットに、Groveケーブルのもう一方の端を接続します。電源ボタンから最も遠い方のソケットです。

![右側のソケットに接続されたGrove土壌水分センサー](../../../../../translated_images/ja/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. 土壌水分センサーを土に差し込みます。センサーには「最高位置ライン」があり、センサーを横切る白い線で示されています。この線まで差し込み、線を越えないようにしてください。

![土に差し込まれたGrove土壌水分センサー](../../../../../translated_images/ja/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. これで、Wio Terminalをコンピューターに接続できます。

## 土壌水分センサーをプログラムする

これで、接続した土壌水分センサーを使用するようにWio Terminalをプログラムできます。

### タスク - 土壌水分センサーをプログラムする

デバイスをプログラムします。

1. PlatformIOを使って新しいWio Terminalプロジェクトを作成します。このプロジェクト名を `soil-moisture-sensor`とします。シリアルポートを設定するコードを `setup` 関数に追加します。

    > ⚠️ 必要であれば、 [プロジェクト1、レッスン1のPlatformIOプロジェクト作成手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. このセンサー用のライブラリはありません。代わりに、組み込みのArduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) 関数を使ってアナログピンから読み取ることができます。まず、値を読み取れるようにアナログピンを入力用に設定します。そのために、以下を `setup` 関数に追加します。

    ```cpp
    pinMode(A0, INPUT);
    ```

    これにより、 `A0` ピン（アナログと/デジタルを兼ねるピン）が、電圧を読み取れる入力ピンとして設定されます。

1. このピンの電圧を読み取るには、以下を `loop` 関数に追加します。

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. このコードの下に、値をシリアルポートに出力するための以下のコードを追加します。

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. 最後に、末尾に10秒の遅延を追加します。

    ```cpp
    delay(10000);
    ```

1. コードをビルドしてWio Terminalにアップロードします。

    > ⚠️ 必要であれば、 [プロジェクト1、レッスン1のPlatformIOプロジェクト作成手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. アップロードしたら、シリアルモニターで土壌水分を確認できます。土に水を加えるか、センサーを土から取り出して、値が変化することを確認してください。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    上記の出力例では、水を加えると電圧が下がることがわかります。

> 💁 このコードは、 [コード/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) フォルダーにあります。

😀 土壌水分センサーのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->