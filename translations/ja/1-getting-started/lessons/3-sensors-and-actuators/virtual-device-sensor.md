# ナイトライトを作成する - 仮想IoTハードウェア

このレッスンでは、仮想IoTデバイスに光センサーを追加します。

## 仮想ハードウェア

ナイトライトには、CounterFitアプリで作成するセンサーが1つ必要です。

このセンサーは <strong>光センサー</strong>. です。物理的なIoTデバイスでは、これは [フォトダイオード](https://wikipedia.org/wiki/Photodiode) で、光を電気信号に変換します。光センサーは、相対的な光量を示す整数値を送信するアナログセンサーです。この値は、標準的な測定単位（ [ルクス](https://wikipedia.org/wiki/Lux).

### CounterFitにセンサーを追加する

仮想光センサーを使用するには、CounterFitアプリに追加する必要があります

#### タスク - CounterFitにセンサーを追加する

CounterFitアプリに光センサーを追加します。

1. この課題の前のパートでCounterFit Webアプリが実行中であることを確認してください。実行されていない場合は起動します。

1. 光センサーを作成します：

    1. 「 <em>センサーの作成</em> 」ボックスの <em>センサー</em> ペインで、 <em>センサーの種類</em> ボックスを展開し、 <em>光</em>.

    1. は <em>単位</em> を <em>単位なし</em>

    1. に設定したままにします。 <em>ピン</em> が *0*

    1. 「 <strong>追加</strong> 」ボタンを選択して、ピン0に光センサーを作成します

    ![光センサーの設定](../../../../../translated_images/ja/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    光センサーが作成され、センサーの一覧に表示されます。

    ![作成された光センサー](../../../../../translated_images/ja/counterfit-light-sensor.5d0f5584df56b90f.webp)

## 光センサーをプログラムする

これで、組み込みの光センサーを使うようにデバイスをプログラムできます。

### タスク - 光センサーをプログラムする

デバイスをプログラムします。

1. この課題の前のパートで作成したナイトライトのプロジェクトをVS Codeで開きます。必要に応じて、ターミナルを終了して再作成し、仮想環境を使って実行されていることを確認します。

1. 次の `app.py` ファイル

1. 次のコードを `app.py` ファイルの先頭に追加します。他の `import` 文とともに、必要なライブラリをインポートします：

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    この `import time` 文はPythonの `time` モジュールをインポートします。このモジュールは、この課題の後半で使用します。

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. 光センサーを管理するクラスのインスタンスを作成するため、次のコードをファイルの末尾に追加します：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    この行は `light_sensor = GroveLightSensor(0)` クラスのインスタンスを作成し、ピン `GroveLightSensor` に接続します **0** 。これは、光センサーが接続されているCounterFit Groveピンです。

1. 上記のコードの後に無限ループを追加して、光センサーの値を読み取り、コンソールに表示します：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    これにより、 `light` プロパティを使って `GroveLightSensor` クラスから現在の光量を読み取ります。このプロパティはピンからアナログ値を読み取ります。その値がコンソールに表示されます。

1. の末尾に1秒間の短いスリープを追加します `while` ループ。光量を継続的に確認する必要はありません。スリープを入れると、デバイスの消費電力を抑えられます。

    ```python
    time.sleep(1)
    ```

1. VS Codeのターミナルで、次のコマンドを実行してPythonアプリを起動します：

    ```sh
    python3 app.py
    ```

    光の値がコンソールに出力されます。最初はこの値は0です。

1. CounterFitアプリで、アプリが読み取る光センサーの値を変更します。変更方法は次の2つです：

    <em> 光センサーの </em>値* ボックスに数値を入力し、 <strong>設定</strong> ボタンを選択します。入力した数値がセンサーから返される値になります。

    <em> 「 </em>ランダム<em> 」チェックボックスをオンにし、 </em>最小<em> 値と </em>最大<em> 値を入力してから、 <strong>設定</strong> ボタンを選択します。センサーが値を読み取るたびに、次の範囲からランダムな数値を読み取ります： </em>最小<em> から </em>最大*.

    設定した値がコンソールに出力されます。 <em>値</em> または <em>ランダム</em> の設定を変更して、値が変わるようにしてください。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 このコードは [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) フォルダーにあります。

😀 ナイトライトのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->