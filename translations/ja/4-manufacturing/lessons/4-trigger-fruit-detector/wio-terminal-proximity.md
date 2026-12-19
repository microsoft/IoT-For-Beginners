# 近接を検知する - Wio Terminal

このレッスンでは、Wio Terminal に近接センサーを追加し、そこから距離を読み取ります。

## ハードウェア

Wio Terminal には近接センサーが必要です。

使用するセンサーは [Grove Time of Flight 距離センサー](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)です。このセンサーはレーザー測距モジュールを使用して距離を検知します。測定範囲は 10 mm～2000 mm (1 cm～2 m)で、この範囲内の値をかなり正確に報告します。ただし、1000 mm を超える距離は 8109 mm と報告されます。

レーザー測距器はセンサーの背面、Grove ソケットとは反対側にあります。

これは I<sup>2</sup>C センサーです。

### Time of Flight センサーを接続する

Grove Time of Flight センサーは Wio Terminal に接続できます。

#### タスク - Time of Flight センサーを接続する

Time of Flight センサーを接続します。

![Grove Time of Flight センサー](../../../../../translated_images/ja/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove ケーブルの一端を Time of Flight センサーのソケットに差し込みます。向きは一方向にしか差し込めません。

1. Wio Terminal をコンピューターやその他の電源から取り外した状態で、Grove ケーブルのもう一端を、画面を見たときに左側にある Wio Terminal の Grove ソケットに接続します。このソケットは電源ボタンに最も近い位置にあります。これはデジタルと I<sup>2</sup>C を兼ねたソケットです。

![左側のソケットに接続された Grove Time of Flight センサー](../../../../../translated_images/ja/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. これで Wio Terminal をコンピューターに接続できます。

## Time of Flight センサーをプログラムする

これで、接続した Time of Flight センサーを使用するよう Wio Terminal をプログラムできます。

### タスク - Time of Flight センサーをプログラムする

1. PlatformIO を使って新しい Wio Terminal プロジェクトを作成します。このプロジェクトの名前を `distance-sensor`にします。 `setup` 関数にコードを追加して、シリアルポートを設定します。

1. Seeed Grove Time of Flight 距離センサーライブラリのライブラリ依存関係を、プロジェクトの `platformio.ini` ファイルに追加します：

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. ファイル `main.cpp`で、既存の include ディレクティブの下に次を追加し、 `Seeed_vl53l0x` クラスのインスタンスを宣言して Time of Flight センサーとやり取りできるようにします：

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. の末尾に次を追加して、 `setup` 関数でセンサーを初期化します：

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. 以下の `loop` 関数内で、センサーから値を読み取ります：

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    このコードは、データを読み込むためのデータ構造を初期化し、それを `PerformSingleRangingMeasurement` メソッドに渡します。そこに距離の測定値が格納されます。

1. この下に、距離の測定値を出力し、1 秒間待機するコードを記述します：

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. このコードをビルドしてアップロードし、実行します。シリアルモニターで距離の測定値を確認できます。センサーの近くに物体を置くと、距離の測定値が表示されます：

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距器はセンサーの背面にあるため、距離を測定するときは正しい側を使ってください。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ja/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 このコードは [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) フォルダーにあります。

😀 近接センサープログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->