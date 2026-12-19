# 讀取 GPS 數據 - 虛擬 IoT 硬件

在本課程的這部分，你會在虛擬 IoT 裝置加入 GPS 感應器，並讀取它的數值。

## 虛擬硬件

虛擬 IoT 裝置會使用模擬 GPS 感應器，並透過序列埠以 UART 存取。

實體 GPS 感應器會使用天線接收 GPS 衛星發出的無線電波，並將 GPS 訊號轉換成 GPS 數據。虛擬版本則透過允許你設定緯度和經度、傳送原始 NMEA 句子，或上載包含多個位置的 GPX 檔案（可依次傳回各個位置）來模擬這個過程。

> 🎓 NMEA 句子會在本課程稍後介紹

### 將感應器加入 CounterFit

要使用虛擬 GPS 感應器，你需要在 CounterFit 應用程式加入一個感應器

#### 任務 - 將感應器加入 CounterFit

將 GPS 感應器加入 CounterFit 應用程式。

1. 在電腦上建立一個新的 Python 應用程式，並放在名為 `gps-sensor` 的資料夾中，當中只有一個名為 `app.py` 的檔案，並建立 Python 虛擬環境，然後加入 CounterFit pip 套件。

    > ⚠️ 如有需要，你可以參考 [第 1 課中建立和設定 CounterFit Python 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝另一個 Pip 套件，以安裝可透過序列連線與 UART 感應器通訊的 CounterFit shim。請確保在已啟用虛擬環境的終端機中安裝。

    ```sh
    pip install counterfit-shims-serial
    ```

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立 GPS 感應器：

    1. 在 <em>建立感應器</em> 方格中，於 <em>感應器</em> 窗格選擇 <em>感應器類型</em> 方格，然後選取 *UART GPS*.

    1. 將 <em>連接埠</em> 保持設定為 */dev/ttyAMA0*

    1. 選取 <strong>新增</strong> 按鈕，在連接埠 `/dev/ttyAMA0`

    ![上的 GPS 感應器設定](../../../../../translated_images/zh-HK/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS 感應器會建立並顯示在感應器清單中。

    ![已建立的 GPS 感應器](../../../../../translated_images/zh-HK/counterfit-gps-sensor.3fbb15af0a536756.webp)

## 編寫 GPS 感應器程式

現在可以編寫虛擬 IoT 裝置程式，以使用虛擬 GPS 感應器。

### 任務 - 編寫 GPS 感應器程式

編寫 GPS 感應器應用程式。

1. 確保 `gps-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 的頂部加入以下程式碼，將應用程式連接至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在這段程式碼下方加入以下程式碼，以匯入所需的程式庫，包括 CounterFit 序列埠的程式庫：

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    此程式碼會從 `serial` 模組匯入 `counterfit_shims_serial` Pip 套件。然後連接至 `/dev/ttyAMA0` 序列埠 - 這是虛擬 GPS 感應器用於 UART 連接埠的序列埠位址。

1. 在這段程式碼下方加入以下程式碼，從序列埠讀取資料並在主控台輸出數值：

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

    名為 `print_gps_data` 的函式會將傳入的文字行輸出到主控台。

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 執行此程式碼時，請使用與執行 CounterFit 應用程式不同的終端機，讓 CounterFit 應用程式繼續執行。

1. 在 CounterFit 應用程式中，變更 GPS 感應器的數值。你可以透過以下其中一種方式進行：

    * 將 <strong>來源</strong> 設定為 `Lat/Lon`，並明確設定緯度、經度和用於取得 GPS 定位的衛星數目。此數值只會傳送一次，因此請勾選 <strong>重複</strong> 方格，讓資料每秒重複傳送。

      ![已選取緯度和經度的 GPS 感應器](../../../../../translated_images/zh-HK/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * 將 <strong>來源</strong> 設定為 `NMEA` ，並在文字方格中加入一些 NMEA 句子。所有數值都會傳送，每個新的 GGA 位置定位 (句子) 都會在延遲 1 秒後才可讀取。

      ![已設定 NMEA 句子的 GPS 感應器](../../../../../translated_images/zh-HK/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      你可以使用例如 [nmeagen.org](https://www.nmeagen.org) 這類工具，在地圖上繪製路線來產生這些句子。這些數值只會傳送一次，因此請勾選 <strong>重複</strong> 方格，讓資料在全部傳送完畢一秒後再次傳送。

    * 將 <strong>來源</strong> 設定為 GPX 檔案，並上載包含路線位置的 GPX 檔案。你可以從多個熱門地圖和遠足網站下載 GPX 檔案，例如 [AllTrails](https://www.alltrails.com/)。這些檔案會將多個 GPS 位置記錄成路線，而 GPS 感應器會每隔 1 秒傳回一個新位置。

      ![已設定 GPX 檔案的 GPS 感應器](../../../../../translated_images/zh-HK/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      這些數值只會傳送一次，因此請勾選 <strong>重複</strong> 方格，讓資料在全部傳送完畢一秒後再次傳送。

    設定好 GPS 後，選取 <strong>設定</strong> 按鈕，將這些數值套用至感應器。

1. 你會看到 GPS 感應器的原始輸出，內容大約如下：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 你可以在以下位置找到此程式碼： [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) 資料夾。

😀 你的 GPS 感應器程式成功運作！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->