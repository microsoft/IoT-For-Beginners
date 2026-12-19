# 讀取 GPS 資料 - 虛擬 IoT 硬體

在本課程的這個部分，你將在虛擬 IoT 裝置中新增 GPS 感測器，並讀取它傳回的值。

## 虛擬硬體

虛擬 IoT 裝置會使用模擬的 GPS 感測器，並透過序列埠以 UART 存取。

實體 GPS 感測器會使用天線接收 GPS 衛星的無線電波，並將 GPS 訊號轉換成 GPS 資料。虛擬版本則透過以下方式模擬此功能：設定緯度和經度、傳送原始 NMEA 句子，或上傳包含多個位置的 GPX 檔案，並依序傳回這些位置。

> 🎓 NMEA 句子將在本課程稍後介紹

### 將感測器新增至 CounterFit

若要使用虛擬 GPS 感測器，你需要在 CounterFit 應用程式中新增一個

#### 工作 - 將感測器新增至 CounterFit

將 GPS 感測器新增至 CounterFit 應用程式。

1. 在電腦上建立一個新的 Python 應用程式，並將資料夾命名為 `gps-sensor` 其中包含一個名為 `app.py` 的檔案以及 Python 虛擬環境，並新增 CounterFit pip 套件。

    > ⚠️ 如有需要，請參閱 [課程 1 中建立及設定 CounterFit Python 專案的說明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝另一個 Pip 套件，以安裝可透過序列連線與 UART 感測器通訊的 CounterFit shim。請務必在已啟用虛擬環境的終端機中安裝此套件。

    ```sh
    pip install counterfit-shims-serial
    ```

1. 確認 CounterFit 網頁應用程式正在執行

1. 建立 GPS 感測器：

    1. 在 <em>建立感測器</em> 方塊中，從 <em>感測器</em> 窗格的 <em>感測器類型</em> 方塊下拉選單中選取 *UART GPS*.

    1. 將 <em>連接埠</em> 維持設定為 */dev/ttyAMA0*

    1. 選取 <strong>新增</strong> 按鈕，在連接埠上建立 GPS 感測器 `/dev/ttyAMA0`

    ![GPS 感測器設定](../../../../../translated_images/zh-TW/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS 感測器會建立完成，並顯示在感測器清單中。

    ![已建立的 GPS 感測器](../../../../../translated_images/zh-TW/counterfit-gps-sensor.3fbb15af0a536756.webp)

## 撰寫 GPS 感測器程式

現在可以為虛擬 IoT 裝置撰寫程式，讓它使用虛擬 GPS 感測器。

### 工作 - 撰寫 GPS 感測器程式

撰寫 GPS 感測器應用程式。

1. 確認 `gps-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 的頂端新增以下程式碼，以將應用程式連線至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在下方新增以下程式碼，以匯入所需的程式庫，包括 CounterFit 序列埠的程式庫：

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    這段程式碼會從 `serial` 模組匯入 `counterfit_shims_serial` Pip 套件。接著會連線至 `/dev/ttyAMA0` 序列埠 - 這是虛擬 GPS 感測器 UART 連接埠所使用的序列埠位址。

1. 在下方新增以下程式碼，從序列埠讀取資料並將值印出到主控台：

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

    定義了一個名為 `print_gps_data` 的函式，會將傳入的那一行文字印出到主控台。

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 執行這段程式碼時，請使用與執行 CounterFit 應用程式不同的終端機，確保 CounterFit 應用程式持續執行。

1. 在 CounterFit 應用程式中變更 GPS 感測器的值。你可以透過以下其中一種方式進行：

    * 將 <strong>來源</strong> 設為 `Lat/Lon`，並指定緯度、經度和用來取得 GPS 定位的衛星數量。此值只會傳送一次，因此請勾選 <strong>重複</strong> 方塊，讓資料每秒重複傳送一次。

      ![已選取緯度和經度的 GPS 感測器](../../../../../translated_images/zh-TW/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * 將 <strong>來源</strong> 設為 `NMEA` ，並在文字方塊中新增一些 NMEA 句子。所有這些值都會傳送，每個新的 GGA (定位) 句子都會延遲 1 秒後才能讀取。

      ![已設定 NMEA 句子的 GPS 感測器](../../../../../translated_images/zh-TW/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      你可以使用像是 [nmeagen.org](https://www.nmeagen.org) 這類工具，在地圖上繪製路線來產生這些句子。這些值只會傳送一次，因此請勾選 <strong>重複</strong> 方塊，讓所有資料傳送完畢後，每隔一秒重複傳送一次。

    * 將 <strong>來源</strong> 設為 GPX 檔案，並上傳包含路線位置的 GPX 檔案。你可以從許多熱門的地圖和健行網站下載 GPX 檔案，例如 [AllTrails](https://www.alltrails.com/)。這些檔案會以路線形式包含多個 GPS 位置，而 GPS 感測器會以每秒一次的間隔傳回下一個位置。

      ![已設定 GPX 檔案的 GPS 感測器](../../../../../translated_images/zh-TW/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      這些值只會傳送一次，因此請勾選 <strong>重複</strong> 方塊，讓所有資料傳送完畢後，每隔一秒重複傳送一次。

    設定好 GPS 後，請選取 <strong>設定</strong> 按鈕，將這些值套用至感測器。

1. 你會看到 GPS 感測器傳回的原始輸出，內容如下：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 你可以在 [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) 資料夾中找到這段程式碼。

😀 GPS 感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->