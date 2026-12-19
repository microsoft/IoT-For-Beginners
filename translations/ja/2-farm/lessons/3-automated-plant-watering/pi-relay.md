# リレーを制御する - Raspberry Pi

このレッスンでは、土壌水分センサーに加えてリレーをRaspberry Piに接続し、土壌水分レベルに応じて制御します。

## ハードウェア

Raspberry Piにはリレーが必要です。

使用するリレーは [Groveリレー](https://www.seeedstudio.com/Grove-Relay.html)で、常開型リレーです (つまり、リレーに信号が送られていないときは出力回路が開いた状態、つまり切断された状態です) また、最大250V、10Aの出力回路に対応できます。

これはデジタルアクチュエーターなので、Grove Base Hatのデジタルピンに接続します。

### リレーを接続する

GroveリレーはRaspberry Piに接続できます。

#### タスク

リレーを接続します。

![Groveリレー](../../../../../translated_images/ja/grove-relay.d426958ca210fbd0.webp)

1. Groveケーブルの一方の端をリレーのソケットに差し込みます。差し込める向きは一方向だけです。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一方の端を、デジタルソケット **D5** に接続します。このソケットは、Piに取り付けたGrove Base HatのGPIOピンの隣の列にあり、左から2番目です。土壌水分センサーは **A0** ソケットに接続したままにします。

![D5ソケットに接続されたGroveリレーと、A0ソケットに接続された土壌水分センサー](../../../../../translated_images/ja/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. 前のレッスンですでに行っていない場合は、土壌水分センサーを土に差し込みます。

## リレーをプログラムする

これで、接続したリレーを使用するようRaspberry Piをプログラムできます。

### タスク

デバイスをプログラムします。

1. Piの電源を入れ、起動するまで待ちます

1. 開きます： `soil-moisture-sensor` 前回のレッスンのプロジェクトをVS Codeで開きます。まだ開いていない場合は開いてください。このプロジェクトにコードを追加していきます。

1. 次のコードを `app.py` ファイルの既存のインポート文の下に追加します：

    ```python
    from grove.grove_relay import GroveRelay
    ```

    この文は `GroveRelay` をGrove Pythonライブラリからインポートし、Groveリレーとのやり取りに使用します。

1. 次のコードを追加して、 `ADC` クラスの `GroveRelay` インスタンスを作成します：

    ```python
    relay = GroveRelay(5)
    ```

    これにより、ピン **D5**, （リレーを接続したデジタルピン）を使ってリレーが作成されます。

1. リレーが動作することを確認するには、次のコードを `while True:` ループに追加します：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    このコードはリレーをオンにし、0.5秒待ってからオフにします。

1. Pythonアプリを実行します。リレーは10秒ごとにオンとオフを切り替え、オンとオフの間には0.5秒の遅延があります。リレーがオンになり、続いてオフになるときにクリック音が聞こえます。リレーがオンのときはGroveボードのLEDが点灯し、オフになると消灯します。

    ![オンとオフを切り替えるリレー](../../../../../images/relay-turn-on-off.gif)

## 土壌水分に応じてリレーを制御する

リレーが動作するようになったので、土壌水分の測定値に応じて制御できます。

### タスク

リレーを制御します。

1. リレーのテストに追加した3行のコードを削除し、次のコードに置き換えます：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    このコードは土壌水分センサーから土壌水分レベルを確認します。値が450を超えるとリレーをオンにし、450を下回るとオフにします。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Pythonアプリを実行します。土壌水分レベルに応じてリレーがオンまたはオフになります。乾いた土で試してから、水を加えてみてください。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> このコードは [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) フォルダーにあります。

😀 土壌水分センサーでリレーを制御するプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->