# 解碼 GPS 數據 - 虛擬 IoT 硬件及 Raspberry Pi

在本部分課程中，你會解碼 Raspberry Pi 或虛擬 IoT 裝置從 GPS 感應器讀取的 NMEA 訊息，並擷取緯度和經度。

## 解碼 GPS 數據

從序列埠讀取原始 NMEA 數據後，可以使用開源 NMEA 程式庫解碼。

### 任務 - 解碼 GPS 數據

編寫程式，讓裝置解碼 GPS 數據。

1. 開啟 `gps-sensor` 應用程式專案（如果尚未開啟）

1. 安裝 `pynmea2` Pip 套件。此套件包含用於解碼 NMEA 訊息的程式碼。

    ```sh
    pip3 install pynmea2
    ```

1. 在 `app.py` 檔案的 imports 中加入以下程式碼，以匯入 `pynmea2` 模組：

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

    此程式碼會使用 `pynmea2` 程式庫解析從 UART 序列埠讀取的行。

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. 執行程式。如果你使用的是虛擬 IoT 裝置，請確保 CounterFit 應用程式正在執行，並且 GPS 數據正在傳送。

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 你可以在 [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) 資料夾中找到此程式碼，或在 [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) 資料夾中找到。

😀 你的 GPS 感應器程式已成功解碼數據!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->