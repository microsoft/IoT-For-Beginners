# Wio Terminal

由 [Seeed Studios 的 Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 是一款兼容 Arduino 的微控制器，內置 WiFi 及一些感應器和致動器，亦設有連接埠，可透過名為 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios 的 Wio Terminal](../../../../../translated_images/zh-HK/wio-terminal.b8299ee16587db9a.webp)

## 設定

要使用 Wio Terminal，你需要在電腦上安裝一些免費軟件。你亦需要更新 Wio Terminal 韌體，才能連接 WiFi。

### 工作 — 設定

安裝所需軟件並更新韌體。

1. 安裝 Visual Studio Code (VS Code)。這是你將用來以 C/及 C++ 編寫裝置程式碼的編輯器。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解安裝 VS Code 的指示。

    > 💁 另一款適用於 Arduino 開發的熱門 IDE 是 [Arduino IDE](https://www.arduino.cc/en/software)。如果你已熟悉這個工具，可以用它取代 VS Code 和 PlatformIO，但課程中的指示會以使用 VS Code 為準。

1. 安裝 VS Code PlatformIO 擴充功能。這是 VS Code 的擴充功能，支援以 C/及 C++ 編寫微控制器程式。請參閱 [PlatformIO 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) ，了解如何在 VS Code 安裝此擴充功能。此擴充功能需要 Microsoft C/及 C++ 擴充功能，才能使用 C 和 C++ 程式碼，而 C/及 C++ 擴充功能會在安裝 PlatformIO 時自動安裝。

1. 將 Wio Terminal 連接到電腦。Wio Terminal 底部設有 USB-C 連接埠，需要連接到電腦上的 USB 連接埠。Wio Terminal 隨附 USB-C 轉 USB-A 線，但如果電腦只有 USB-C 連接埠，你就需要 USB-C 線，或 USB-A 轉 USB-C 轉接器。

1. 按照 [Wio Terminal Wiki WiFi 概覽文件](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) 中的指示設定 Wio Terminal 並更新韌體。

## Hello world

開始學習新的程式語言或技術時，傳統做法是建立「Hello World」應用程式——一個會輸出類似以下文字的小型應用程式 `"Hello World"` ，以顯示所有工具均已正確設定。

Wio Terminal 的 Hello World 應用程式會確保你已正確安裝 Visual Studio Code 和 PlatformIO，並已將它們設定好以供微控制器開發使用。

### 建立 PlatformIO 專案

第一步是使用已設定為適用於 Wio Terminal 的 PlatformIO 建立新專案。

#### 工作 — 建立 PlatformIO 專案

建立 PlatformIO 專案。

1. 將 Wio Terminal 連接到電腦

1. 啟動 VS Code

1. PlatformIO 圖示會出現在側邊功能表列：

    ![Platform IO 功能表選項](../../../../../translated_images/zh-HK/vscode-platformio-menu.297be26b9733e5c4.webp)

    選取此功能表項目，然後選取 *PIO Home -> Open*

    ![Platform IO 開啟選項](../../../../../translated_images/zh-HK/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. 在歡迎畫面中，選取 **+ New Project** 按鈕

    ![新增專案按鈕](../../../../../translated_images/zh-HK/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. 在 *Project Wizard*:

    1. 中設定專案 `nightlight`

    1. 為專案命名 <em>在</em> Board `WIO` 下拉式選單中輸入 *以篩選開發板，然後選取*

    1. Seeeduino Wio Terminal <em>將</em> Framework <em>保留為</em>

    1. Arduino <em>可以保留已勾選的</em> Use default location

    1. 核取方塊，或取消勾選並選取專案的位置 <strong>選取</strong> Finish

    ![按鈕](../../../../../translated_images/zh-HK/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    已完成的專案精靈

### 探索 PlatformIO 專案

VS Code 檔案總管會顯示 PlatformIO 精靈建立的多個檔案和資料夾。

#### 資料夾

* `.pio` — 此資料夾包含 PlatformIO 所需的暫存資料，例如程式庫或已編譯的程式碼。刪除後會自動重新建立。如果你在 GitHub 等網站分享專案，就不需要將此資料夾加入原始碼控制。
* `.vscode` — 此資料夾包含 PlatformIO 和 VS Code 使用的設定。刪除後會自動重新建立。如果你在 GitHub 等網站分享專案，就不需要將此資料夾加入原始碼控制。
* `include` — 此資料夾用來存放新增程式庫至程式碼時所需的外部標頭檔。本課程不會用到此資料夾。
* `lib` — 此資料夾用來存放你想在程式碼中呼叫的外部程式庫。本課程不會用到此資料夾。
* `src` — 此資料夾包含應用程式的主要原始碼。初始時，它會包含一個檔案 — `main.cpp`.
* `test` — 此資料夾用來存放程式碼的單元測試

#### 檔案

* `main.cpp` — 此檔案位於 `src` 資料夾中，包含應用程式的進入點。開啟此檔案，當中會有以下程式碼：

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    裝置啟動時，Arduino 框架會執行一次 `setup` 函式，然後重複執行 `loop` 函式，直至裝置關閉。

* `.gitignore` — 此檔案列出使用 git 原始碼控制加入程式碼時要忽略的檔案和目錄，例如上載至 GitHub 上的儲存庫時。

* `platformio.ini` — 此檔案包含裝置和應用程式的設定。開啟此檔案，當中會有以下程式碼：

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    此 `[env:seeed_wio_terminal]` 部分包含 Wio Terminal 的設定。你可以有多個 `env` 部分，讓程式碼可為多款開發板編譯。

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` 定義 Wio Terminal 使用的硬件 (一款以 ATSAMD51 為核心的微控制器)
  * `board = seeed_wio_terminal` 定義微控制器開發板的類型 (Wio Terminal)
  * `framework = arduino` 定義此專案使用 Arduino 框架。

### 編寫 Hello World 應用程式

現在你已準備好編寫 Hello World 應用程式。

#### 工作 — 編寫 Hello World 應用程式

編寫 Hello World 應用程式。

1. 在 VS Code 開啟 `main.cpp` 檔案

1. 修改程式碼，使其符合以下內容：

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

    此 `setup` 函式會初始化與序列埠的連線——在這個例子中，就是用來將 Wio Terminal 連接到電腦的 USB 連接埠。參數 `9600` 代表 [鮑率](https://wikipedia.org/wiki/Symbol_rate) (亦稱符號率)，即資料透過序列埠傳送的速度，以每秒位元數計算。此設定表示每秒傳送 9,600 個位元 (0 和 1) 的資料。然後程式會等待序列埠準備就緒。

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. 將 Wio Terminal 設定為上載模式。每次上載新程式碼至裝置時，都需要執行此操作：

    1. 快速向下撥動電源開關兩次——每次開關都會彈回開啟位置。

    1. 查看 USB 連接埠右側的藍色狀態 LED。它應該會閃爍。
    
    [![示範如何將 Wio Terminal 設定為上載模式的影片](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    按一下上方圖片即可觀看示範操作的影片。

1. 建置程式碼並上載至 Wio Terminal

    1. 開啟 VS Code 命令選擇區

    1. 輸入 `PlatformIO Upload` 以搜尋上載選項，然後選取 *PlatformIO: Upload*

        ![命令選擇區中的 PlatformIO 上載選項](../../../../../translated_images/zh-HK/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        如有需要，PlatformIO 會在上載前自動建置程式碼。

    1. 程式碼會編譯並上載至 Wio Terminal

        > 💁 如果你使用 macOS，系統會顯示關於 <em>磁碟未正確退出</em> 的通知。這是因為在燒錄過程中，Wio Terminal 會掛載為磁碟，而編譯後的程式碼寫入裝置時，磁碟便會中斷連線。你可以忽略此通知。

    ⚠️ 如果出現上載埠無法使用的錯誤，請先確認 Wio Terminal 已連接到電腦、已使用螢幕左側的開關開啟，並已設定為上載模式。底部的綠燈應該亮起，而藍燈應該閃爍。如果錯誤仍然出現，請再次快速連續向下撥動開啟/／關閉開關兩次，強制 Wio Terminal 進入上載模式，然後再次嘗試上載。

PlatformIO 提供序列監視器，可監察透過 USB 線從 Wio Terminal 傳送的資料。這讓你可以監察由 `Serial.println("Hello World");` 指令傳送的資料。

1. 開啟 VS Code 命令選擇區

1. 輸入 `PlatformIO Serial` 以搜尋序列監視器選項，然後選取 *PlatformIO: Serial Monitor*

    ![命令選擇區中的 PlatformIO 序列監視器選項](../../../../../translated_images/zh-HK/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    新的終端機會開啟，序列埠傳送的資料會串流至此終端機：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` 每 5 秒就會將內容輸出至序列監視器。

> 💁 你可以在 [程式碼/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) 資料夾中找到此程式碼。

😀 你的「Hello World」程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->