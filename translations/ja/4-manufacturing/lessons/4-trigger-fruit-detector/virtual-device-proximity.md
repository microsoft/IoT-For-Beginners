# 近接を検知する - 仮想IoTハードウェア

このレッスンでは、仮想IoTデバイスに近接センサーを追加し、そこから距離を読み取ります。

## ハードウェア

仮想IoTデバイスでは、シミュレーションされた距離センサーを使用します。

物理的なIoTデバイスでは、レーザー測距モジュールを搭載したセンサーを使用して距離を検知します。

### CounterFitに距離センサーを追加する

仮想距離センサーを使うには、CounterFitアプリに追加する必要があります

#### タスク - CounterFitに距離センサーを追加する

CounterFitアプリに距離センサーを追加します。

1. 次の `fruit-quality-detector` コードをVS Codeで開き、仮想環境が有効になっていることを確認します。

1. 距離センサーとやり取りできるCounterFit shimをインストールするため、追加のPipパッケージをインストールします。これは、 [rpi-vl53l0x Pipパッケージ](https://pypi.org/project/rpi-vl53l0x/)をシミュレートするものです。このPythonパッケージは、 [VL53L0X飛行時間型距離センサー](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)とやり取りします。仮想環境を有効にしたターミナルからインストールしてください。

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. CounterFit Webアプリが実行中であることを確認します

1. 距離センサーを作成します。

    1. の <em>センサーの作成</em> ボックスを <em>センサー</em> ペインで開き、 <em>センサーの種類</em> ボックスから <em>距離</em>.

    1. のままにします。 <em>単位</em> は `Millimeter`

    1. このセンサーはI<sup>2</sup>Cセンサーなので、アドレスを `0x29`に設定します。物理的なVL53L0Xセンサーを使用する場合、このアドレスはハードコードされています。

    1. を選択し、 <strong>追加</strong> ボタンを押して距離センサーを作成します

    ![距離センサーの設定](../../../../../translated_images/ja/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    距離センサーが作成され、センサー一覧に表示されます。

    ![作成された距離センサー](../../../../../translated_images/ja/counterfit-distance-sensor.079eefeeea0b68af.webp)

## 距離センサーをプログラムする

これで、仮想IoTデバイスをプログラムして、シミュレーションされた距離センサーを使えるようになりました。

### タスク - 飛行時間型センサーをプログラムする

1. 次の `fruit-quality-detector` プロジェクトに、次の名前で新しいファイルを作成します `distance-sensor.py`.

    > 💁 複数のIoTデバイスを簡単にシミュレートするには、それぞれ別のPythonファイルにして、同時に実行します。

1. 次のコードを使ってCounterFitへの接続を開始します。

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. その下に次のコードを追加します。

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    これは、VL53L0X飛行時間型センサー用のセンサーライブラリshimをインポートします。

1. この下に、センサーにアクセスするための次のコードを追加します。

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    このコードは距離センサーを宣言し、センサーを起動します。

1. 最後に、距離を読み取る無限ループを追加します。

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    このコードは、センサーから読み取れる値が用意されるまで待機し、その値をコンソールに出力します。

1. このコードを実行します。

    > 💁 このファイルの名前は `distance-sensor.py`! Pythonから実行してください。実行には `app.py`.

1. コンソールに距離の測定値が表示されます。CounterFitで値を変更すると、測定値も変化します。または、ランダムな値を使用してください。

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> このコードは [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) フォルダーにあります。

😀 近接センサーのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->