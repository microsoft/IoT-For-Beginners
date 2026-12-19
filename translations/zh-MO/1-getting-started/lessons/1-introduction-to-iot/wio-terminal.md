# Wio Terminal

Seeed Studios 的 [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 是一款與 Arduino 相容的微控制器，內置 WiFi 及一些感應器和致動器，亦設有可連接更多感應器和致動器的連接埠，採用名為 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios 的 Wio Terminal](../../../../../translated_images/zh-MO/wio-terminal.b8299ee16587db9a.webp)

## 設定

如要使用 Wio Terminal，您需要在電腦上安裝一些免費軟件。在連接 WiFi 之前，您亦需要更新 Wio Terminal 韌體。

### 工作——設定

安裝所需軟件並更新韌體。

1. 安裝 Visual Studio Code (VS Code)。這是您將用來以 C/C++ 編寫裝置程式碼的編輯器。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安裝 VS Code。

    > 💁 另一款常用於 Arduino 開發的 IDE 是 [Arduino IDE](https://www.arduino.cc/en/software)。如果您已熟悉這個工具，可以用它代替 VS Code 和 PlatformIO，但課程中的指示將以使用 VS Code 為準。

1. 安裝 VS Code PlatformIO 擴充功能。這是 VS Code 的擴充功能，支援以 C/C++ 編寫微控制器程式。請參閱 [PlatformIO 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) ，了解如何在 VS Code 安裝此擴充功能。此擴充功能需要 Microsoft C/C++ 擴充功能才能處理 C 和 C++ 程式碼，而 C/C++ 擴充功能會在安裝 PlatformIO 時自動安裝。

1. 將 Wio Terminal 連接至電腦。Wio Terminal 底部設有 USB-C 連接埠，需將其連接至電腦的 USB 連接埠。Wio Terminal 隨附 USB-C 至 USB-A 連接線，但如果電腦只有 USB-C 連接埠，您便需要 USB-C 連接線或 USB-A 至 USB-C 轉接器。

1. 按照 [Wio Terminal Wiki WiFi 概覽文件](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) 中的指示設定 Wio Terminal 並更新韌體。

## Hello world

開始學習新的程式語言或技術時，傳統上會建立一個「Hello World」應用程式——一個會輸出類似 `"Hello World"` 文字的小型應用程式，以確認所有工具都已正確設定。

Wio Terminal 的 Hello World 應用程式可確保您已正確安裝 Visual Studio Code 和 PlatformIO，並已為微控制器開發完成設定。

### 建立 PlatformIO 專案

第一步是使用已設定為適用於 Wio Terminal 的 PlatformIO 建立新專案。

#### 工作——建立 PlatformIO 專案

建立 PlatformIO 專案。

1. 將 Wio Terminal 連接至電腦

1. 啟動 VS Code

1. 側邊選單列上會有 PlatformIO 圖示：

    ![PlatformIO 選單選項](../../../../../translated_images/zh-MO/vscode-platformio-menu.297be26b9733e5c4.webp)

    選取此選單項目，然後選取 *PIO Home -> Open*

    ![PlatformIO 開啟選項](../../../../../translated_images/zh-MO/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. 在歡迎畫面中，選取 **+ New Project** 按鈕

    ![新增專案按鈕](../../../../../translated_images/zh-MO/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. 在 *Project Wizard*:

    1. 中設定專案 `nightlight`

    1. 為專案命名 <em>在</em> Board `WIO` 下拉式選單中輸入 *以篩選開發板，然後選取*

    1. Seeeduino Wio Terminal <em>將</em> Framework <em>保留為</em>

    1. Arduino <em>保留</em> Use default location

    1. 核取方格為已勾選，或取消勾選並選取專案位置 <strong>選取</strong> Finish

    ![按鈕](../../../../../translated_images/zh-MO/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    已完成的專案精靈

### PlatformIO 會下載編譯 Wio Terminal 程式碼所需的元件，並建立您的專案。這可能需要幾分鐘。

探索 PlatformIO 專案

#### VS Code 檔案總管會顯示 PlatformIO 精靈建立的多個檔案和資料夾。

* `.pio` 資料夾
* `.vscode` — 此資料夾包含 PlatformIO 所需的暫存資料，例如程式庫或已編譯的程式碼。如果刪除，系統會自動重新建立；若您在 GitHub 等網站分享專案，則無需將此資料夾加入原始碼版本控制。
* `include` — 此資料夾包含 PlatformIO 和 VS Code 使用的設定。如果刪除，系統會自動重新建立；若您在 GitHub 等網站分享專案，則無需將此資料夾加入原始碼版本控制。
* `lib` — 此資料夾用於存放程式碼新增其他程式庫時所需的外部標頭檔。本課程不會使用此資料夾。
* `src` — 此資料夾用於存放您想在程式碼中呼叫的外部程式庫。本課程不會使用此資料夾。 `main.cpp`.
* `test` — 此資料夾包含應用程式的主要原始碼。起初，當中會有一個檔案——

#### — 此資料夾用於存放程式碼的單元測試

* `main.cpp` 檔案 `src` — 此檔案位於

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    資料夾中，包含應用程式的進入點。開啟此檔案，當中會有以下程式碼： `setup` 裝置啟動時，Arduino 框架會執行一次 `loop` 函式，然後重複執行

* `.gitignore` 函式，直至裝置關閉。

* `platformio.ini` — 此檔案列出加入 Git 原始碼版本控制時要忽略的檔案和目錄，例如將程式碼上載至 GitHub 儲存庫時。

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    — 此檔案包含裝置和應用程式的設定。開啟此檔案，當中會有以下程式碼： `[env:seeed_wio_terminal]` 此 `env` 區段包含 Wio Terminal 的設定。您可以有多個

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` 區段，讓程式碼可為多款開發板編譯。 (用以定義 Wio Terminal 使用的硬件)
  * `board = seeed_wio_terminal` 一款以 ATSAMD51 為基礎的微控制器 (用以定義微控制器開發板的類型)
  * `framework = arduino` Wio Terminal

### 用以定義此專案使用 Arduino 框架。

編寫 Hello World 應用程式

#### 現在您已準備好編寫 Hello World 應用程式。

工作——編寫 Hello World 應用程式

1. 編寫 Hello World 應用程式。 `main.cpp` 在 VS Code 中開啟

1. 檔案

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

    將程式碼修改為以下內容： `setup` 此 `9600` 函式會初始化與序列埠的連線；在此例中，序列埠是用來將 Wio Terminal 連接至電腦的 USB 連接埠。參數 [是](https://wikipedia.org/wiki/Symbol_rate) (鮑率)（亦稱為符號率） (，或是資料透過序列埠傳送的速度，以每秒位元數計算。此設定代表每秒傳送 9,600 個位元) （0 和 1）的資料。接着，程式會等待序列埠就緒。

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. 將 Wio Terminal 設為上載模式。每次上載新程式碼至裝置時，都需要執行此操作：

    1. 快速向下撥動電源開關兩次——每次撥動後，開關都會彈回開啟位置。

    1. 查看 USB 連接埠右側的藍色狀態 LED。它應會閃爍。
    
    [![示範如何將 Wio Terminal 設為上載模式的影片](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    按一下上方圖片即可觀看示範影片。

1. 將程式碼建置並上載至 Wio Terminal

    1. 開啟 VS Code 命令面板

    1. 輸入 `PlatformIO Upload` 以搜尋上載選項，然後選取 *PlatformIO: Upload*

        ![命令面板中的 PlatformIO 上載選項](../../../../../translated_images/zh-MO/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        如有需要，PlatformIO 會在上載前自動建置程式碼。

    1. 程式碼會編譯並上載至 Wio Terminal

        > 💁 如果您使用 macOS，畫面會顯示有關 <em>磁碟未正確退出</em> 的通知。這是因為 Wio Terminal 在燒錄過程中會掛載為磁碟，而編譯後的程式碼寫入裝置時，磁碟便會中斷連線。您可以忽略此通知。

    ⚠️ 如果出現上載連接埠無法使用的錯誤，請先確認 Wio Terminal 已連接至電腦，並使用螢幕左側的開關開啟電源，且已設為上載模式。底部的綠燈應會亮起，而藍燈應會閃爍。如果仍然出現錯誤，請再次快速向下撥動電源開/關兩次，強制 Wio Terminal 進入上載模式，然後再次嘗試上載。

PlatformIO 提供 Serial Monitor，可監察透過 USB 連接線從 Wio Terminal 傳送的資料。這讓您可以監察由 `Serial.println("Hello World");` 指令傳送的資料。

1. 開啟 VS Code 命令面板

1. 輸入 `PlatformIO Serial` 以搜尋 Serial Monitor 選項，然後選取 *PlatformIO: Serial Monitor*

    ![命令面板中的 PlatformIO Serial Monitor 選項](../../../../../translated_images/zh-MO/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    新的終端機會開啟，序列埠傳送的資料亦會串流至此終端機：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` 每隔 5 秒便會輸出至 Serial Monitor。

> 💁 您可以在 [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) 資料夾中找到此程式碼。

😀 您的「Hello World」程式成功執行了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->