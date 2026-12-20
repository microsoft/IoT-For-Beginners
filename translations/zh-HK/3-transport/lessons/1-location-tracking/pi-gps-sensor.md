# 讀取 GPS 數據 - Raspberry Pi

在本課程的這部分，你會為 Raspberry Pi 加上 GPS 感應器，並讀取感應器傳來的數值。

## 硬件

Raspberry Pi 需要一個 GPS 感應器。

你會使用的感應器是 [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。這款感應器可連接多個 GPS 系統，快速而準確地定位。感應器由兩部分組成：感應器的核心電子元件，以及透過幼線連接、用來接收衛星無線電波的外置天線。

這是一個 UART 感應器，因此會透過 UART 傳送 GPS 數據。

## 連接 GPS 感應器

Grove GPS 感應器可以連接到 Raspberry Pi。

### 任務 - 連接 GPS 感應器

連接 GPS 感應器。

![Grove GPS 感應器](../../../../../translated_images/zh-HK/grove-gps-sensor.247943bf69b03f0d.webp)

1. 將 Grove 線的一端插入 GPS 感應器的插座。插頭只可以按一個方向插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 線的另一端連接到 Grove Base Hat 上標示為 **UART** 的插座。這個插座位於中間一排，靠近 SD 卡槽的一側，與 USB 連接埠和 Ethernet 插座相反的一端。

    ![連接到 UART 插座的 Grove GPS 感應器](../../../../../translated_images/zh-HK/pi-gps-sensor.1f99ee2b2f652891.webp)

1. 擺放 GPS 感應器，讓連接的天線可以接收天空訊號；最好放在打開的窗戶旁或室外。天線前方沒有遮擋物時，較容易接收到清晰的訊號。

## 編寫 GPS 感應器程式

現在可以編寫程式，讓 Raspberry Pi 使用已連接的 GPS 感應器。

### 任務 - 編寫 GPS 感應器程式

為裝置編寫程式。

1. 開啟 Pi 電源，並等待它啟動

1. GPS 感應器有兩個 LED：藍色 LED 會在傳送數據時閃爍，綠色 LED 則會在接收衛星數據時每秒閃爍一次。開啟 Pi 電源時，請確保藍色 LED 正在閃爍。幾分鐘後，綠色 LED 會開始閃爍；如果沒有，可能需要重新擺放天線。

1. 直接在 Pi 上啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，你可以參考 [第 1 課中設定及啟動 VS Code 的指示](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 較新版本的 Raspberry Pi 支援 Bluetooth，但 Bluetooth 使用的序列埠與 Grove UART 連接埠使用的序列埠會互相衝突。請按照以下步驟解決：

    1. 在 VS Code 終端機中，使用以下命令編輯 `/boot/config.txt` 檔案，使用 `nano`，這是一個內置的終端文字編輯器：

        ```sh
        sudo nano /boot/config.txt
        ```

        > 你不能使用 VS Code 編輯這個檔案，因為你需要使用 `sudo` 權限，即提升權限來編輯。VS Code 不會以這個權限執行。

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        你可以使用裝置的一般鍵盤快捷鍵貼上 (`Ctrl+v` 在 Windows、Linux 或 Raspberry Pi OS 上， `Cmd+v` 在 macOS 上).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. 這個檔案包含多組以空格分隔的鍵/值配對。移除所有鍵為/的鍵值配對。它們大概會如下所示： `console`。

        ```output
        console=serial0,115200 console=tty1 
        ```

        你可以使用方向鍵移至這些項目，然後使用一般的 `del` 或 `backspace` 按鍵刪除。

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        新版本會如下所示：

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. 按照上述步驟儲存檔案並退出 nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. 在終端機中，於 `pi` 使用者的家目錄內建立一個名為 `gps-sensor`的資料夾。在這個資料夾中建立一個名為 `app.py`.

1. 在 VS Code 中開啟這個資料夾

1. GPS 模組會透過序列埠傳送 UART 數據。安裝 `pyserial` Pip 套件，讓你的 Python 程式可以與序列埠通訊：

    ```sh
    pip3 install pyserial
    ```

1. 將以下程式碼加入你的 `app.py` 檔案：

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

    這段程式碼匯入 `serial` 模組，該模組來自 `pyserial` Pip 套件。接着程式會連接到 `/dev/ttyAMA0` 序列埠；這是 Grove Pi Base Hat 的 UART 連接埠所使用的序列埠位址。然後程式會清除這個序列連線中現有的數據。

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 執行這段程式碼。你會看到 GPS 感應器輸出的原始數據，內容大概如下：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > 如果停止並重新啟動程式時出現以下錯誤，請在 while 迴圈中加入一個 `try - except` 區塊。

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

> 💁 你可以在以下位置找到這段程式碼： [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) 資料夾。

😀 你的 GPS 感應器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->