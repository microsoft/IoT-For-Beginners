# 擷取影像 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 上加入相機，並從相機擷取影像。

## 硬件

Wio Terminal 需要一部相機。

你會使用的相機是 [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)。這是一部以 OV2640 影像感應器為基礎的 2 百萬像素相機。它透過 SPI 介面通訊以擷取影像，並使用 I<sup>2</sup>C 來設定感應器。

## 連接相機

ArduCam 沒有 Grove 插座，而是透過 Wio Terminal 上的 GPIO 接腳連接 SPI 和 I<sup>2</sup>C 匯流排。

### 任務 - 連接相機

連接相機。

![ArduCam 感應器](../../../../../translated_images/zh-HK/arducam.20e4e4cbb2682965.webp)

1. ArduCam 底部的接腳需要連接到 Wio Terminal 上的 GPIO 接腳。為了更容易找到正確的接腳，請將 Wio Terminal 隨附的 GPIO 接腳貼紙貼在接腳周圍：

    ![貼有 GPIO 接腳貼紙的 Wio Terminal](../../../../../translated_images/zh-HK/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. 使用跳線，進行以下連接：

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

    ![以跳線連接到 ArduCam 的 Wio Terminal](../../../../../translated_images/zh-HK/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND 和 VCC 連接為 ArduCam 提供 5V 電源。它以 5V 運作，不同於以 3V 運作的 Grove 感應器。電源直接來自為裝置供電的 USB-C 連接。

    > 💁 SPI 連接使用的 ArduCam 接腳標籤，以及程式碼中使用的 Wio Terminal 接腳名稱，仍沿用舊的命名慣例。本課程的指示會使用新的命名慣例，但程式碼中使用接腳名稱時除外。

1. 現在可以將 Wio Terminal 連接到電腦。

## 編寫程式讓裝置連接相機

現在可以為 Wio Terminal 編寫程式，讓它使用已連接的 ArduCAM 相機。

### 任務 - 編寫程式讓裝置連接相機

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `fruit-quality-detector`。在 `setup` 函式中加入程式碼，以設定序列埠。

1. 加入連接 WiFi 的程式碼，並將 WiFi 認證資料放在名為 `config.h`的檔案中。別忘記在 `platformio.ini` 檔案中加入所需的程式庫。

1. ArduCam 程式庫並非可從 `platformio.ini` 檔案安裝的 Arduino 程式庫。你需要從 GitHub 頁面下載原始碼來安裝。你可以：

    * 從以下位置複製 repo： [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * 前往 GitHub 上位於以下位置的 repo： [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) 然後按一下 **Code** 按鈕，以 ZIP 檔下載程式碼

1. 你只需要這份程式碼中的 `ArduCAM` 資料夾。將整個資料夾複製到專案中的 `lib` 資料夾。

    > ⚠️ 必須複製整個資料夾，確保程式碼位於 `lib/ArduCam`之中。不要只將 `ArduCam` 資料夾中的內容複製到 `lib` 資料夾，而是要將整個資料夾複製過去。

1. ArduCam 程式庫程式碼適用於多種類型的相機。你要使用的相機類型是透過編譯器旗標設定的；這樣會移除未使用相機的程式碼，盡可能縮小編譯後的程式庫。若要為 OV2640 相機設定程式庫，請在 `platformio.ini` 檔案末尾加入以下內容：

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    這會設定 2 個編譯器旗標：

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. 在 `src` 資料夾中加入一個名為 `camera.h`的標頭檔。此檔案會包含與相機通訊的程式碼。將以下程式碼加入此檔案：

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

    這是低階程式碼，會使用 ArduCam 程式庫設定相機，並在需要時透過 SPI 匯流排擷取影像。此程式碼專為 ArduCam 而設，因此目前你不需要了解其運作方式。

1. 在 `main.cpp`中，在其他 `include` 陳述式下方加入以下程式碼，以包含這個新檔案並建立相機類別的執行個體：

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    這會建立一個 `Camera` 以 640 x 480 解像度將影像儲存為 JPEG。雖然支援更高解像度 (最高可達 3280x2464)，但影像分類器使用的影像小得多 (227x227) 所以無需擷取並傳送更大的影像。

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

    這個 `setupCamera` 函式會先將 SPI 晶片選擇接腳設定為高電位 (`PIN_SPI_SS`) ，讓 Wio Terminal 成為 SPI 控制器。接着會啟動 I<sup>2</sup>C 和 SPI 匯流排。最後，它會初始化相機類別，以設定相機感應器的設定，並確保所有接線均正確。

1. 在 `setup` 函式末尾呼叫此函式：

    ```cpp
    setupCamera();
    ```

1. 編譯並上載此程式碼，然後檢查序列監視器的輸出。如果你看到 `Error setting up the camera!` ，請檢查接線，確保所有纜線都將 ArduCam 上的正確接腳連接到 Wio Terminal 上的正確 GPIO 接腳，並確保所有跳線都已妥善插好。

## 擷取影像

現在可以為 Wio Terminal 編寫程式，讓它在按下按鈕時擷取影像。

### 任務 - 擷取影像

1. 微控制器會持續執行程式碼，因此若不回應感應器，就很難觸發拍照之類的操作。Wio Terminal 設有按鈕，因此可以設定相機由其中一個按鈕觸發。在 `setup` 函式末尾加入以下程式碼，以設定 C 按鈕 (這是頂部三個按鈕之一，亦即最接近電源開關的按鈕).

    ![頂部最接近電源開關的 C 按鈕](../../../../../translated_images/zh-HK/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    的模式 `INPUT_PULLUP` 基本上會反轉輸入訊號。例如，一般情況下，按鈕在未按下時會傳送低電位訊號，按下時則會傳送高電位訊號。設定為 `INPUT_PULLUP`時，按鈕在未按下時會傳送高電位訊號，按下時則會傳送低電位訊號。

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

    此程式碼會檢查按鈕是否已按下。如果已按下，便會呼叫 `buttonPressed` 函式，並在迴圈中延遲 2 秒。這是為了留出時間讓使用者放開按鈕，避免長按被記錄兩次。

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

    此程式碼會呼叫 `startCapture`以開始擷取影像。相機硬件並不會在你要求時直接傳回資料，而是先接收開始擷取的指令，然後在背景中擷取影像，將影像轉換為 JPEG，並儲存在相機本身的本機緩衝區中。接着， `captureReady` 呼叫會檢查影像擷取是否已完成。

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. 編譯並上載此程式碼，然後檢查序列監視器的輸出。每次按下 C 按鈕時，都會擷取一張影像，並在序列監視器中看到影像大小。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    不同影像的大小各有不同。影像會壓縮為 JPEG，而指定解像度的 JPEG 檔案大小取決於影像內容。

> 💁 你可以在 [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) 資料夾中找到此程式碼。

😀 你已成功使用 Wio Terminal 擷取影像。

## 選用 - 使用 SD 卡檢查相機影像

查看相機擷取影像最簡單的方法，是將影像寫入 Wio Terminal 中的 SD 卡，然後在電腦上檢視。如果你有備用的 microSD 卡，以及電腦上的 microSD 卡插槽或轉接器，便可進行此步驟。

Wio Terminal 只支援容量不超過 16GB 的 microSD 卡。容量更大的 SD 卡將無法使用。

### 任務 - 使用 SD 卡檢查相機影像

1. 使用電腦上相應的應用程式，將 microSD 卡格式化為 FAT32 或 exFAT (macOS 上的 Disk Utility、Windows 上的 File Explorer，或 Linux 上的命令列工具)

1. 將 microSD 卡插入電源開關正下方的插槽。確保將卡完全插入，直至聽到卡入聲並固定在位；你可能需要用指甲或纖細的工具推入。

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

    這會為檔案計數定義一個全域變數。它會用於影像檔案名稱，讓你可以使用遞增的檔案名稱擷取多張影像—— `1.jpg`, `2.jpg` 依此類推。

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. 在 `saveToSDCard` 函式中呼叫 `buttonPressed` 函式。此呼叫應放在 <strong>之前</strong> 刪除緩衝區：

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. 編譯並上載此程式碼，然後檢查序列監視器的輸出。每次按下 C 按鈕時，都會擷取一張影像並儲存到 SD 卡。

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

1. 關閉裝置電源，然後輕輕推入並放開 microSD 卡將其退出，卡片便會彈出。你可能需要使用纖細的工具來操作。將 microSD 卡插入電腦以檢視影像。

    ![使用 ArduCam 擷取的香蕉照片](../../../../../translated_images/zh-HK/banana-arducam.be1b32d4267a8194.webp)

    > 💁 相機可能需要擷取幾張影像才能調整好白平衡。你可以從影像的色彩看出這一點；最初幾張影像的色彩可能會有偏差。你可以修改程式碼，在 `setup` 函式中擷取幾張不使用的影像來解決這個問題。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->