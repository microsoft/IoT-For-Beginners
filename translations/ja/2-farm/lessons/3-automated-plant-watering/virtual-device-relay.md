# リレーを制御する - Virtual IoT Hardware

このレッスンでは、土壌水分センサーに加えて仮想IoTデバイスにリレーを追加し、土壌水分レベルに応じて制御します。

## 仮想ハードウェア

仮想IoTデバイスでは、シミュレーションされたGroveリレーを使用します。これにより、この演習は物理的なGroveリレーを接続したRaspberry Piを使う場合と同じ内容になります。

物理的なIoTデバイスでは、リレーは通常開（ノーマルオープン）のリレーになります (つまり、リレーに信号が送られていないときは出力回路が開いており、切断された状態です)。このようなリレーは、最大250V、10Aの出力回路に対応できます。

### CounterFitにリレーを追加する

仮想リレーを使用するには、CounterFitアプリに追加する必要があります

#### タスク

CounterFitアプリにリレーを追加します。

1. 前回のレッスンの `soil-moisture-sensor` プロジェクトを、まだ開いていない場合はVS Codeで開いてください。このプロジェクトに追加していきます。

1. CounterFitウェブアプリが実行中であることを確認します

1. リレーを作成します：

    1. 「 <em>アクチュエーターを作成</em> 」ボックスで、 <em>アクチュエーター</em> ペインにある「 <em>アクチュエーターの種類</em> 」ボックスのドロップダウンを開き、 <em>リレー</em>.

    1. 「 <em>ピン</em> 」を *5*

    1. 「 <strong>追加</strong> 」ボタンを選択して、ピン5にリレーを作成します

    ![リレーの設定](../../../../../translated_images/ja/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    リレーが作成され、アクチュエーターの一覧に表示されます。

    ![作成されたリレー](../../../../../translated_images/ja/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## リレーをプログラムする

土壌水分センサーのアプリをプログラムして、仮想リレーを使用できるようになりました。

### タスク

仮想デバイスをプログラムします。

1. 前回のレッスンの `soil-moisture-sensor` プロジェクトを、まだ開いていない場合はVS Codeで開いてください。このプロジェクトに追加していきます。

1. 既存のインポート文の下にある `app.py` ファイルに、次のコードを追加します：

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    この文は `GroveRelay` をGrove Python shimライブラリからインポートし、仮想Groveリレーとやり取りできるようにします。

1. 次のコードを `ADC` クラスの宣言の下に追加して、 `GroveRelay` インスタンスを作成します：

    ```python
    relay = GroveRelay(5)
    ```

    これにより、ピン **5**, を使ってリレーが作成されます。ここにはリレーを接続しています。

1. リレーが動作していることをテストするには、次のコードを `while True:` に追加します：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    このコードはリレーをオンにして0.5秒待ち、その後リレーをオフにします。

1. Pythonアプリを実行します。リレーは10秒ごとにオンとオフを切り替え、オンとオフの間には0.5秒の間隔があります。リレーがオン・オフになると、CounterFitアプリ内の仮想リレーが閉じたり開いたりするのが確認できます。

    ![仮想リレーのオンとオフの切り替え](../../../../../images/virtual-relay-turn-on-off.gif)

## 土壌水分に応じてリレーを制御する

リレーが動作するようになったので、土壌水分の測定値に応じて制御できます。

### タスク

リレーを制御します。

1. リレーのテスト用に追加したコードの3行を削除し、代わりに次のコードを追加します：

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

1. Pythonアプリを実行します。土壌水分レベルに応じてリレーがオンまたはオフになります。土壌水分センサーの <em>値</em> または <em>ランダム</em> 設定を変更して、値の変化を確認してください。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> このコードは [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) フォルダーにあります。

😀 仮想土壌水分センサーでリレーを制御するプログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->