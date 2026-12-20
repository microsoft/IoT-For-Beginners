# Wio Terminal

這款 [Seeed Studios 的 Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 是一款 Arduino 相容的微控制器，內建 WiFi 和一些感測器與致動器，也提供連接埠，可透過名為 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios 的 Wio Terminal](../../../../../translated_images/zh-TW/wio-terminal.b8299ee16587db9a.webp)

## 設定

若要使用 Wio Terminal，您需要在電腦上安裝一些免費軟體。您也需要更新 Wio Terminal 韌體，才能連線到 WiFi。

### 工作 — 設定

安裝所需軟體並更新韌體。

1. 安裝 Visual Studio Code (VS Code)。這是您將用來以 C/C++ 撰寫裝置程式碼的編輯器。請參閱 [VS Code 說明文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 以瞭解如何安裝 VS Code。

    > 💁 另一個廣受歡迎的 Arduino 開發 IDE 是 [Arduino IDE](https://www.arduino.cc/en/software)。如果您已熟悉這項工具，可以改用它，而不使用 VS Code 和 PlatformIO；不過，課程中的操作說明將以使用 VS Code 為準。

1. 安裝 VS Code PlatformIO 擴充功能。這是 VS Code 的擴充功能，可支援以 C/C++ 程式設計微控制器。請參閱 [PlatformIO 擴充功能說明文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) 以瞭解如何在 VS Code 中安裝此擴充功能。此擴充功能需要 Microsoft C/C++ 擴充功能，才能使用 C 和 C++ 程式碼，而 C/C++ 擴充功能會在安裝 PlatformIO 時自動安裝。

1. 將 Wio Terminal 連接到電腦。Wio Terminal 底部有一個 USB-C 連接埠，需將它連接到電腦上的 USB 連接埠。Wio Terminal 隨附 USB-C 對 USB-A 連接線，但如果電腦只有 USB-C 連接埠，您就需要 USB-C 連接線或 USB-A 對 USB-C 轉接器。

1. 請按照 [Wio Terminal Wiki 的 WiFi 概覽說明文件](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) 中的指示設定 Wio Terminal 並更新韌體。

## Hello world

開始學習新的程式語言或技術時，傳統上會先建立「Hello World」應用程式，也就是輸出類似文字 `"Hello World"` 的小型應用程式，用來確認所有工具都已正確設定。

Wio Terminal 的 Hello World 應用程式可確認 Visual Studio Code 已正確安裝 PlatformIO，並完成微控制器開發環境設定。

### 建立 PlatformIO 專案

第一步是使用為 Wio Terminal 設定的 PlatformIO 建立新專案。

#### 工作 — 建立 PlatformIO 專案

建立 PlatformIO 專案。

1. 將 Wio Terminal 連接到電腦

1. 啟動 VS Code

1. 側邊功能表列上會出現 PlatformIO 圖示：

    ![PlatformIO 功能表選項](../../../../../translated_images/zh-TW/vscode-platformio-menu.297be26b9733e5c4.webp)

    選取此功能表項目，然後選取 *PIO Home -> Open*

    ![PlatformIO 開啟選項](../../../../../translated_images/zh-TW/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. 在歡迎畫面中，選取 **+ New Project** 按鈕

    ![新增專案按鈕](../../../../../translated_images/zh-TW/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. 在 *Project Wizard*:

    1. 中設定專案 `nightlight`

    1. 從 *Board* 下拉式選單中輸入 `WIO` 以篩選開發板，然後選取 *Seeeduino Wio Terminal*

    1. 將 *Framework* 保留為 *Arduino*

    1. 保留 *Use default location* 核取方塊的勾選狀態，或取消勾選並為專案選擇位置

    1. 選取 **Finish** 按鈕

    ![完成的專案精靈](../../../../../translated_images/zh-TW/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO 會下載編譯 Wio Terminal 程式碼所需的元件，並建立專案。這可能需要幾分鐘。

### 探索 PlatformIO 專案

VS Code 檔案總管會顯示 PlatformIO 精靈建立的多個檔案和資料夾。

#### 資料夾

* `.pio` — 此資料夾包含 PlatformIO 所需的暫存資料，例如程式庫或編譯後的程式碼。刪除後會自動重新建立；如果您要在 GitHub 等網站分享專案，就不需要將此資料夾加入原始程式碼控管。
* `.vscode` — 此資料夾包含 PlatformIO 和 VS Code 使用的設定。刪除後會自動重新建立；如果您要在 GitHub 等網站分享專案，就不需要將此資料夾加入原始程式碼控管。
* `include` — 此資料夾用來存放新增程式庫時所需的外部標頭檔。本課程不會使用此資料夾。
* `lib` — 此資料夾用來存放您想在程式碼中呼叫的外部程式庫。本課程不會使用此資料夾。
* `src` — 此資料夾包含應用程式的主要原始程式碼。初始時，裡面會有一個檔案 — `main.cpp`.
* `test` — 此資料夾用來存放程式碼的單元測試

#### 檔案

* `main.cpp` — 此 `src` 資料夾中的檔案包含應用程式的進入點。開啟此檔案，裡面會有以下程式碼：

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    裝置啟動時，Arduino 架構會執行一次 `setup` 函式，接著重複執行 `loop` 函式，直到裝置關閉為止。

* `.gitignore` — 此檔案列出使用 git 進行原始程式碼控管時要忽略的檔案和目錄，例如上傳到 GitHub 儲存庫時。

* `platformio.ini` — 此檔案包含裝置和應用程式的設定。開啟此檔案，裡面會有以下程式碼：

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    此 `[env:seeed_wio_terminal]` 區段包含 Wio Terminal 的設定。您可以有多個 `env` 區段，讓程式碼能為多種開發板編譯。

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` 定義 Wio Terminal 使用的硬體 (以 ATSAMD51 為基礎的微控制器)
  * `board = seeed_wio_terminal` 定義微控制器開發板的類型 (Wio Terminal)
  * `framework = arduino` 定義此專案使用 Arduino 架構。

### 撰寫 Hello World 應用程式

現在您已準備好撰寫 Hello World 應用程式。

#### 工作 — 撰寫 Hello World 應用程式

撰寫 Hello World 應用程式。

1. 在 VS Code 中開啟 `main.cpp` 檔案

1. 將程式碼修改如下：

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    此 `setup` 函式會初始化與序列埠的連線；在此案例中，序列埠就是用來將 Wio Terminal 連接到電腦的 USB 連接埠。參數 `9600` 是 [鮑率](https://wikipedia.org/wiki/Symbol_rate) (也稱為符號率)，或是透過序列埠傳送資料的速度，單位為每秒位元數。此設定表示每秒傳送 9,600 個位元 (0 和 1) 。接著會等待序列埠就緒。

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. 將 Wio Terminal 設為上傳模式。每次上傳新程式碼到裝置時，都需要執行此操作：

    1. 快速向下撥動電源開關兩次；每次開關都會彈回開啟位置。

    1. 查看 USB 連接埠右側的藍色狀態 LED。它應該會閃爍。
    
    [![如何將 Wio Terminal 設為上傳模式的影片](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    點選上方圖片即可觀看操作影片。

1. 建置程式碼並上傳到 Wio Terminal

    1. 開啟 VS Code 命令選擇區

    1. 輸入 `PlatformIO Upload` 搜尋上傳選項，然後選取 *PlatformIO: Upload*

        ![命令選擇區中的 PlatformIO 上傳選項](../../../../../translated_images/zh-TW/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        如有需要，PlatformIO 會在上傳前自動建置程式碼。

    1. 程式碼會編譯並上傳到 Wio Terminal

        > 💁 如果您使用 macOS，會出現關於 <em>磁碟未正確退出</em> 的通知。這是因為在燒錄過程中，Wio Terminal 會掛載為磁碟機，而編譯後的程式碼寫入裝置時，該磁碟機便會中斷連線。您可以忽略此通知。

    ⚠️ 如果出現上傳連接埠無法使用的錯誤，請先確認 Wio Terminal 已連接到電腦、已使用螢幕左側的開關開啟，並已設為上傳模式。底部的綠燈應該亮起，藍燈則應該閃爍。如果仍然發生錯誤，請再次快速連續向下撥動電源/開關兩次，強制將 Wio Terminal 設為上傳模式，然後再次嘗試上傳。

PlatformIO 提供序列監控視窗，可監控 Wio Terminal 透過 USB 連接線傳送的資料。您可以用它監看由 `Serial.println("Hello World");` 指令傳送的資料。

1. 開啟 VS Code 命令選擇區

1. 輸入 `PlatformIO Serial` 搜尋序列監控視窗選項，然後選取 *PlatformIO: Serial Monitor*

    ![命令選擇區中的 PlatformIO 序列監控視窗選項](../../../../../translated_images/zh-TW/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    系統會開啟新的終端機，序列埠傳送的資料會串流到此終端機：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` 每隔 5 秒就會將內容印出到序列監控視窗。

> 💁 您可以在 [程式碼/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) 資料夾中找到此程式碼。

😀 您的「Hello World」程式成功執行了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->