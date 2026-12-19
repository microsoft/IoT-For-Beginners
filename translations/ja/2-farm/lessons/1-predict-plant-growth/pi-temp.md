# 温度を測定する - Raspberry Pi

このレッスンでは、Raspberry Piに温度センサーを追加します。

## ハードウェア

ここで使用するセンサーは [DHT11湿度・温度センサー](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)です。1つのパッケージに2つのセンサーが組み込まれています。この種のセンサーはかなり一般的で、温度、湿度、場合によっては大気圧も測定できる市販センサーが数多くあります。温度センサーの部品は負の温度係数を持つ (NTC) サーミスターです。サーミスターは、温度が上がると抵抗が下がります。

これはデジタルセンサーなので、温度と湿度のデータを含むデジタル信号を生成するオンボードADCを備えており、マイクロコントローラーが読み取ることができます。

### 温度センサーを接続する

Grove温度センサーはRaspberry Piに接続できます。

#### 課題

温度センサーを接続する

![Grove温度センサー](../../../../../translated_images/ja/grove-dht11.07f8eafceee17004.webp)

1. Groveケーブルの一端を、湿度・温度センサーのソケットに差し込みます。向きは一方向にしか合いません。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一端を、デジタルソケットに接続します。ソケットには **D5** と記されています。これは、Piに取り付けられたGrove Base HATのGPIOピンの隣のソケット列で、左から2番目にあります。

![Grove温度センサーをソケットA0に接続した状態](../../../../../translated_images/ja/pi-temperature-sensor.3ff82fff672c8e56.webp)

## 温度センサーをプログラムする

これで、接続した温度センサーを使うようにデバイスをプログラムできます。

### 課題

デバイスをプログラムします。

1. Piの電源を入れ、起動するまで待ちます

1. Pi上で直接、またはRemote SSH拡張機能を使って接続し、VS Codeを起動します。

    > ⚠️ 必要に応じて、 [レッスン1のVS Codeのセットアップと起動手順](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. ターミナルから、 `pi` ユーザーのホームディレクトリに、次の名前のフォルダーを作成します `temperature-sensor`。このフォルダー内に、次の名前のファイルを作成します `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. このフォルダーをVS Codeで開きます

1. 温度・湿度センサーを使うには、追加のPipパッケージをインストールする必要があります。VS Codeのターミナルから、次のコマンドを実行してPiにこのPipパッケージをインストールします。

    ```sh
    pip3 install seeed-python-dht
    ```

1. 次のコードを `app.py` ファイルに追加し、必要なライブラリをインポートします。

    ```python
    import time
    from seeed_dht import DHT
    ```

    この `from seeed_dht import DHT` 文は、 `DHT` モジュールからGrove温度センサーとやり取りするための `seeed_dht` センサークラスをインポートします。

1. 上記のコードの後に次のコードを追加し、温度センサーを管理するクラスのインスタンスを作成します。

    ```python
    sensor = DHT("11", 5)
    ```

    これは、 `DHT` クラスのインスタンスを宣言します。このクラスは、次のセンサーを管理します。 **D**igital **H**umidityおよび **T**emperatureセンサーです。最初のパラメーターは、使用するセンサーが *DHT11* センサーであることをコードに伝えます。使用しているライブラリは、このセンサーの他の種類にも対応しています。2番目のパラメーターは、センサーがGrove Base HATのデジタルポート `D5` に接続されていることをコードに伝えます。

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 上記のコードの後に無限ループを追加し、温度センサーの値を取得してコンソールに出力します。

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    この呼び出しは、 `sensor.read()` 湿度と温度のタプルを返します。必要なのは温度の値だけなので、湿度は無視します。その後、温度の値をコンソールに出力します。

1. の末尾に10秒間の短いスリープを追加します。温度を連続して確認する必要はありません。スリープを入れると、デバイスの消費電力を抑えられます。 `loop` 温度の変化を確認する頻度は低くてよいため、

    ```python
    time.sleep(10)
    ```

1. VS Codeのターミナルから次のコマンドを実行し、Pythonアプリを起動します。

    ```sh
    python3 app.py
    ```

    コンソールに温度の値が出力されるはずです。親指で押さえたり、扇風機を当てたりしてセンサーを温め、値が変化することを確認してください。

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 このコードは [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) フォルダーにあります。

😀 温度センサーのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->