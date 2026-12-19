# 温度を測定する - Wio Terminal

このレッスンでは、Wio Terminalに温度センサーを追加し、温度の値を読み取ります。

## ハードウェア

Wio Terminalには温度センサーが必要です。

ここで使用するセンサーは [DHT11湿度・温度センサー](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)で、1つのパッケージに2つのセンサーを組み合わせています。これはかなり一般的なセンサーで、市販品には温度、湿度、場合によっては大気圧も測定できるものがあります。温度センサー部分は負の温度係数を持つ (NTC) サーミスターです。温度が上昇すると抵抗値が下がるサーミスターです。

これはデジタルセンサーなので、温度と湿度のデータを含むデジタル信号を生成するADCが内蔵されており、マイクロコントローラーがその信号を読み取れます。

### 温度センサーを接続する

Grove温度センサーは、Wio Terminalのデジタルポートに接続できます。

#### 課題 - 温度センサーを接続する

温度センサーを接続します。

![Grove温度センサー](../../../../../translated_images/ja/grove-dht11.07f8eafceee17004.webp)

1. Groveケーブルの一端を、湿度・温度センサーのソケットに差し込みます。向きは一方向にしか合いません。

1. Wio Terminalをコンピューターやその他の電源から取り外した状態で、画面を見て右側にあるGroveソケットに、Groveケーブルのもう一端を接続します。これは電源ボタンから最も離れたソケットです。

![Grove温度センサーを右側のソケットに接続した状態](../../../../../translated_images/ja/wio-temperature-sensor.2934928f38c7f79a.webp)

## 温度センサーをプログラムする

これで、接続した温度センサーを使うようにWio Terminalをプログラムできます。

### 課題 温度センサーをプログラムする

デバイスをプログラムします。

1. PlatformIOを使って新しいWio Terminalプロジェクトを作成します。このプロジェクトに名前を付けます `temperature-sensor`。シリアルポートを設定するため、 `setup` 関数にコードを追加します。

    > ⚠️ 必要であれば、 [プロジェクト1、レッスン1のPlatformIOプロジェクト作成手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove Humidity and Temperatureセンサーライブラリの依存関係を、プロジェクトの `platformio.ini` ファイルに追加します。

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ 必要であれば、 [プロジェクト1、レッスン4のPlatformIOプロジェクトへのライブラリ追加手順を参照してください](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. 以下の `#include` ディレクティブを、ファイル先頭の既存の `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    このコードは、センサーとのやり取りに必要なファイルをインポートします。 `DHT.h` ヘッダーファイルにはセンサー自体のコードが含まれており、 `SPI.h` ヘッダーを追加することで、アプリのコンパイル時にセンサーとの通信に必要なコードがリンクされます。

1. 関数の前に、`setup` DHTセンサーを宣言します。

    ```cpp
    DHT dht(D0, DHT11);
    ```

    これは、 `DHT` クラスのインスタンスを宣言します。このクラスは、 <strong>デ</strong>ジタル <strong>湿</strong>度および <strong>温</strong>度センサーを管理します。これはポート `D0`に接続されています。Wio Terminalの右側にあるGroveソケットです。2番目のパラメーターは、使用するセンサーが *DHT11* センサーであることをコードに伝えます。使用するライブラリは、このセンサーのほかの型にも対応しています。

1. 関数に、シリアル接続を設定するコードを追加します。 `setup` 関数に、シリアル接続を設定するコードを追加します。

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. 関数の最後で、最後の `setup` の後に、DHTセンサーを起動する呼び出しを追加します。 `delay`の後に、DHTセンサーを起動する呼び出しを追加します。

    ```cpp
    dht.begin();
    ```

1. 関数に、センサーを呼び出して温度をシリアルポートに出力するコードを追加します。 `loop` 関数に、センサーを呼び出して温度をシリアルポートに出力するコードを追加します。

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    このコードは、2つのfloat型要素を持つ空の配列を宣言し、それを `readTempAndHumidity` の呼び出しに渡します。 `DHT` インスタンス上でこの呼び出しを行うと、配列に2つの値が格納されます。湿度は配列の0番目の要素に入ります (C++の配列は0から始まるため、0番目の要素が配列の「最初」の要素であることを覚えておいてください)。温度は1番目の要素に入ります。

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. コードをビルドしてWio Terminalに書き込みます。

    > ⚠️ 必要であれば、 [プロジェクト1、レッスン1のPlatformIOプロジェクト作成手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 書き込みが完了したら、シリアルモニターで温度を確認できます。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 このコードは [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) フォルダーにあります。

😀 温度センサープログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->