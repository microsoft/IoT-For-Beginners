# GPSデータの読み取り - 仮想IoTハードウェア

このレッスンでは、仮想IoTデバイスにGPSセンサーを追加し、その値を読み取ります。

## 仮想ハードウェア

仮想IoTデバイスでは、シリアルポート経由でUARTからアクセスできるGPSセンサーをシミュレートします。

実際のGPSセンサーには、GPS衛星からの電波を受信するアンテナがあり、GPS信号をGPSデータに変換します。仮想版では、緯度と経度を設定する、NMEAセンテンスを直接送信する、または複数の位置情報を順番に返すGPXファイルをアップロードすることで、この動作をシミュレートできます。

> 🎓 NMEAセンテンスについては、このレッスンの後半で説明します

### CounterFitにセンサーを追加する

仮想GPSセンサーを使用するには、CounterFitアプリにセンサーを追加する必要があります

#### タスク - CounterFitにセンサーを追加する

CounterFitアプリにGPSセンサーを追加します。

1. コンピューター上に新しいPythonアプリを作成します。フォルダー名は `gps-sensor` で、単一ファイルの名前は `app.py` です。また、Python仮想環境を作成し、CounterFitのpipパッケージを追加します。

    > ⚠️ 必要に応じて、 [レッスン1にあるCounterFit Pythonプロジェクトの作成とセットアップの手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. UARTベースのセンサーとシリアル接続で通信できるCounterFit shimをインストールするため、追加のPipパッケージをインストールします。仮想環境を有効にした状態で、ターミナルからインストールしてください。

    ```sh
    pip install counterfit-shims-serial
    ```

1. CounterFitウェブアプリが実行中であることを確認します

1. GPSセンサーを作成します:

    1. 「 <em>センサーを作成</em> 」ボックスの <em>センサー</em> ペインで、 <em>センサーの種類</em> ボックスを開き、 *UART GPS*.

    1. 「 <em>ポート</em> を */dev/ttyAMA0」に設定したままにします*

    1. 「 <strong>追加</strong> 」ボタンを選択して、ポート `/dev/ttyAMA0`

    ![GPSセンサーの設定](../../../../../translated_images/ja/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPSセンサーが作成され、センサー一覧に表示されます。

    ![作成されたGPSセンサー](../../../../../translated_images/ja/counterfit-gps-sensor.3fbb15af0a536756.webp)

## GPSセンサーをプログラムする

これで、仮想IoTデバイスをプログラムして、仮想GPSセンサーを使用できるようになりました。

### タスク - GPSセンサーをプログラムする

GPSセンサーのアプリをプログラムします。

1. 次の `gps-sensor` アプリがVS Codeで開いていることを確認します

1. 次の `app.py` ファイルを開きます

1. アプリをCounterFitに接続するため、次のコードを `app.py` の先頭に追加します:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 必要なライブラリと、CounterFitシリアルポート用のライブラリをインポートするため、以下のコードを続けて追加します:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    このコードは `serial` Pipパッケージの `counterfit_shims_serial` モジュールをインポートします。続いて `/dev/ttyAMA0` シリアルポートに接続します。これは、仮想GPSセンサーがUARTポートに使用するシリアルポートのアドレスです。

1. シリアルポートから読み取り、値をコンソールに出力するため、以下のコードを続けて追加します:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    という名前の関数 `print_gps_data` を定義し、渡された行をコンソールに出力します。

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. CounterFitアプリを実行しているターミナルとは別のターミナルを使用して、このコードを実行します。これにより、CounterFitアプリを実行したままにできます。

1. CounterFitアプリで、GPSセンサーの値を変更します。次のいずれかの方法で変更できます:

    * 「 <strong>ソース</strong> を `Lat/Lon`に設定し、緯度、経度、およびGPS測位に使用する衛星数を明示的に設定します。この値は1回だけ送信されるため、データを毎秒繰り返すには <strong>繰り返し</strong> ボックスをオンにします。

      ![緯度と経度が選択されたGPSセンサー](../../../../../translated_images/ja/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * 「 <strong>ソース</strong> を `NMEA` に設定し、テキストボックスにNMEAセンテンスをいくつか追加します。これらの値はすべて送信され、新しいGGA (測位情報) センテンスを読み取れるようになる前に、1秒の遅延が入ります。

      ![NMEAセンテンスが設定されたGPSセンサー](../../../../../translated_images/ja/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      地図上に線を描いてこれらのセンテンスを生成するには、 [nmeagen.org](https://www.nmeagen.org) のようなツールを使用できます。これらの値は1回だけ送信されるため、すべてのデータが送信された1秒後に繰り返すには、 <strong>繰り返し</strong> ボックスをオンにします。

    * 「 <strong>ソース</strong> をGPXファイルに設定し、軌跡の位置情報を含むGPXファイルをアップロードします。GPXファイルは、 [AllTrails](https://www.alltrails.com/)など、人気の地図・ハイキングサイトからダウンロードできます。これらのファイルには軌跡として複数のGPS位置情報が含まれており、GPSセンサーは1秒間隔で次の位置情報を返します。

      ![GPXファイルが設定されたGPSセンサー](../../../../../translated_images/ja/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      これらの値は1回だけ送信されるため、すべてのデータが送信された1秒後に繰り返すには、 <strong>繰り返し</strong> ボックスをオンにします。

    GPSの設定が完了したら、 <strong>設定</strong> ボタンを選択して、これらの値をセンサーに適用します。

1. GPSセンサーからの生の出力は、次のように表示されます:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 このコードは [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) フォルダーにあります。

😀 GPSセンサーのプログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->