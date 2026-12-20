# 夜間照明を作る - Raspberry Pi

このレッスンでは、Raspberry Piに光センサーを追加します。

## ハードウェア

このレッスンで使用するセンサーは <strong>光センサー</strong> で、光を電気信号に変換するために [フォトダイオード](https://wikipedia.org/wiki/Photodiode) を使用します。これはアナログセンサーで、0～1,000の整数値を送信して相対的な光量を示します。この値は標準的な測定単位には対応していません。たとえば [ルクス](https://wikipedia.org/wiki/Lux).

光センサーは外付けのGroveセンサーで、Raspberry PiのGrove Base Hatに接続する必要があります。

### 光センサーを接続する

光量の検出に使用するGrove光センサーをRaspberry Piに接続する必要があります。

#### タスク - 光センサーを接続する

光センサーを接続する

![Grove光センサー](../../../../../translated_images/ja/grove-light-sensor.b8127b7c434e632d.webp)

1. Groveケーブルの片端を光センサーモジュールのソケットに差し込みます。向きは一方向にしか入りません。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一方の端を、次の表示があるアナログソケットに接続します **A0** Piに取り付けられたGrove Base Hat上のソケットです。このソケットは、GPIOピンの隣にあるソケット列の右から2番目です。

![A0ソケットに接続されたGrove光センサー](../../../../../translated_images/ja/pi-light-sensor.66cc1e31fa48cd7d.webp)

## 光センサーをプログラムする

これでGrove光センサーを使ってデバイスをプログラムできます。

### タスク - 光センサーをプログラムする

デバイスをプログラムします。

1. Piの電源を入れ、起動するまで待ちます

1. この課題の前のパートで作成した夜間照明プロジェクトを、Pi上で直接実行するか、Remote SSH拡張機能を使って接続したVS Codeで開きます。

1. 次を開きます `app.py` ファイルを開き、すべてのコードを削除します

1. 次のコードを `app.py` ファイルに追加して、必要なライブラリをインポートします。

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    この `import time` 文は `time` この課題の後半で使用するモジュールをインポートします。

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. 上記のコードの後に次のコードを追加して、光センサーを管理するクラスのインスタンスを作成します。

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    この行は `light_sensor = GroveLightSensor(0)` を作成し、 `GroveLightSensor` クラスをピン **A0** に接続します。これは光センサーが接続されているアナログGroveピンです。

1. 上記のコードの後に無限ループを追加して、光センサーの値を読み取り、コンソールに表示します。

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    これにより、0～1,023の範囲で現在の光量を、次の `light` クラスの `GroveLightSensor` プロパティを使って読み取ります。このプロパティはピンからアナログ値を読み取ります。その値がコンソールに表示されます。

1. の最後に1秒間の短いスリープを追加します。 `loop` 光量を常に確認する必要はありません。スリープを入れると、デバイスの消費電力を抑えられます。

    ```python
    time.sleep(1)
    ```

1. VS Codeのターミナルから、次のコマンドを実行してPythonアプリを起動します。

    ```sh
    python3 app.py
    ```

    光量の値がコンソールに出力されます。光センサーを覆ったり、覆いを外したりすると、値が変化します。

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 このコードは [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) フォルダーにあります。

😀 夜間照明プログラムへのセンサーの追加に成功しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->