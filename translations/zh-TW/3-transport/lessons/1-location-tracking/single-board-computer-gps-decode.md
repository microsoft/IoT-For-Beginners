# 解碼 GPS 資料 - Virtual IoT 硬體與 Raspberry Pi

在本課程的這個部分，您將解碼 Raspberry Pi 或 Virtual IoT 裝置從 GPS 感測器讀取的 NMEA 訊息，並擷取緯度和經度。

## 解碼 GPS 資料

從序列埠讀取原始 NMEA 資料後，可以使用開放原始碼的 NMEA 程式庫進行解碼。

### 工作 - 解碼 GPS 資料

設定裝置程式以解碼 GPS 資料。

1. 開啟 `gps-sensor` 應用程式專案（如果尚未開啟）

1. 安裝 `pynmea2` Pip 套件。此套件包含解碼 NMEA 訊息的程式碼。

    ```sh
    pip3 install pynmea2
    ```

1. 將下列程式碼加入 `app.py` 檔案中的匯入項目，以匯入 `pynmea2` 模組：

    ```python
    import pynmea2
    ```

1. 將 `print_gps_data` 函式的內容替換為以下程式碼：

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

    此程式碼會使用 `pynmea2` 程式庫剖析從 UART 序列埠讀取的資料行。

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. 執行程式碼。如果您使用的是虛擬 IoT 裝置，請確認 CounterFit 應用程式正在執行，且 GPS 資料正在傳送。

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 您可以在 [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) 資料夾中找到此程式碼，或在 [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) 資料夾中找到。

😀 您的 GPS 感測器程式已成功解碼資料!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->