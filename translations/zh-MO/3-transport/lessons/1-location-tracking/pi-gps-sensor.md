# 讀取 GPS 資料 - Raspberry Pi

在本課程的這部分，你會在 Raspberry Pi 上加入 GPS 感應器，並讀取它傳送的數值。

## 硬件

Raspberry Pi 需要一個 GPS 感應器。

你會使用的感應器是 [Grove GPS Air530 感應器](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。此感應器可連接至多個 GPS 系統，快速而準確地定位。感應器由兩部分組成：感應器的核心電子元件，以及一個透過幼線連接的外置天線，用來接收衛星發出的無線電波。

這是一個 UART 感應器，因此會透過 UART 傳送 GPS 資料。

## 連接 GPS 感應器

Grove GPS 感應器可以連接至 Raspberry Pi。

### 任務 - 連接 GPS 感應器

連接 GPS 感應器。

![Grove GPS 感應器](../../../../../translated_images/zh-MO/grove-gps-sensor.247943bf69b03f0d.webp)

1. 將 Grove 線的一端插入 GPS 感應器的插座。插入時只有一個正確方向。

1. 在 Raspberry Pi 關機的情況下，將 Grove 線的另一端連接至 Grove Base hat 上標示為 **UART** 的插座，該 hat 已連接至 Pi。此插座位於中間一排，靠近 SD 卡插槽的一側，與 USB 連接埠和以太網路插座位於相反一端。

    ![連接至 UART 插座的 Grove GPS 感應器](../../../../../translated_images/zh-MO/pi-gps-sensor.1f99ee2b2f652891.webp)

1. 擺放 GPS 感應器，讓已連接的天線可以接收到天空的訊號——理想位置是打開的窗邊或室外。天線前方沒有阻隔物，會較容易接收到清晰訊號。

## 編寫 GPS 感應器程式

現在可以編寫 Raspberry Pi 程式，使用已連接的 GPS 感應器。

### 任務 - 編寫 GPS 感應器程式

為裝置編寫程式。

1. 啟動 Pi，並等待它完成開機

1. GPS 感應器有兩個 LED：藍色 LED 會在傳送資料時閃爍；綠色 LED 會在接收衛星資料時每秒閃爍一次。啟動 Pi 時，請確認藍色 LED 正在閃爍。幾分鐘後，綠色 LED 會開始閃爍；如果沒有，可能需要重新擺放天線。

1. 啟動 VS Code，可以直接在 Pi 上啟動，或透過 Remote SSH 擴充功能連接。

    > ⚠️ 如有需要，你可以參閱 [第 1 課中設定及啟動 VS Code 的指示](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 較新版本的 Raspberry Pi 支援 Bluetooth，但 Bluetooth 使用的序列埠與 Grove UART 連接埠使用的序列埠會互相衝突。請按以下步驟解決：

    1. 在 VS Code 終端機中，使用以下指令編輯 `/boot/config.txt` 檔案，使用的工具是 `nano`，這是內置的終端機文字編輯器：

        ```sh
        sudo nano /boot/config.txt
        ```

        > 你無法使用 VS Code 編輯此檔案，因為你需要使用 `sudo` 權限，即提升後的權限來編輯。VS Code 不會以此權限執行。

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        你可以使用裝置的一般鍵盤快捷鍵來貼上 (`Ctrl+v` 在 Windows、Linux 或 Raspberry Pi OS 上， `Cmd+v` 在 macOS 上).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. 此檔案有多組鍵/值配對，以空格分隔。請移除任何鍵/值配對，當中的鍵為 `console`。它們可能會類似以下內容：

        ```output
        console=serial0,115200 console=tty1 
        ```

        你可以使用方向鍵移至這些項目，然後使用一般的 `del` 或 `backspace` 鍵刪除。

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        新版本會如下所示：

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. 按照上述步驟儲存此檔案並退出 nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. 在終端機中，於 `pi` 使用者主目錄內建立一個名為 `gps-sensor`的新資料夾。在此資料夾中建立一個名為 `app.py`.

1. 的檔案。

1. GPS 模組會透過序列埠傳送 UART 資料。請安裝 `pyserial` Pip 套件，以便從 Python 程式碼與序列埠通訊：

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

    此程式碼匯入 `serial` 模組，該模組來自 `pyserial` Pip 套件。然後，它會連接至 `/dev/ttyAMA0` 序列埠——這是 Grove Pi Base Hat 的 UART 連接埠所使用的序列埠位址。然後，它會清除這個序列連線中任何現有的資料。

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 執行此程式碼。你會看到 GPS 感應器輸出的原始資料，內容大致如下：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > 如果停止並重新啟動程式碼時出現以下其中一個錯誤，請在 while 迴圈中加入一個 `try - except` 區塊。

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

> 💁 你可以在以下位置找到此程式碼： [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) 資料夾。

😀 GPS 感應器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->