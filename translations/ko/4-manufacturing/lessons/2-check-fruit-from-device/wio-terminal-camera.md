# 이미지 캡처 - Wio Terminal

이 수업에서는 Wio Terminal에 카메라를 추가하고, 카메라로 이미지를 캡처합니다.

## 하드웨어

Wio Terminal에는 카메라가 필요합니다.

사용할 카메라는 [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)입니다. OV2640 이미지 센서를 기반으로 한 2메가픽셀 카메라입니다. 이미지를 캡처할 때는 SPI 인터페이스를 통해 통신하고, 센서를 구성할 때는 I<sup>2</sup>C를 사용합니다.

## 카메라 연결

ArduCam에는 Grove 소켓이 없습니다. 대신 Wio Terminal의 GPIO 핀을 통해 SPI 버스와 I<sup>2</sup>C 버스에 모두 연결합니다.

### 작업 - 카메라 연결

카메라를 연결합니다.

![ArduCam 센서](../../../../../translated_images/ko/arducam.20e4e4cbb2682965.webp)

1. ArduCam 하단의 핀을 Wio Terminal의 GPIO 핀에 연결해야 합니다. 올바른 핀을 쉽게 찾을 수 있도록 Wio Terminal에 함께 제공되는 GPIO 핀 스티커를 핀 주위에 붙이세요:

    ![GPIO 핀 스티커가 붙어 있는 Wio Terminal](../../../../../translated_images/ko/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. 점퍼선을 사용하여 다음과 같이 연결합니다:

    | ArduCAM 핀 | Wio Terminal 핀 | 설명                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI 칩 선택                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI 컨트롤러 출력, 주변 장치 입력 |
    | MISO        | 21 (SPI_MISO)    | SPI 컨트롤러 입력, 주변 장치 출력 |
    | SCK         | 23 (SPI_SCLK)    | SPI 직렬 클록                        |
    | GND         | 6 (GND)          | 접지 - 0V                             |
    | VCC         | 4 (5V)           | 5V 전원 공급                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C 직렬 데이터              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C 직렬 클록             |

    ![점퍼선으로 ArduCam에 연결된 Wio Terminal](../../../../../translated_images/ko/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND와 VCC 연결은 ArduCam에 5V 전원을 공급합니다. 3V로 작동하는 Grove 센서와 달리 ArduCam은 5V로 작동합니다. 이 전원은 기기에 전원을 공급하는 USB-C 연결에서 직접 공급됩니다.

    > 💁 SPI 연결의 경우 ArduCam의 핀 라벨과 코드에서 사용하는 Wio Terminal 핀 이름은 이전 명명 규칙을 따릅니다. 이 수업의 안내에서는 코드에서 핀 이름을 사용하는 경우를 제외하고 새로운 명명 규칙을 사용합니다.

1. 이제 Wio Terminal을 컴퓨터에 연결할 수 있습니다.

## 카메라에 연결하도록 기기 프로그래밍하기

이제 Wio Terminal을 프로그래밍하여 연결된 ArduCAM 카메라를 사용할 수 있습니다.

### 작업 - 카메라에 연결하도록 기기 프로그래밍하기

1. PlatformIO를 사용하여 새로운 Wio Terminal 프로젝트를 만듭니다. 프로젝트 이름을 `fruit-quality-detector`으로 지정합니다. 다음 위치에 코드를 추가하여 `setup` 함수에서 직렬 포트를 구성합니다.

1. WiFi에 연결하는 코드를 추가하고, WiFi 자격 증명을 `config.h`라는 파일에 저장합니다. 필요한 라이브러리를 `platformio.ini` 파일에 추가하는 것도 잊지 마세요.

1. ArduCam 라이브러리는 `platformio.ini` 파일에서 설치할 수 있는 Arduino 라이브러리로 제공되지 않습니다. 대신 GitHub 페이지에서 소스 코드를 설치해야 합니다. 다음 방법 중 하나로 가져올 수 있습니다:

    * 다음 저장소를 복제하거나 [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub에서 다음 주소의 저장소로 이동하여 [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) 코드를 zip 파일로 다운로드합니다. 저장소 페이지의 **Code** 버튼을 사용하세요.

1. 이 코드에서 `ArduCAM` 폴더만 필요합니다. 폴더 전체를 프로젝트의 `lib` 폴더에 복사합니다.

    > ⚠️ 폴더 전체를 복사해야 코드가 `lib/ArduCam`에 위치합니다. `ArduCam` 폴더의 내용만 `lib` 폴더에 복사하지 말고 폴더 전체를 복사하세요.

1. ArduCam 라이브러리 코드는 여러 종류의 카메라에서 작동합니다. 사용할 카메라 종류는 컴파일러 플래그로 구성합니다. 이렇게 하면 사용하지 않는 카메라용 코드를 제거하여 빌드된 라이브러리를 가능한 한 작게 유지할 수 있습니다. OV2640 카메라용으로 라이브러리를 구성하려면 다음 내용을 `platformio.ini` 파일의 끝에 추가합니다:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    컴파일러 플래그 두 개를 설정합니다:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. 다음 위치에 헤더 파일을 추가합니다: `src` 라는 이름으로 `camera.h`폴더에 추가합니다. 이 파일에는 카메라와 통신하는 코드가 들어갑니다. 다음 코드를 파일에 추가합니다:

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

    이 코드는 ArduCam 라이브러리를 사용하여 카메라를 구성하는 저수준 코드이며, 필요할 때 SPI 버스를 사용하여 이미지를 추출합니다. ArduCam에만 해당하는 코드이므로 지금은 작동 방식을 걱정하지 않아도 됩니다.

1. 에서 `main.cpp`다른 `include` 문 아래에 다음 코드를 추가하여 이 새 파일을 포함하고 카메라 클래스의 인스턴스를 만듭니다:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    다음 코드는 `Camera` 이미지를 640 x 480 해상도의 JPEG로 저장하도록 설정합니다. 더 높은 해상도도 지원되지만 (최대 3280x2464까지 지원합니다), 이미지 분류기는 훨씬 더 작은 이미지에서 작동하므로 (227x227) 보다 큰 이미지를 캡처하여 전송할 필요가 없습니다.

1. 아래에 다음 코드를 추가하여 카메라를 설정하는 함수를 정의합니다:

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

    이 `setupCamera` 함수는 먼저 SPI 칩 선택 핀을 (`PIN_SPI_SS`) 높음으로 설정하여 Wio Terminal을 SPI 컨트롤러로 지정합니다. 그런 다음 I<sup>2</sup>C 및 SPI 버스를 시작합니다. 마지막으로 카메라 클래스가 초기화되어 카메라 센서 설정을 구성하고 모든 연결이 올바르게 구성되었는지 확인합니다.

1. 이 함수를 `setup` 함수의 끝에서 호출합니다:

    ```cpp
    setupCamera();
    ```

1. 이 코드를 빌드하여 업로드하고 직렬 모니터의 출력을 확인합니다. 다음이 표시되면 `Error setting up the camera!` ArduCam의 올바른 핀이 Wio Terminal의 올바른 GPIO 핀에 연결되었는지, 모든 점퍼 케이블이 제대로 꽂혀 있는지 배선을 확인합니다.

## 이미지 캡처

이제 Wio Terminal을 프로그래밍하여 버튼을 누르면 이미지를 캡처하도록 할 수 있습니다.

### 작업 - 이미지 캡처

1. 마이크로컨트롤러는 코드를 계속 실행하므로 센서의 반응 없이 사진 촬영 같은 작업을 시작하기는 어렵습니다. Wio Terminal에는 버튼이 있으므로 버튼 하나를 눌렀을 때 카메라가 작동하도록 설정할 수 있습니다. 다음 코드를 `setup` 함수 끝에 추가하여 C 버튼을 구성합니다 (상단에 있는 세 개의 버튼 중 전원 스위치에 가장 가까운 버튼).

    ![전원 스위치에 가장 가까운 상단의 C 버튼](../../../../../translated_images/ko/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    의 모드는 `INPUT_PULLUP` 입력 신호를 기본적으로 반전합니다. 예를 들어 일반적으로 버튼은 누르지 않았을 때 낮은 신호를 보내고, 눌렀을 때 높은 신호를 보냅니다. 다음과 같이 설정하면 `INPUT_PULLUP`, 버튼을 누르지 않았을 때 높은 신호를 보내고, 눌렀을 때 낮은 신호를 보냅니다.

1. 버튼을 눌렀을 때 반응하는 빈 함수를 `loop` 함수 앞에 추가합니다:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. 버튼을 누르면 `loop` 메서드에서 이 함수를 호출합니다:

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

    이 키는 버튼이 눌렸는지 확인합니다. 버튼이 눌리면 `buttonPressed` 함수가 호출되고 루프가 2초 동안 지연됩니다. 이는 버튼을 놓을 시간을 주어 길게 누른 동작이 두 번 등록되지 않도록 합니다.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. 다음 코드를 `buttonPressed` 함수에 추가합니다:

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

    이 코드는 `startCapture`를 호출하여 카메라 캡처를 시작합니다. 카메라 하드웨어는 요청 시 데이터를 반환하는 방식으로 작동하지 않습니다. 대신 캡처 시작 명령을 보내면 카메라가 백그라운드에서 이미지를 캡처하고 JPEG로 변환한 후 카메라 자체의 로컬 버퍼에 저장합니다. 그런 다음 `captureReady` 호출을 통해 이미지 캡처가 완료되었는지 확인합니다.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. 이 코드를 빌드하여 업로드하고 직렬 모니터의 출력을 확인합니다. C 버튼을 누를 때마다 이미지가 캡처되고 이미지 크기가 직렬 모니터에 표시됩니다.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    이미지마다 크기가 다릅니다. 이미지는 JPEG로 압축되며, 특정 해상도의 JPEG 파일 크기는 이미지에 담긴 내용에 따라 달라집니다.

> 💁 이 코드는 다음에서 찾을 수 있습니다: [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) 폴더.

😀 Wio Terminal로 이미지를 성공적으로 캡처했습니다.

## 선택 사항 - SD 카드를 사용하여 카메라 이미지 확인하기

카메라로 캡처한 이미지를 확인하는 가장 쉬운 방법은 Wio Terminal의 SD 카드에 저장한 다음 컴퓨터에서 보는 것입니다. 여분의 microSD 카드와 컴퓨터에 microSD 카드 슬롯 또는 어댑터가 있는 경우 이 단계를 수행하세요.

Wio Terminal은 최대 16GB 용량의 microSD 카드만 지원합니다. 더 큰 SD 카드는 작동하지 않습니다.

### 작업 - SD 카드를 사용하여 카메라 이미지 확인하기

1. 컴퓨터의 해당 애플리케이션을 사용하여 microSD 카드를 FAT32 또는 exFAT로 포맷합니다 (macOS의 디스크 유틸리티, Windows의 파일 탐색기 또는 Linux의 명령줄 도구를 사용합니다)

1. 전원 스위치 바로 아래의 슬롯에 microSD 카드를 삽입합니다. 딸깍 소리가 나고 제자리에 고정될 때까지 끝까지 밀어 넣으세요. 손톱이나 얇은 도구로 밀어야 할 수도 있습니다.

1. 다음 include 문을 `main.cpp` 파일의 맨 위에 추가합니다:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. 다음 함수를 `setup` 함수 앞에 추가합니다:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    이 코드는 SPI 버스를 사용하여 SD 카드를 구성합니다.

1. 이 코드를 `setup` 함수에서 호출합니다:

    ```cpp
    setupSDCard();
    ```

1. 다음 코드를 `buttonPressed` 함수 위에 추가합니다:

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

    이 코드는 파일 개수를 저장하는 전역 변수를 정의합니다. 이 변수는 이미지 파일 이름에 사용되며, 여러 이미지를 파일 이름을 증가시키면서 캡처할 수 있습니다. 즉, `1.jpg`, `2.jpg` 등으로 저장됩니다.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. 함수를 `saveToSDCard` 함수에서 호출합니다. 이 호출은 `buttonPressed` 이어야 합니다. 버퍼를 삭제하기 <strong>전에</strong> 호출하세요:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. 이 코드를 빌드하여 업로드하고 직렬 모니터의 출력을 확인합니다. C 버튼을 누를 때마다 이미지가 캡처되어 SD 카드에 저장됩니다.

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

1. microSD 카드의 전원을 끄고 카드를 살짝 밀었다가 놓아 꺼냅니다. 그러면 카드가 튀어나옵니다. 이 작업에는 얇은 도구를 사용해야 할 수도 있습니다. microSD 카드를 컴퓨터에 꽂아 이미지를 확인합니다.

    ![ArduCam으로 캡처한 바나나 사진](../../../../../translated_images/ko/banana-arducam.be1b32d4267a8194.webp)

    > 💁 카메라의 화이트 밸런스가 조정되기까지 몇 장의 이미지가 필요할 수 있습니다. 캡처한 이미지의 색상을 보면 이를 알 수 있습니다. 처음 몇 장은 색상이 이상해 보일 수 있습니다. 이를 해결하려면 `setup` 함수에서 무시할 이미지 몇 장을 캡처하도록 코드를 변경하면 됩니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->