# 拍攝影像 - Wio Terminal

在本部分課程中，你會為 Wio Terminal 加入攝影機，並使用它拍攝影像。

## 硬件

Wio Terminal 需要一部攝影機。

你將使用的攝影機是 [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)。這是一部採用 OV2640 影像感測器的 2 百萬像素攝影機。它透過 SPI 介面通訊以拍攝影像，並使用 I<sup>2</sup>C 設定感測器。

## 連接攝影機

ArduCam 沒有 Grove 插座，而是透過 Wio Terminal 上的 GPIO 接腳連接 SPI 和 I<sup>2</sup>C 匯流排。

### 任務 - 連接攝影機

連接攝影機。

![ArduCam 感測器](../../../../../translated_images/zh-MO/arducam.20e4e4cbb2682965.webp)

1. ArduCam 底部的接腳需要連接至 Wio Terminal 的 GPIO 接腳。為方便識別正確接腳，請將隨 Wio Terminal 附上的 GPIO 接腳貼紙貼在接腳附近：

    ![貼有 GPIO 接腳貼紙的 Wio Terminal](../../../../../translated_images/zh-MO/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. 使用跳線作以下連接：

    | ArduCAM 接腳 | Wio Terminal 接腳 | 說明                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI 晶片選擇                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI 控制器輸出、周邊裝置輸入 |
    | MISO        | 21 (SPI_MISO)    | SPI 控制器輸入、周邊裝置輸出 |
    | SCK         | 23 (SPI_SCLK)    | SPI 序列時鐘                        |
    | GND         | 6 (GND)          | 接地 - 0V                             |
    | VCC         | 4 (5V)           | 5V 電源                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C 序列資料              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C 序列時鐘             |

    ![使用跳線連接至 ArduCam 的 Wio Terminal](../../../../../translated_images/zh-MO/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND 和 VCC 連接為 ArduCam 提供 5V 電源。它以 5V 運作，與使用 3V 的 Grove 感測器不同。電源直接來自為裝置供電的 USB-C 連接。

    > 💁 SPI 連接的 ArduCam 接腳標籤，以及程式碼中使用的 Wio Terminal 接腳名稱，仍沿用舊的命名慣例。本課程的指示會使用新的命名慣例，但接腳名稱在程式碼中使用時除外。

1. 現在可以將 Wio Terminal 連接至電腦。

## 編寫程式，讓裝置連接攝影機

現在可以編寫程式，讓 Wio Terminal 使用已連接的 ArduCAM 攝影機。

### 任務 - 編寫程式，讓裝置連接攝影機

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `fruit-quality-detector`。在 `setup` 函式中加入程式碼，以設定序列埠。

1. 加入連接 WiFi 的程式碼，並將 WiFi 認證資料放在名為 `config.h`的檔案中。記得在 `platformio.ini` 檔案中加入所需的程式庫。

1. ArduCam 程式庫並非可從 `platformio.ini` 檔案安裝的 Arduino 程式庫。相反，你需要從其 GitHub 頁面取得原始碼並安裝。你可以：

    * 複製以下位置的儲存庫： [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * 前往 GitHub 上的儲存庫： [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) 然後按一下 **Code** 按鈕，將程式碼下載為 zip 檔案

1. 你只需要這份程式碼中的 `ArduCAM` 資料夾。將整個資料夾複製到專案中的 `lib` 資料夾。

    > ⚠️ 必須複製整個資料夾，讓程式碼位於 `lib/ArduCam`。不要只把 `ArduCam` 資料夾中的內容複製到 `lib` 資料夾，而是要複製整個資料夾。

1. ArduCam 程式庫程式碼適用於多種類型的攝影機。你想使用的攝影機類型會透過編譯器旗標設定，這樣就能移除未使用攝影機的程式碼，盡量縮小建置後的程式庫。若要為 OV2640 攝影機設定程式庫，請在 `platformio.ini` 檔案的末尾加入以下內容：

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    這會設定 2 個編譯器旗標：

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. 在 `src` 資料夾中加入一個名為 `camera.h`的標頭檔。此檔案會包含與攝影機通訊的程式碼。請在此檔案中加入以下程式碼：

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

    這是低階程式碼，會使用 ArduCam 程式庫設定攝影機，並在需要時透過 SPI 匯流排擷取影像。此程式碼專為 ArduCam 而設，因此目前無須了解其運作方式。

1. 在 `main.cpp`中，在其他 `include` 陳述式下方加入以下程式碼，以引入這個新檔案並建立攝影機類別的實例：

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    這會建立一個 `Camera` 以 640 x 480 解像度將影像儲存為 JPEG。雖然支援較高解像度 (最高可達 3280x2464)，但影像分類器使用的影像小得多 (227x227) 因此無須擷取和傳送更大的影像。

1. 在以下位置加入程式碼，以定義一個設定攝影機的函式：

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

    此 `setupCamera` 函式首先會設定 SPI 晶片選擇接腳 (`PIN_SPI_SS`) 為高電位，令 Wio Terminal 成為 SPI 控制器。接著會啟動 I<sup>2</sup>C 和 SPI 匯流排。最後會初始化攝影機類別，以設定攝影機感測器設定，並確保所有連接均正確無誤。

1. 在 `setup` 函式末尾呼叫此函式：

    ```cpp
    setupCamera();
    ```

1. 建置並上載此程式碼，然後查看序列監視器的輸出。如果看到 `Error setting up the camera!` ，請檢查接線，確保所有線纜都將 ArduCam 的正確接腳連接至 Wio Terminal 上的正確 GPIO 接腳，並確保所有跳線都已插妥。

## 拍攝影像

現在可以編寫程式，讓 Wio Terminal 在按下按鈕時拍攝影像。

### 任務 - 拍攝影像

1. 微控制器會持續執行程式碼，因此若不回應感測器，就不容易觸發拍照等操作。Wio Terminal 配有按鈕，因此可以設定攝影機由其中一個按鈕觸發。在 `setup` 函式末尾加入以下程式碼，以設定 C 按鈕 (這是頂部三個按鈕之一，位置最接近電源開關).

    ![最接近電源開關的頂部 C 按鈕](../../../../../translated_images/zh-MO/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    的模式 `INPUT_PULLUP` 基本上會反轉輸入訊號。例如，按鈕通常會在未按下時傳送低電位訊號，按下時傳送高電位訊號。設定為 `INPUT_PULLUP`時，未按下時會傳送高電位訊號，按下時則會傳送低電位訊號。

1. 在 `loop` 函式之前加入一個空函式，以回應按鈕按下事件：

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. 在按鈕被按下時，於 `loop` 方法中呼叫此函式：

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

    這個按鍵會檢查按鈕是否已按下。如果已按下，就會呼叫 `buttonPressed` 函式，並讓迴圈延遲 2 秒。這是為了留出時間讓按鈕放開，避免長按被重複記錄。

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

    這段程式碼會呼叫 `startCapture`來開始擷取影像。攝影機硬件不會在你要求時直接傳回資料；相反，你需要發出開始擷取的指令，攝影機便會在背景擷取影像、將影像轉換為 JPEG，並儲存在攝影機本身的本機緩衝區中。接著， `captureReady` 呼叫會檢查影像擷取是否已完成。

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. 建置並上載此程式碼，然後查看序列監視器的輸出。每次按下 C 按鈕，就會擷取一張影像，而你會在序列監視器中看到傳送的影像大小。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    不同影像的大小會有所不同。影像會以 JPEG 格式壓縮，而特定解像度的 JPEG 檔案大小取決於影像內容。

> 💁 你可以在 [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) 資料夾中找到此程式碼。

😀 你已成功使用 Wio Terminal 拍攝影像。

## 選做 - 使用 SD 卡檢視攝影機影像

檢視攝影機所拍攝影像的最簡單方法，是將影像寫入 Wio Terminal 中的 SD 卡，然後在電腦上檢視。如果你有備用的 microSD 卡，以及電腦上的 microSD 卡插槽或轉接器，請完成此步驟。

Wio Terminal 只支援容量不超過 16GB 的 microSD 卡。如果你的 SD 卡容量更大，就無法使用。

### 任務 - 使用 SD 卡檢視攝影機影像

1. 使用電腦上相應的應用程式，將 microSD 卡格式化為 FAT32 或 exFAT (例如 macOS 上的 Disk Utility、Windows 上的檔案總管，或 Linux 上的命令列工具)

1. 將 microSD 卡插入電源開關正下方的插槽。確保將卡完全插入，直至聽到卡嗒聲並固定在位。你可能需要用指甲或細小工具將它推入。

1. 在 `main.cpp` 檔案頂部加入以下 include 陳述式：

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

    這會透過 SPI 匯流排設定 SD 卡。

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

    這會為檔案計數定義一個全域變數。此變數用於影像檔案名稱，讓你可以拍攝多張影像，並為檔案名稱遞增編號—— `1.jpg`, `2.jpg` 依此類推。

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. 在 `saveToSDCard` 函式中呼叫 `buttonPressed` 函式。呼叫應該在 <strong>之前</strong> 刪除緩衝區：

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. 建置並上載此程式碼，然後查看序列監視器的輸出。每次按下 C 按鈕，就會擷取一張影像並儲存至 SD 卡。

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

1. 關閉 microSD 卡的電源，然後稍微按下再放開以退出卡片；卡片便會彈出。你可能需要使用細小工具操作。將 microSD 卡插入電腦以檢視影像。

    ![使用 ArduCam 拍攝的香蕉照片](../../../../../translated_images/zh-MO/banana-arducam.be1b32d4267a8194.webp)

    > 💁 攝影機的白平衡可能需要拍攝幾張影像才會調整好。你可以從所拍影像的色彩看出這點，最初幾張影像的顏色可能不準。你可以修改程式碼，讓它在 `setup` 函式中先拍攝幾張不予採用的影像，以此解決問題。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->