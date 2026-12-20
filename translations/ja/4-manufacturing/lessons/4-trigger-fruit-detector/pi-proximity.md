# 近接を検出する - Raspberry Pi

このレッスンでは、Raspberry Piに近接センサーを追加し、距離を読み取ります。

## ハードウェア

Raspberry Piには近接センサーが必要です。

ここでは、次のセンサーを使用します。 [Grove Time of Flight距離センサー](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)このセンサーはレーザー測距モジュールを使って距離を検出します。測定範囲は10 mm～2000 mm (1 cm～2 m)で、その範囲内の値をかなり正確に報告します。ただし、1000 mmを超える距離は8109 mmとして報告されます。

レーザー測距器はセンサーの背面、Groveソケットとは反対側にあります。

これは I<sup>2</sup>C センサーです。

### Time of Flightセンサーを接続する

Grove Time of FlightセンサーはRaspberry Piに接続できます。

#### タスク - Time of Flightセンサーを接続する

Time of Flightセンサーを接続します。

![Grove Time of Flightセンサー](../../../../../translated_images/ja/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Groveケーブルの一方の端をTime of Flightセンサーのソケットに差し込みます。向きは一通りしかありません。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一方の端を、<sup>2</sup>ソケットのうち、 **I<sup>2</sup>C** と表示されたものに接続します。これらのソケットは、Piに取り付けられたGrove Base hatの下段にあり、GPIOピンとは反対側、カメラケーブル用スロットの隣にあります。

![I²Cソケットに接続されたGrove Time of Flightセンサー](../../../../../translated_images/ja/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Time of Flightセンサーをプログラムする

これで、Raspberry Piから接続したTime of Flightセンサーを使うプログラムを作成できます。

### タスク - Time of Flightセンサーをプログラムする

デバイスをプログラムします。

1. Piの電源を入れ、起動するまで待ちます。

1. 次の `fruit-quality-detector` コードをVS Codeで開きます。Pi上で直接開くか、Remote SSH拡張機能を使って接続します。

1. VL53L0X Time-of-Flight距離センサーを操作するPythonパッケージ、rpi-vl53l0x Pipパッケージをインストールします。次のpipコマンドを使ってインストールします。

    ```sh
    pip install rpi-vl53l0x
    ```

1. このプロジェクトに、次の名前の新しいファイルを作成します: `distance-sensor.py`.

    > 💁 複数のIoTデバイスを簡単にシミュレートするには、それぞれを別のPythonファイルに記述し、同時に実行します。

1. このファイルに次のコードを追加します。

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    これはGrove I<sup>2</sup>Cバスライブラリと、Grove Time of Flightセンサーに内蔵された中核となるセンサーハードウェア用のライブラリをインポートします。

1. その下に、センサーにアクセスするための次のコードを追加します。

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    このコードは、Grove I<sup>2</sup>Cバスを使って距離センサーを宣言し、センサーを起動します。

1. 最後に、距離を読み取る無限ループを追加します。

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    このコードは、センサーから読み取り可能な値が得られるまで待ち、その値をコンソールに出力します。

1. このコードを実行します。

    > 💁 このファイルの名前は `distance-sensor.py`! Pythonで実行してください。次の方法では実行しないでください： `app.py`.

1. コンソールに距離の測定値が表示されます。センサーの近くに物体を置くと、距離の測定値が表示されます。

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距器はセンサーの背面にあります。距離を測るときは、正しい面を使ってください。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ja/time-of-flight-banana.079921ad8b1496e4.webp)

> このコードは [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) フォルダーにあります。

😀 近接センサーのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->