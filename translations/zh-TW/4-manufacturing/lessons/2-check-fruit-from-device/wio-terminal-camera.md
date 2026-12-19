# 擷取影像 - Wio Terminal

在本課程的這個部分，您將在 Wio Terminal 上加裝相機，並使用它擷取影像。

## 硬體

Wio Terminal 需要一台相機。

您將使用的相機是 [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)。這是一台以 OV2640 影像感測器為基礎的 200 萬畫素相機。它透過 SPI 介面進行通訊以擷取影像，並使用 I<sup>2</sup>C 設定感測器。

## 連接相機

ArduCam 沒有 Grove 插座，而是透過 Wio Terminal 上的 GPIO 接腳連接 SPI 和 I<sup>2</sup>C 匯流排。

### 任務 - 連接相機

連接相機。

![ArduCam 感測器](../../../../../translated_images/zh-TW/arducam.20e4e4cbb2682965.webp)

1. ArduCam 底部的接腳需要連接到 Wio Terminal 上的 GPIO 接腳。為了方便找到正確的接腳，請將 Wio Terminal 隨附的 GPIO 接腳貼紙貼在接腳周圍：

    ![貼有 GPIO 接腳貼紙的 Wio Terminal](../../../../../translated_images/zh-TW/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. 使用跳線進行以下連接：

    | ArduCAM 接腳 | Wio Terminal 接腳 | 說明                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI 晶片選擇                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI 控制器輸出、周邊裝置輸入 |
    | MISO        | 21 (SPI_MISO)    | SPI 控制器輸入、周邊裝置輸出 |
    | SCK         | 23 (SPI_SCLK)    | SPI 序列時脈                        |
    | GND         | 6 (GND)          | 接地 - 0V                             |
    | VCC         | 4 (5V)           | 5V 電源供應                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C 序列資料              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C 序列時脈             |

    ![使用跳線將 Wio Terminal 連接到 ArduCam](../../../../../translated_images/zh-TW/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND 和 VCC 連接會為 ArduCam 提供 5V 電源。它的工作電壓為 5V，不同於工作電壓為 3V 的 Grove 感測器。此電源直接來自為裝置供電的 USB-C 連線。

    > 💁 SPI 連線的 ArduCam 接腳標籤和程式碼中使用的 Wio Terminal 接腳名稱，仍採用舊的命名慣例。本課程的說明會使用新的命名慣例，但程式碼中的接腳名稱除外。

1. 現在可以將 Wio Terminal 連接到電腦。

## 設定裝置以連接相機

現在可以對 Wio Terminal 進行程式設計，以使用已連接的 ArduCAM 相機。

### 任務 - 設定裝置以連接相機

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案。將此專案命名為 `fruit-quality-detector`。在 `setup` 函式中加入程式碼，以設定序列埠。

1. 加入連接 WiFi 的程式碼，並將 WiFi 認證資料放在名為 `config.h`的檔案中。別忘了將所需的程式庫加入 `platformio.ini` 檔案。

1. ArduCam 程式庫無法從 `platformio.ini` 檔案以 Arduino 程式庫的形式安裝。您需要從 GitHub 頁面取得原始碼並安裝。您可以透過以下任一方式取得：

    * 從以下位置複製存放庫： [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * 前往 GitHub 上的存放庫： [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) 並從 **Code** 按鈕下載 ZIP 格式的程式碼

1. 您只需要這份程式碼中的 `ArduCAM` 資料夾。將整個資料夾複製到專案中的 `lib` 資料夾。

    > ⚠️ 必須複製整個資料夾，讓程式碼位於 `lib/ArduCam`。請勿只將 `ArduCam` 資料夾的內容複製到 `lib` 資料夾，而是要複製整個資料夾。

1. ArduCam 程式庫程式碼適用於多種類型的相機。您要使用的相機類型是透過編譯器旗標設定的，這樣便能移除未使用相機的程式碼，讓建置後的程式庫盡可能精簡。若要為 OV2640 相機設定程式庫，請在 `platformio.ini` 檔案末尾加入以下內容：

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    這會設定 2 個編譯器旗標：

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. 在 `src` 資料夾中新增一個標頭檔，命名為 `camera.h`。此檔案將包含與相機通訊的程式碼。將以下程式碼加入此檔案：

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    這是使用 ArduCam 程式庫設定相機的低階程式碼，並在需要時透過 SPI 匯流排擷取影像。此程式碼專用於 ArduCam，因此目前不必擔心它的運作方式。

1. 在 `main.cpp`中，於其他 `include` 陳述式下方加入以下程式碼，以引入這個新檔案並建立相機類別的執行個體：

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    這會建立一個 `Camera` 物件，並以 640 x 480 的解析度將影像儲存為 JPEG。雖然也支援更高的解析度 (最高可達 3280x2464)，但影像分類器使用的影像小得多 (227x227) 因此不需要擷取並傳送更大的影像。

1. 在下方加入以下程式碼，以定義設定相機的函式：

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    這個 `setupCamera` 函式會先將 SPI 晶片選擇接腳設定為高電位 (`PIN_SPI_SS`) ，使 Wio Terminal 成為 SPI 控制器。接著啟動 I<sup>2</sup>C 和 SPI 匯流排。最後初始化相機類別，設定相機感測器並確認所有接線都正確。

1. 在 `setup` 函式的結尾呼叫此函式：

    ```cpp
    setupCamera();
    ```

1. 建置並上傳此程式碼，然後查看序列監控視窗的輸出。如果看到 `Error setting up the camera!` ，請檢查接線，確認所有纜線都將 ArduCam 上的接腳連接到 Wio Terminal 上正確的 GPIO 接腳，並確認所有跳線都已妥善插入。

## 擷取影像

現在可以對 Wio Terminal 進行程式設計，讓它在按下按鈕時擷取影像。

### 任務 - 擷取影像

1. 微控制器會持續執行程式，因此若不回應感測器，就不容易觸發拍照之類的動作。Wio Terminal 配有按鈕，因此可以設定相機由其中一個按鈕觸發。將以下程式碼加到 `setup` 函式的結尾，以設定 C 按鈕 (（頂端三個按鈕之一，最靠近電源開關的那個）。).

    ![最靠近電源開關的頂端 C 按鈕](../../../../../translated_images/zh-TW/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    的模式 `INPUT_PULLUP` 基本上會反轉輸入訊號。例如，按鈕通常會在未按下時傳送低電位訊號，按下時傳送高電位訊號。設定為 `INPUT_PULLUP`時，按鈕會在未按下時傳送高電位訊號，按下時傳送低電位訊號。

1. 在 `loop` 函式之前加入一個空函式，以回應按鈕按下事件：

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. 在按鈕按下時，於 `loop` 方法中呼叫此函式：

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    這段程式碼會檢查按鈕是否按下。如果按下，便會呼叫 `buttonPressed` 函式，並讓迴圈延遲 2 秒。這是為了留出時間讓按鈕放開，避免長按被記錄兩次。

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. 在 `buttonPressed` 函式中加入以下程式碼：

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    這段程式碼會呼叫 `startCapture`來開始擷取影像。相機硬體並不會在您要求時直接傳回資料，而是接收開始擷取的指令，接著在背景擷取影像、將影像轉換成 JPEG，並儲存在相機本身的本機緩衝區中。 `captureReady` 呼叫會接著檢查影像擷取是否已完成。

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. 建置並上傳此程式碼，然後查看序列監控視窗的輸出。每次按下 C 按鈕時，都會擷取一張影像，並在序列監控視窗中看到影像大小。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    不同影像的大小會有所不同。影像會壓縮成 JPEG，而特定解析度的 JPEG 檔案大小取決於影像內容。

> 💁 您可以在 [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) 資料夾中找到這份程式碼。

😀 您已成功使用 Wio Terminal 擷取影像。

## 選擇性步驟 - 使用 SD 卡檢視相機影像

檢視相機擷取影像最簡單的方式，是將影像寫入 Wio Terminal 中的 SD 卡，再於電腦上檢視。如果您有備用的 microSD 卡，且電腦具備 microSD 卡插槽或轉接器，請完成此步驟。

Wio Terminal 僅支援容量不超過 16GB 的 microSD 卡。若 SD 卡容量更大，就無法使用。

### 任務 - 使用 SD 卡檢視相機影像

1. 使用電腦上的適當應用程式，將 microSD 卡格式化為 FAT32 或 exFAT (macOS 上的「磁碟工具程式」、Windows 上的「檔案總管」，或 Linux 上的命令列工具)

1. 將 microSD 卡插入電源開關正下方的插槽。將卡片完全插入，直到聽見喀一聲並固定在位置上；您可能需要用指甲或細工具推入。

1. 在 `main.cpp` 檔案頂端加入以下 include 陳述式：

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. 在 `setup` 函式之前加入以下函式：

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    這會使用 SPI 匯流排設定 SD 卡。

1. 在 `setup` 函式中呼叫此函式：

    ```cpp
    setupSDCard();
    ```

1. 在 `buttonPressed` 函式上方加入以下程式碼：

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    這會為檔案計數定義一個全域變數。此變數用於影像檔名，讓您可以擷取多張影像，並以遞增的檔名儲存，例如 `1.jpg`, `2.jpg` 依此類推。

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. 在 `saveToSDCard` 函式中呼叫 `buttonPressed` 函式。此呼叫應該放在 <strong>之前</strong> 刪除緩衝區：

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. 建置並上傳此程式碼，然後查看序列監控視窗的輸出。每次按下 C 按鈕時，都會擷取影像並儲存到 SD 卡。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. 關閉 microSD 卡的電源，稍微將卡片推入再放開，即可退出。您可能需要使用細工具操作。將 microSD 卡插入電腦即可檢視影像。

    ![使用 ArduCam 擷取的香蕉照片](../../../../../translated_images/zh-TW/banana-arducam.be1b32d4267a8194.webp)

    > 💁 相機可能需要拍攝幾張影像，才能調整白平衡。從擷取影像的色彩就能看出來，前幾張的色彩可能會不太正常。您可以修改程式碼，先擷取幾張不予採用的影像來處理這個問題，方法是在 `setup` 函式中進行調整。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->