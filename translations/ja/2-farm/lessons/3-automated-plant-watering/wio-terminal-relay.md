# リレーを制御する - Wio Terminal

このレッスンでは、土壌水分センサーに加えてリレーをWio Terminalに接続し、土壌水分レベルに応じて制御します。

## ハードウェア

Wio Terminalにリレーを接続します。

使用するリレーは [Groveリレー](https://www.seeedstudio.com/Grove-Relay.html)です。これは常開リレーで、 (リレーに信号が送られていないときは、出力回路が開いている、つまり切断されている状態です) 。最大250V、10Aの出力回路に対応しています。

これはデジタルアクチュエーターなので、Wio Terminalのデジタルピンに接続します。複合アナログ/デジタルポートは土壌水分センサーですでに使用されているため、もう一方のポートに接続します。このポートは複合I<sub>2</sub>Cおよびデジタルポートです。

### リレーを接続する

GroveリレーはWio Terminalのデジタルポートに接続できます。

#### タスク

リレーを接続します。

![Groveリレー](../../../../../translated_images/ja/grove-relay.d426958ca210fbd0.webp)

1. Groveケーブルの一端をリレーのソケットに差し込みます。向きは一方向にしか合いません。

1. Wio Terminalをコンピューターやその他の電源から取り外した状態で、画面を見たときにWio Terminalの左側にあるGroveソケットに、Groveケーブルのもう一端を接続します。土壌水分センサーは右側のソケットに接続したままにします。

![左側のソケットにGroveリレー、右側のソケットに土壌水分センサーを接続した状態](../../../../../translated_images/ja/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. 前のレッスンですでに行っていない場合は、土壌水分センサーを土に差し込みます。

## リレーをプログラムする

これで、接続したリレーを使うようにWio Terminalをプログラムできます。

### タスク

デバイスをプログラムします。

1. 前回のレッスンの `soil-moisture-sensor` プロジェクトをVS Codeでまだ開いていない場合は開いてください。このプロジェクトにコードを追加していきます。

2. このアクチュエーター用のライブラリはありません。高または低の信号で制御するデジタルアクチュエーターです。オンにするには、ピンにHIGH信号を送ります (3.3V)。オフにするには、LOW信号を送ります (0V)。これはArduino組み込みの [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) 関数を使って実行できます。まず、次のコードを `setup` 関数の末尾に追加して、複合I<sub>2</sub>C/デジタルポートを出力ピンとして設定し、リレーに電圧を送ります。

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` は複合I<sub>2</sub>C/デジタルポートのポート番号です。

1. リレーが正しく動作するかテストするには、次のコードを `loop` 関数の最後の `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    このコードは、リレーが接続されたピンにHIGH信号を書き込んでオンにし、500ミリ秒待機します (（0.5秒）)後、LOW信号を書き込んでリレーをオフにします。

1. コードをビルドしてWio Terminalにアップロードします。

1. アップロードすると、リレーは10秒ごとにオンとオフを切り替え、オンとオフの間には0.5秒の間隔ができます。リレーがオンになり、続いてオフになるときにカチッという音が聞こえます。リレーがオンの間はGroveボード上のLEDが点灯し、オフになると消灯します。

    ![リレーがオンとオフを切り替える様子](../../../../../images/relay-turn-on-off.gif)

## 土壌水分に応じてリレーを制御する

リレーが動作するようになったので、土壌水分の測定値に応じて制御できます。

### タスク

リレーを制御します。

1. リレーのテスト用に追加した3行のコードを削除し、次のコードに置き換えます。

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    このコードは土壌水分センサーから土壌水分レベルを確認します。値が450を超えるとリレーをオンにし、450を下回るとオフにします。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. コードをビルドしてWio Terminalにアップロードします。

1. シリアルモニターでデバイスを監視します。土壌水分レベルに応じてリレーがオンまたはオフになるのがわかります。乾いた土で試してから、水を加えてみてください。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> このコードは [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) フォルダーにあります。

😀 土壌水分センサーでリレーを制御するプログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->