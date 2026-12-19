# ナイトライトを作る - Raspberry Pi

このレッスンでは、Raspberry PiにLEDを追加し、それを使ってナイトライトを作ります。

## ハードウェア

ナイトライトにはアクチュエーターが必要です。

アクチュエーターは **LED**, 、つまり [発光ダイオード](https://wikipedia.org/wiki/Light-emitting_diode) で、電流が流れると光を放ちます。これはオンとオフの2つの状態を持つデジタルアクチュエーターです。値1を送るとLEDが点灯し、0を送ると消灯します。LEDは外付けのGroveアクチュエーターなので、Raspberry PiのGrove Base Hatに接続する必要があります。

ナイトライトのロジックを疑似コードで表すと、次のようになります。

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LEDを接続する

Grove LEDは複数のLEDがセットになったモジュールとして提供されており、好きな色を選べます。

#### タスク - LEDを接続する

LEDを接続します。

![Grove LED](../../../../../translated_images/ja/grove-led.6c853be93f473cf2.webp)

1. 好きなLEDを選び、LEDモジュールの2つの穴に脚を差し込みます。

    LEDは発光ダイオードであり、ダイオードは電流を一方向にしか流せない電子部品です。そのため、LEDは正しい向きに接続する必要があります。逆向きに接続すると動作しません。

    LEDの脚の一方はプラス端子、もう一方はマイナス端子です。LEDは完全な円形ではなく、片側が少し平らになっています。平らな側がマイナス端子です。LEDをモジュールに接続するときは、丸みのある側のピンをモジュール外側の「 **+** 」と表示されたソケットに接続し、平らな側のピンをモジュール中央寄りのソケットに接続してください。

1. LEDモジュールには、明るさを調整できる回転式のつまみがあります。まずは小さなプラスドライバーを使って、反時計回りに止まるまで回し、明るさを最大にしてください。

1. Groveケーブルの一端をLEDモジュールのソケットに差し込みます。差し込める向きは一方向だけです。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一端を、次の表示があるデジタルソケットに接続します。 **D5** Piに取り付けたGrove Base Hat上のソケットです。このソケットは、GPIOピンの隣のソケット列で左から2番目です。

![ソケットD5に接続されたGrove LED](../../../../../translated_images/ja/pi-led.97f1d474981dc35d.webp)

## ナイトライトをプログラムする

これで、Grove光センサーとGrove LEDを使ってナイトライトをプログラムできます。

### タスク - ナイトライトをプログラムする

ナイトライトをプログラムします。

1. Piの電源を入れ、起動するまで待ちます

1. この課題の前のパートで作成したナイトライトのプロジェクトをVS Codeで開きます。Pi上で直接実行するか、Remote SSH拡張機能を使って接続してください。

1. 次のコードを追加します。 `app.py` ファイルに必要なライブラリをインポートします。このコードは、ほかの `import` 行の下、ファイルの先頭に追加してください。

    ```python
    from grove.grove_led import GroveLed
    ```

    この `from grove.grove_led import GroveLed` 文は、Grove Pythonライブラリから `GroveLed` をインポートします。このライブラリには、Grove LEDとやり取りするためのコードが含まれています。

1. 次のコードを追加します。 `light_sensor` 宣言の後に追加して、LEDを管理するクラスのインスタンスを作成します。

    ```python
    led = GroveLed(5)
    ```

    次の行は `led = GroveLed(5)` クラスのインスタンスを作成し、ピン `GroveLed` に接続します。 **D5** は、LEDが接続されているデジタルGroveピンです。

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 次の中にチェックを追加します。 `while` ループ内で、次の `time.sleep` の前に追加し、明るさを確認してLEDを点灯または消灯します。

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    このコードは `light` の値を確認します。値が300未満の場合、 `on` クラスのメソッドを呼び出し、 `GroveLed` LEDにデジタル値1を送信して点灯させます。明るさの値が300以上の場合は、 `off` メソッドを呼び出し、LEDにデジタル値0を送信して消灯させます。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. VS Codeのターミナルから次のコマンドを実行して、Pythonアプリを起動します。

    ```sh
    python3 app.py
    ```

    明るさの値がコンソールに出力されます。

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. 光センサーを覆ったり、覆いを外したりします。明るさが300以下になるとLEDが点灯し、300を超えると消灯することを確認してください。

    > 💁 LEDが点灯しない場合は、正しい向きに接続されていることと、回転式のつまみが最大に設定されていることを確認してください。

![明るさの変化に応じて点灯・消灯する、Piに接続されたLED](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 このコードは [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) フォルダーにあります。

😀 ナイトライトのプログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->