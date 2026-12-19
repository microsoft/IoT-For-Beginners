# 土壌水分を測定する - Raspberry Pi

このレッスンでは、静電容量式土壌水分センサーを Raspberry Pi に追加し、そこから値を読み取ります。

## ハードウェア

Raspberry Pi には静電容量式土壌水分センサーが必要です。

使用するセンサーは、 [静電容量式土壌水分センサー](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)です。土壌の静電容量を検出して土壌水分を測定します。静電容量は土壌水分の変化に応じて変化する特性です。土壌水分が増えると、電圧は下がります。

これはアナログセンサーなので、アナログピンを使用し、Pi の Grove Base Hat にある 10 ビット ADC で電圧を 1～1,023 のデジタル信号に変換します。変換された信号は、Pi の GPIO ピンを介して I<sup>2</sup>C 経由で送信されます。

### 土壌水分センサーを接続する

Grove 土壌水分センサーは Raspberry Pi に接続できます。

#### タスク - 土壌水分センサーを接続する

土壌水分センサーを接続します。

![Grove 土壌水分センサー](../../../../../translated_images/ja/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove ケーブルの一端を土壌水分センサーのソケットに差し込みます。向きは一方向にしか差し込めません。

1. Raspberry Pi の電源を切った状態で、Grove ケーブルのもう一端を、 **A0** と表示された Grove Base Hat のアナログソケットに接続します。このソケットは GPIO ピンの隣にあるソケット列の右から 2 番目です。

![A0 ソケットに接続された Grove 土壌水分センサー](../../../../../translated_images/ja/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. 土壌水分センサーを土に差し込みます。センサーには「最高位置ライン」があり、センサーを横切る白い線で示されています。この線まで差し込み、線を越えないようにしてください。

![土に差し込まれた Grove 土壌水分センサー](../../../../../translated_images/ja/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## 土壌水分センサーをプログラムする

これで Raspberry Pi をプログラムし、接続した土壌水分センサーを使用できるようになりました。

### タスク - 土壌水分センサーをプログラムする

デバイスをプログラムします。

1. Pi の電源を入れ、起動するまで待ちます

1. Pi 上で直接 VS Code を起動するか、Remote SSH 拡張機能を使って接続します。

    > ⚠️ 必要に応じて、 [nightlight - lesson 1 の VS Code のセットアップと起動手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. ターミナルから、 `pi` （ユーザーのホームディレクトリ）に、次の名前のフォルダーを作成します： `soil-moisture-sensor`という名前のファイルをこのフォルダー内に作成します： `app.py`.

1. このフォルダーを VS Code で開きます

1. 次のコードを `app.py` ファイルに追加して、必要なライブラリをインポートします：

    ```python
    import time
    from grove.adc import ADC
    ```

    次の `import time` 文は、 `time` この課題の後半で使用するモジュールをインポートします。

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. 次のコードをその下に追加し、 `ADC` クラスのインスタンスを作成します：

    ```python
    adc = ADC()
    ```

1. この ADC から A0 ピンの値を読み取り、結果をコンソールに出力する無限ループを追加します。読み取りの間隔を 10 秒にするため、このループ内でスリープさせます。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Python アプリを実行します。土壌水分の測定値がコンソールに表示されます。土に水を加えるか、センサーを土から抜いて、値が変化することを確認します。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    上の出力例では、水を加えるにつれて電圧が下がることがわかります。

> 💁 このコードは [コード/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) フォルダー内にあります。

😀 土壌水分センサーのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->