# ナイトライトを作る - 仮想IoTハードウェア

このレッスンでは、仮想IoTデバイスにLEDを追加し、それを使ってナイトライトを作成します。

## 仮想ハードウェア

ナイトライトには、CounterFitアプリで作成するアクチュエーターが1つ必要です。

アクチュエーターは **LED**. 物理的なIoTデバイスでは、これは [発光ダイオード](https://wikipedia.org/wiki/Light-emitting_diode) と呼ばれ、電流が流れると光を発します。これはオンとオフの2つの状態を持つデジタルアクチュエーターです。値1を送るとLEDが点灯し、0を送ると消灯します。

ナイトライトのロジックを擬似コードで表すと、次のようになります。

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### CounterFitにアクチュエーターを追加する

仮想LEDを使うには、CounterFitアプリに追加する必要があります

#### タスク - CounterFitにアクチュエーターを追加する

CounterFitアプリにLEDを追加します。

1. この課題の前のパートで起動したCounterFitウェブアプリが実行中であることを確認してください。実行中でない場合は起動し、光センサーをもう一度追加します。

1. LEDを作成します:

    1. 「 <em>アクチュエーターを作成</em> 」ボックスの「 <em>アクチュエーター</em> 」ペインで、「 <em>アクチュエーターの種類</em> 」ボックスを開き、「 *LED*.

    1. 」を選択します。「 <em>ピン</em> 」を設定します。「 *5*

    1. 「 <strong>追加</strong> 」ボタンを選択して、Pin 5にLEDを作成します

    ![LEDの設定](../../../../../translated_images/ja/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LEDが作成され、アクチュエーターの一覧に表示されます。

    ![作成されたLED](../../../../../translated_images/ja/counterfit-led.c0ab02de6d256ad8.webp)

    LEDを作成したら、 <em>色</em> ピッカーを使って色を変更できます。色を選択したら、「 <strong>設定</strong> 」ボタンを選択して色を変更します。

### ナイトライトをプログラムする

CounterFitの光センサーとLEDを使って、ナイトライトをプログラムできるようになりました。

#### タスク - ナイトライトをプログラムする

ナイトライトをプログラムします。

1. この課題の前のパートで作成したナイトライトのプロジェクトをVS Codeで開きます。必要に応じてターミナルを終了して作り直し、仮想環境を使って実行されていることを確認します。

1. 次の `app.py` ファイルを開きます

1. 次のコードを `app.py` ファイルに追加して、接続に必要なライブラリをインポートします。他の `import` 行の下、ファイルの先頭に追加してください。

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    この `from counterfit_shims_grove.grove_led import GroveLed` 文は `GroveLed` CounterFit Grove shim Pythonライブラリからインポートします。このライブラリには、CounterFitアプリで作成したLEDとやり取りするコードが含まれています。

1. 次のコードを `light_sensor` 宣言の後に追加し、LEDを管理するクラスのインスタンスを作成します:

    ```python
    led = GroveLed(5)
    ```

    この行は `led = GroveLed(5)` クラスのインスタンスを作成し、 `GroveLed` クラスをピン **5** に接続します。これはLEDが接続されているCounterFit Groveのピンです。

1. 内部にチェックを追加します。 `while` ループ内で、 `time.sleep` の前に光量を確認してLEDをオンまたはオフにする処理を追加します:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    このコードは `light` の値を確認します。これが300未満の場合は、 `on` クラスの `GroveLed` メソッドを呼び出します。このメソッドはデジタル値1をLEDに送信して点灯させます。光量が300以上の場合は、 `off` メソッドを呼び出し、デジタル値0を送信してLEDを消灯させます。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. VS Codeのターミナルで次のコマンドを実行し、Pythonアプリを起動します:

    ```sh
    python3 app.py
    ```

    光量の値がコンソールに出力されます。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. 次の <em>値</em> または <em>ランダム</em> 設定を変更し、光量を300より上または下に変化させます。LEDが点灯したり消灯したりします。

![光量の変化に合わせて、CounterFitアプリのLEDが点灯・消灯する様子](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 このコードは [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) フォルダーにあります。

😀 ナイトライトのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->