# GPSデータのデコード - 仮想IoTハードウェアとRaspberry Pi

このレッスンでは、Raspberry Piまたは仮想IoTデバイスがGPSセンサーから読み取ったNMEAメッセージをデコードし、緯度と経度を抽出します。

## GPSデータのデコード

シリアルポートから生のNMEAデータを読み取ったら、オープンソースのNMEAライブラリを使ってデコードできます。

### タスク - GPSデータをデコードする

GPSデータをデコードするようにデバイスをプログラムします。

1. まだ開いていない場合は、 `gps-sensor` プロジェクトを開きます。

1. 次の `pynmea2` Pipパッケージをインストールします。このパッケージには、NMEAメッセージをデコードするコードが含まれています。

    ```sh
    pip3 install pynmea2
    ```

1. 次のコードを、 `app.py` ファイルのインポート部分に追加して、 `pynmea2` モジュールをインポートします。

    ```python
    import pynmea2
    ```

1. 関数 `print_gps_data` の内容を次のコードに置き換えます。

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    このコードでは、 `pynmea2` ライブラリを使用して、UARTシリアルポートから読み取った行を解析します。

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. コードを実行します。仮想IoTデバイスを使用している場合は、CounterFitアプリが実行中で、GPSデータが送信されていることを確認してください。

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 このコードは、 [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) フォルダーにあります。または、 [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) フォルダーにあります。

😀 GPSセンサーのデータデコードプログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->