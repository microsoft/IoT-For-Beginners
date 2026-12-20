# 讀取 GPS 資料 - Raspberry Pi

在本課程的這個部分，您將在 Raspberry Pi 上新增 GPS 感測器，並讀取其數值。

## 硬體

Raspberry Pi 需要 GPS 感測器。

您將使用的感測器是 [Grove GPS Air530 感測器](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。此感測器可連接至多個 GPS 系統，以快速、準確地定位。此感測器由兩個部分組成：感測器的核心電子元件，以及透過細線連接、用來接收衛星無線電波的外部天線。

這是 UART 感測器，因此會透過 UART 傳送 GPS 資料。

## 連接 GPS 感測器

Grove GPS 感測器可以連接至 Raspberry Pi。

### 任務 - 連接 GPS 感測器

連接 GPS 感測器。

![Grove GPS 感測器](../../../../../translated_images/zh-TW/grove-gps-sensor.247943bf69b03f0d.webp)

1. 將 Grove 連接線的一端插入 GPS 感測器的插槽。此連接線只有一個方向可以插入。

1. 在 Raspberry Pi 關機的狀態下，將 Grove 連接線的另一端接到 Grove Base 帽上的 UART 插槽，該插槽標示為 **UART** 。Grove Base 帽連接在 Pi 上。這個插槽位於中間那一排，靠近 SD 卡插槽的一側，另一端則是 USB 連接埠和乙太網路插槽。

    ![連接至 UART 插槽的 Grove GPS 感測器](../../../../../translated_images/zh-TW/pi-gps-sensor.1f99ee2b2f652891.webp)

1. 擺放 GPS 感測器，讓連接的天線能夠接收到天空的訊號——理想的位置是開著的窗戶旁或室外。天線前方沒有遮擋物時，比較容易接收到清晰的訊號。

## 編寫 GPS 感測器程式

現在可以將 Raspberry Pi 設定為使用連接的 GPS 感測器。

### 任務 - 編寫 GPS 感測器程式

設定裝置。

1. 開啟 Pi 電源並等待它啟動

1. GPS 感測器有 2 個 LED：藍色 LED 會在傳輸資料時閃爍，綠色 LED 則會在接收衛星資料時每秒閃爍一次。開啟 Pi 電源時，請確認藍色 LED 正在閃爍。幾分鐘後，綠色 LED 會開始閃爍；如果沒有，您可能需要重新調整天線的位置。

1. 啟動 VS Code，可以直接在 Pi 上啟動，也可以透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，您可以參考 [第 1 課中設定及啟動 VS Code 的說明](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 較新版本的 Raspberry Pi 支援 Bluetooth，但 Bluetooth 使用的序列埠與 Grove UART 埠使用的序列埠會互相衝突。請依照以下步驟修正：

    1. 在 VS Code 終端機中，使用以下指令編輯 `/boot/config.txt` 檔案，使用的是 `nano`，這是一個內建的終端機文字編輯器：

        ```sh
        sudo nano /boot/config.txt
        ```

        > 此檔案無法使用 VS Code 編輯，因為您需要使用 `sudo` 權限（提升的權限）來編輯。VS Code 不會以此權限執行。

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        您可以使用裝置的一般鍵盤快速鍵貼上 (`Ctrl+v` （在 Windows、Linux 或 Raspberry Pi OS 上）， `Cmd+v` （在 macOS 上）。).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. 此檔案包含多組以空格分隔的鍵/值組。移除所有鍵/值組中，鍵為 `console`的項目。它們看起來大概會像這樣：

        ```output
        console=serial0,115200 console=tty1 
        ```

        您可以使用方向鍵移至這些項目，然後使用一般的 `del` 或 `backspace` 按鍵刪除。

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        新的版本會是：

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. 依照上述步驟儲存檔案並離開 nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. 在終端機中，於 `pi` 使用者的家目錄中建立一個名為 `gps-sensor`的資料夾。在這個資料夾中建立一個名為 `app.py`.

1. 的檔案

1. GPS 模組會透過序列埠傳送 UART 資料。安裝 `pyserial` Pip 套件，以便從 Python 程式碼與序列埠通訊：

    ```sh
    pip3 install pyserial
    ```

1. 將以下程式碼加入 `app.py` 檔案：

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    此程式碼會匯入 `serial` 套件中的 `pyserial` 模組。接著，它會連接至 `/dev/ttyAMA0` 序列埠——這是 Grove Pi Base Hat 的 UART 埠所使用的序列埠位址。然後，它會清除這個序列連線中任何現有的資料。

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 執行此程式碼。您會看到 GPS 感測器的原始輸出，內容大致如下：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > 如果停止並重新啟動程式碼時出現以下其中一種錯誤，請在 while 迴圈中加入 `try - except` 區塊。

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 您可以在 [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) 資料夾中找到這段程式碼。

😀 您的 GPS 感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->