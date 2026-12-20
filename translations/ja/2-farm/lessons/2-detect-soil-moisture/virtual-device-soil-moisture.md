# 土壌水分を測定する - 仮想 IoT ハードウェア

このレッスンでは、仮想 IoT デバイスに静電容量式土壌水分センサーを追加し、そこから値を読み取ります。

## 仮想ハードウェア

仮想 IoT デバイスでは、シミュレートされた Grove 静電容量式土壌水分センサーを使用します。これにより、この演習は物理的な Grove 静電容量式土壌水分センサーを搭載した Raspberry Pi を使用する場合と同じになります。

物理的な IoT デバイスでは、土壌水分センサーとして静電容量式センサーを使用します。これは土壌の静電容量を検出して土壌水分を測定するもので、静電容量は土壌水分の変化に伴って変化します。土壌水分が増えると、電圧は低下します。

これはアナログセンサーなので、シミュレートされた 10 ビット ADC を使用して 1～1,023 の値を報告します。

### CounterFit に土壌水分センサーを追加する

仮想土壌水分センサーを使用するには、CounterFit アプリに追加する必要があります

#### タスク - CounterFit に土壌水分センサーを追加する

CounterFit アプリに土壌水分センサーを追加します。

1. コンピューター上に、次の名前のフォルダーを作成して新しい Python アプリを作成し `soil-moisture-sensor` という名前のファイルを 1 つだけ含め `app.py` 、Python 仮想環境を作成し、CounterFit の pip パッケージを追加します。

    > ⚠️必要に応じて、 [レッスン 1 の CounterFit Python プロジェクトの作成と設定手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. CounterFit Web アプリが実行中であることを確認します

1. 土壌水分センサーを作成します：

    1. 「 <em>センサーを作成</em> 」ボックスで、「 <em>センサー</em> 」ペインの「 <em>センサーの種類</em> 」ボックスをドロップダウンして、「 <em>土壌水分</em>.

    1. 「 <em>単位</em> 」を *NoUnits に設定したままにします。*

    1. 「 *Pin* 」が *0*

    1. 「 <strong>追加</strong> 」ボタンを選択して <em>土壌水分</em> センサーを Pin 0 に作成します

    ![土壌水分センサーの設定](../../../../../translated_images/ja/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    土壌水分センサーが作成され、センサー一覧に表示されます。

    ![作成された土壌水分センサー](../../../../../translated_images/ja/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## 土壌水分センサーアプリをプログラムする

これで、CounterFit センサーを使用して土壌水分センサーアプリをプログラムできます。

### タスク - 土壌水分センサーアプリをプログラムする

土壌水分センサーアプリをプログラムします。

1. VS Code で `soil-moisture-sensor` アプリが開いていることを確認します

1. 「 `app.py` 」ファイルを開きます

1. アプリを CounterFit に接続するため、次のコードを `app.py` の先頭に追加します：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 必要なライブラリをインポートするため、次のコードを `app.py` ファイルに追加します：

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    「 `import time` 」ステートメントは、「 `time` モジュールをインポートします。このモジュールは、この課題の後半で使用します。

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. 以下に次のコードを追加して、 `ADC` クラスのインスタンスを作成します：

    ```python
    adc = ADC()
    ```

1. この ADC からピン 0 の値を読み取り、結果をコンソールに出力する無限ループを追加します。その後、次の読み取りまで 10 秒間スリープさせます。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. CounterFit アプリで、アプリが読み取る土壌水分センサーの値を変更します。次の 2 つの方法があります：

    <em> 土壌水分センサーの </em>値* 」ボックスに数値を入力し、「 <strong>設定</strong> 」ボタンを選択します。入力した数値がセンサーから返される値になります。

    <em> 「 </em>ランダム<em> 」チェックボックスをオンにし、「 </em>最小値<em> 」と「 </em>最大値<em> 」を入力して、「 <strong>設定</strong> 」ボタンを選択します。センサーが値を読み取るたびに、「 </em>最小値<em> 」と「 </em>」の間のランダムな数値が読み取られます。*.

1. Python アプリを実行します。土壌水分の測定値がコンソールに出力されます。値が変化することを確認するには、「 <em>値</em> 」または「 <em>ランダム</em> 」の設定を変更します。

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁このコードは [コード//virtual-device フォルダーにあります。](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) フォルダーにあります。

😀 土壌水分センサーのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->