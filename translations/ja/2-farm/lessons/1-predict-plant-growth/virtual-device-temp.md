# 温度を測定する - 仮想IoTハードウェア

このレッスンでは、仮想IoTデバイスに温度センサーを追加します。

## 仮想ハードウェア

仮想IoTデバイスでは、シミュレートされたGroveデジタル湿度・温度センサーを使用します。これにより、このラボを物理的なGrove DHT11センサーを使う場合と同じように進められます。

このセンサーは <strong>温度センサー</strong> と <strong>湿度センサー</strong>, を組み合わせたものですが、このラボでは温度センサーの部分だけに注目します。物理的なIoTデバイスでは、温度センサーは [サーミスタ](https://wikipedia.org/wiki/Thermistor) であり、温度の変化に伴う抵抗の変化を検知して温度を測定します。温度センサーは通常、測定した抵抗値を内部で摂氏温度に変換するデジタルセンサーです (（またはケルビン、華氏）).

### CounterFitにセンサーを追加する

仮想湿度・温度センサーを使用するには、CounterFitアプリに2つのセンサーを追加する必要があります

#### タスク - CounterFitにセンサーを追加する

CounterFitアプリに湿度センサーと温度センサーを追加します。

1. コンピューター上に、次の名前のフォルダーを作成し、その中に新しいPythonアプリを作成します： `temperature-sensor` という名前の単一ファイル `app.py` とPython仮想環境を用意し、CounterFitのpipパッケージを追加します。

    > ⚠️ 必要に応じて、 [レッスン1のCounterFit Pythonプロジェクトの作成とセットアップ手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. DHT11センサー用のCounterFit shimをインストールするため、追加のPipパッケージをインストールします。仮想環境を有効にしたターミナルからインストールしてください。

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. CounterFitウェブアプリが実行中であることを確認します

1. 湿度センサーを作成します：

    1. 「 <em>センサーの作成</em> 」ボックスを <em>センサー</em> ペインで開き、 <em>センサーの種類</em> ボックスを展開して <em>湿度</em>.

    1. の <em>単位</em> は <em>パーセント</em>

    1. のままにします <em>ピン</em> が *5*

    1. に設定されていることを確認し、 <strong>追加</strong> ボタンを選択して、ピン5に湿度センサーを作成します

    ![湿度センサーの設定](../../../../../translated_images/ja/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    湿度センサーが作成され、センサー一覧に表示されます。

    ![作成された湿度センサー](../../../../../translated_images/ja/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. 温度センサーを作成します：

    1. 「 <em>センサーの作成</em> 」ボックスを <em>センサー</em> ペインで開き、 <em>センサーの種類</em> ボックスを展開して <em>温度</em>.

    1. の <em>単位</em> は <em>摂氏</em>

    1. のままにします <em>ピン</em> が *6*

    1. に設定されていることを確認し、 <strong>追加</strong> ボタンを選択して、ピン6に温度センサーを作成します

    ![温度センサーの設定](../../../../../translated_images/ja/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    温度センサーが作成され、センサー一覧に表示されます。

    ![作成された温度センサー](../../../../../translated_images/ja/counterfit-temperature-sensor.f0560236c96a9016.webp)

## 温度センサーアプリをプログラムする

CounterFitセンサーを使って、温度センサーアプリをプログラムできるようになりました。

### タスク - 温度センサーアプリをプログラムする

温度センサーアプリをプログラムします。

1. が `temperature-sensor` VS Codeで開いていることを確認します

1. ファイルを `app.py` 開きます

1. 次のコードを `app.py` の先頭に追加し、アプリをCounterFitに接続します：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 次のコードを `app.py` ファイルに追加して、必要なライブラリをインポートします：

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    この `from seeed_dht import DHT` 文は、 `DHT` モジュールのshimを使用して仮想Grove温度センサーとやり取りするためのセンサークラスをインポートします。 `counterfit_shims_seeed_python_dht` モジュールからの

1. 上記のコードの後に次のコードを追加して、仮想湿度・温度センサーを管理するクラスのインスタンスを作成します：

    ```python
    sensor = DHT("11", 5)
    ```

    これにより、仮想 `DHT` センサーを管理するクラスのインスタンスが宣言されます。 <strong>デ</strong>ジタル <strong>湿</strong>度および <strong>温</strong>度センサーです。最初のパラメーターは、使用するセンサーが仮想の *DHT11* センサーであることをコードに伝えます。2番目のパラメーターは、センサーが接続されているポートをコードに伝えます。 `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. 上記のコードの後に無限ループを追加して、温度センサーの値をポーリングし、コンソールに出力します：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    を呼び出すと `sensor.read()` 湿度と温度のタプルが返されます。必要なのは温度の値だけなので、湿度は無視します。その後、温度の値をコンソールに出力します。

1. の末尾に10秒間の短いスリープを追加します。 `loop` 温度の値を連続して確認する必要はありません。スリープさせることで、デバイスの消費電力を抑えられます。

    ```python
    time.sleep(10)
    ```

1. 仮想環境を有効にした状態でVS Codeのターミナルから次のコマンドを実行し、Pythonアプリを起動します：

    ```sh
    python app.py
    ```

1. CounterFitアプリで、アプリが読み取る温度センサーの値を変更します。次の2つの方法のいずれかで変更できます：

    <em> 温度センサーの </em>値* ボックスに数値を入力し、 <strong>設定</strong> ボタンを選択します。入力した数値が、センサーから返される値になります。

    <em> 「 </em>ランダム<em> 」チェックボックスをオンにし、 </em>最小値<em> と </em>最大値<em> を入力してから、 <strong>設定</strong> ボタンを選択します。センサーが値を読み取るたびに、 </em>最小値<em> から </em>最大値*.

    の間のランダムな数値が読み取られます。 *設定した値がコンソールに表示されます。* 値 <em>または</em> ランダム設定を変更して、値の変化を確認してください。

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 このコードは [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) フォルダーにあります。

😀 温度センサープログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->