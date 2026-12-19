# 画像を撮影する - Wio Terminal

このレッスンでは、Wio Terminalにカメラを追加し、画像を撮影します。

## ハードウェア

Wio Terminalにはカメラが必要です。

使用するカメラは [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)です。OV2640イメージセンサーを搭載した200万画素のカメラです。画像を撮影するためにSPIインターフェースで通信し、<sup>2</sup>Cを使用してセンサーを設定します。

## カメラを接続する

ArduCamにはGroveソケットがありません。代わりに、Wio TerminalのGPIOピンを介してSPIバスとI<sup>2</sup>Cバスの両方に接続します。

### タスク - カメラを接続する

カメラを接続します。

![ArduCamセンサー](../../../../../translated_images/ja/arducam.20e4e4cbb2682965.webp)

1. ArduCamの底面にあるピンを、Wio TerminalのGPIOピンに接続する必要があります。正しいピンを見つけやすくするために、Wio Terminalに付属するGPIOピンのステッカーをピンの周囲に貼り付けてください。

    ![GPIOピンのステッカーを貼ったWio Terminal](../../../../../translated_images/ja/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ジャンパーワイヤーを使って、次のように接続します。

    | ArduCAMのピン | Wio Terminalのピン | 説明                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPIチップセレクト                         |
    | MOSI        | 19 (SPI_MOSI)    | SPIコントローラー出力、周辺機器入力 |
    | MISO        | 21 (SPI_MISO)    | SPIコントローラー入力、周辺機器出力 |
    | SCK         | 23 (SPI_SCLK)    | SPIシリアルクロック                        |
    | GND         | 6 (GND)          | グラウンド - 0V                             |
    | VCC         | 4 (5V)           | 5V電源                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>Cシリアルデータ              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>Cシリアルクロック             |

    ![ジャンパーワイヤーでArduCamに接続されたWio Terminal](../../../../../translated_images/ja/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GNDとVCCの接続により、ArduCamに5V電源が供給されます。3Vで動作するGroveセンサーとは異なり、ArduCamは5Vで動作します。この電力は、デバイスに給電するUSB-C接続から直接供給されます。

    > 💁 SPI接続では、ArduCamのピンラベルと、コードで使われるWio Terminalのピン名には、古い命名規則が使われています。このレッスンの手順では、コード内でピン名を使う場合を除き、新しい命名規則を使用します。

1. これで、Wio Terminalをコンピューターに接続できます。

## カメラに接続するようデバイスをプログラムする

これで、Wio Terminalをプログラムして、接続したArduCAMカメラを使えるようになりました。

### タスク - カメラに接続するようデバイスをプログラムする

1. PlatformIOを使って、新しいWio Terminalプロジェクトを作成します。このプロジェクトを `fruit-quality-detector`と名付けます。シリアルポートを設定する `setup` 関数にコードを追加します。

1. WiFiに接続するコードを追加します。WiFi認証情報は、 `config.h`という名前のファイルに記述します。必要なライブラリを `platformio.ini` ファイルに追加するのを忘れないでください。

1. ArduCamライブラリは、 `platformio.ini` ファイルからインストールできるArduinoライブラリとしては提供されていません。代わりに、GitHubページからソースをインストールする必要があります。入手方法は次のいずれかです。

    * リポジトリを [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * でクローンする [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) にあるリポジトリにアクセスし、 **Code** ボタンからコードをZIPファイルとしてダウンロードする

1. 必要なのは、このコードの `ArduCAM` フォルダーだけです。フォルダー全体をプロジェクトの `lib` フォルダーにコピーします。

    > ⚠️ フォルダー全体をコピーする必要があります。コードが `lib/ArduCam`に配置されるようにしてください。 `ArduCam` フォルダーの中身だけを `lib` フォルダーにコピーするのではなく、フォルダー全体をコピーしてください。

1. ArduCamライブラリのコードは、複数の種類のカメラで動作します。使用するカメラの種類はコンパイラーフラグで設定します。これにより、使わないカメラ用のコードを取り除き、ビルドされたライブラリをできるだけ小さくできます。OV2640カメラ用にライブラリを設定するには、次の内容を `platformio.ini` ファイルの末尾に追加します。

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    これにより、2つのコンパイラーフラグが設定されます。

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ヘッダーファイルを `src` フォルダーに追加し、 `camera.h`という名前を付けます。このファイルには、カメラと通信するコードを記述します。次のコードをファイルに追加してください。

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

    これは、ArduCamライブラリを使ってカメラを設定し、必要に応じてSPIバスから画像を取り出す低レベルのコードです。このコードはArduCamに特化しているため、現時点では仕組みを気にする必要はありません。

1. では、 `main.cpp`他の `include` ステートメントの下に次のコードを追加し、この新しいファイルをインクルードしてカメラクラスのインスタンスを作成します。

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    これにより、 `Camera` が作成され、解像度640×480のJPEGとして画像が保存されます。より高い解像度にも対応していますが、 (最大3280x2464)、画像分類器ははるかに小さい画像で動作します。 (227x227) そのため、より大きな画像を撮影して送信する必要はありません。

1. カメラをセットアップする関数を定義するため、以下のコードを追加します。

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

    この `setupCamera` 関数は、まずSPIチップセレクトピンを設定し、 (`PIN_SPI_SS`) をHIGHにしてWio TerminalをSPIコントローラーにします。次に、I<sup>2</sup>CとSPIのバスを起動します。最後に、カメラクラスを初期化します。これにより、カメラセンサーの設定が行われ、すべてが正しく接続されていることが確認されます。

1. この関数を `setup` 関数の末尾で呼び出します。

    ```cpp
    setupCamera();
    ```

1. このコードをビルドしてアップロードし、シリアルモニターの出力を確認します。もし `Error setting up the camera!` と表示されたら、配線を確認して、すべてのケーブルがArduCamの正しいピンとWio Terminalの正しいGPIOピンに接続されていること、またジャンパーケーブルがすべてしっかり差し込まれていることを確かめてください。

## 画像を撮影する

これで、ボタンを押したときに画像を撮影するよう、Wio Terminalをプログラムできます。

### タスク - 画像を撮影する

1. マイクロコントローラーはコードを継続的に実行するため、センサーに反応させずに写真撮影のような処理を実行するタイミングを決めるのは簡単ではありません。Wio Terminalにはボタンがあるので、ボタンの1つでカメラを起動できます。 `setup` 関数の末尾に次のコードを追加し、Cボタンを設定します (上部にある3つのボタンのうち、電源スイッチに最も近いボタン).

    ![上部にある、電源スイッチに最も近いCボタン](../../../../../translated_images/ja/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    のモードは、 `INPUT_PULLUP` 入力を実質的に反転させます。たとえば通常、ボタンは押されていないときにLOW信号を送り、押されているときにHIGH信号を送ります。 `INPUT_PULLUP`に設定すると、押されていないときにHIGH信号を送り、押されているときにLOW信号を送ります。

1. ボタンが押されたときに応答する空の関数を、 `loop` 関数の前に追加します。

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. ボタンが押されたときに、 `loop` メソッド内でこの関数を呼び出します。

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

    このキーは、ボタンが押されているかどうかを確認します。押されていたら、 `buttonPressed` 関数が呼び出され、ループは2秒間待機します。これは、ボタンを離す時間を確保し、長押しが2回として認識されないようにするためです。

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. 次のコードを `buttonPressed` 関数に追加します。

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

    このコードは、 `startCapture`を呼び出してカメラの撮影を開始します。カメラのハードウェアは、要求時にデータを返す仕組みではありません。撮影開始の指示を送ると、カメラはバックグラウンドで画像を撮影し、JPEGに変換して、カメラ本体のローカルバッファーに保存します。 `captureReady` 呼び出しで、画像の撮影が完了したかどうかを確認します。

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. このコードをビルドしてアップロードし、シリアルモニターの出力を確認します。Cボタンを押すたびに画像が撮影され、画像サイズがシリアルモニターに送信されます。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    画像によってサイズは異なります。JPEGとして圧縮されますが、同じ解像度でもJPEGファイルのサイズは画像の内容によって変わります。

> 💁 このコードは [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) フォルダーにあります。

😀 Wio Terminalで画像を撮影できました。

## 任意 - SDカードを使ってカメラ画像を確認する

カメラで撮影した画像を見る最も簡単な方法は、Wio Terminal内のSDカードに書き込み、コンピューターで表示することです。予備のmicroSDカードと、コンピューターにmicroSDカードスロット、またはアダプターがある場合は、この手順を実行してください。

Wio Terminalが対応しているmicroSDカードの容量は最大16GBです。それより大きいSDカードは動作しません。

### タスク - SDカードを使ってカメラ画像を確認する

1. コンピューターの適切なアプリケーションを使って、microSDカードをFAT32またはexFAT形式でフォーマットします (macOSではディスクユーティリティ、Windowsではエクスプローラー、Linuxではコマンドラインツールを使います)

1. microSDカードを電源スイッチのすぐ下にあるスロットに挿入します。カチッと音がして固定されるまで、しっかり奥まで差し込んでください。爪や細い工具で押し込む必要がある場合があります。

1. 次のincludeステートメントを `main.cpp` ファイルの先頭に追加します。

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. 次の関数を `setup` 関数の前に追加します。

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    これは、SPIバスを使ってSDカードを設定します。

1. これを `setup` 関数から呼び出します。

    ```cpp
    setupSDCard();
    ```

1. 次のコードを `buttonPressed` 関数の上に追加します。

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

    これにより、ファイル数を記録するグローバル変数が定義されます。この変数は画像ファイル名に使用され、ファイル名を順番に増やしながら複数の画像を撮影できるようにします。 `1.jpg`, `2.jpg` などとなります。

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. 次の関数を `saveToSDCard` 関数から呼び出します。この呼び出しは、 `buttonPressed` バッファーが削除される <strong>前に</strong> 行う必要があります。

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. このコードをビルドしてアップロードし、シリアルモニターの出力を確認します。Cボタンを押すたびに画像が撮影され、SDカードに保存されます。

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

1. microSDカードの電源を切り、カードを少し押し込んで離すと、カードが飛び出して取り出せます。細い工具が必要な場合があります。microSDカードをコンピューターに挿入して画像を表示します。

    ![ArduCamで撮影したバナナの写真](../../../../../translated_images/ja/banana-arducam.be1b32d4267a8194.webp)

    > 💁 カメラのホワイトバランスが調整されるまでに、何枚か撮影する必要がある場合があります。撮影した画像の色で分かります。最初の数枚は色合いが不自然に見えることがあります。 `setup` 関数内で、無視する画像を何枚か撮影するようコードを変更すれば、いつでも対処できます。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->