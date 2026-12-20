# Chụp ảnh - Wio Terminal

Trong phần này của bài học, bạn sẽ thêm một camera vào Wio Terminal và chụp ảnh bằng camera đó.

## Phần cứng

Wio Terminal cần một camera.

Camera bạn sẽ sử dụng là [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Đây là camera 2 megapixel dựa trên cảm biến hình ảnh OV2640. Camera giao tiếp qua giao diện SPI để chụp ảnh và sử dụng I<sup>2</sup>C để cấu hình cảm biến.

## Kết nối camera

ArduCam không có ổ cắm Grove; thay vào đó, camera kết nối với cả bus SPI và I<sup>2</sup>C thông qua các chân GPIO trên Wio Terminal.

### Bài tập - kết nối camera

Kết nối camera.

![Cảm biến ArduCam](../../../../../translated_images/vi/arducam.20e4e4cbb2682965.webp)

1. Các chân ở mặt dưới của ArduCam cần được nối với các chân GPIO trên Wio Terminal. Để dễ xác định đúng chân hơn, hãy dán nhãn chân GPIO đi kèm với Wio Terminal quanh các chân:

    ![Wio Terminal có dán nhãn chân GPIO](../../../../../translated_images/vi/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Dùng dây nối jumper để thực hiện các kết nối sau:

    | Chân ArduCAM | Chân Wio Terminal | Mô tả                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Chọn chip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Đầu ra bộ điều khiển SPI, đầu vào thiết bị ngoại vi |
    | MISO        | 21 (SPI_MISO)    | Đầu vào bộ điều khiển SPI, đầu ra thiết bị ngoại vi |
    | SCK         | 23 (SPI_SCLK)    | Xung nhịp nối tiếp SPI                        |
    | GND         | 6 (GND)          | Nối đất - 0V                             |
    | VCC         | 4 (5V)           | Nguồn điện 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Dữ liệu nối tiếp              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Xung nhịp nối tiếp             |

    ![Wio Terminal được nối với ArduCam bằng dây nối jumper](../../../../../translated_images/vi/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Các kết nối GND và VCC cấp nguồn 5V cho ArduCam. Thiết bị hoạt động ở mức 5V, không giống như các cảm biến Grove hoạt động ở mức 3V. Nguồn điện này được cấp trực tiếp từ kết nối USB-C dùng để cấp nguồn cho thiết bị.

    > 💁 Với kết nối SPI, nhãn chân trên ArduCam và tên chân Wio Terminal được dùng trong mã vẫn sử dụng quy ước đặt tên cũ. Các hướng dẫn trong bài học này sẽ sử dụng quy ước đặt tên mới, ngoại trừ khi tên chân được dùng trong mã.

1. Bây giờ bạn có thể kết nối Wio Terminal với máy tính.

## Lập trình thiết bị để kết nối với camera

Giờ đây, Wio Terminal có thể được lập trình để sử dụng camera ArduCAM đã kết nối.

### Bài tập - lập trình thiết bị để kết nối với camera

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên dự án là `fruit-quality-detector`. Thêm mã vào `setup` hàm để cấu hình cổng nối tiếp.

1. Thêm mã để kết nối WiFi, với thông tin xác thực WiFi của bạn trong tệp có tên `config.h`. Đừng quên thêm các thư viện cần thiết vào tệp `platformio.ini` .

1. Thư viện ArduCam không có sẵn dưới dạng thư viện Arduino có thể cài đặt từ tệp `platformio.ini` . Thay vào đó, bạn cần cài đặt thư viện từ mã nguồn trên trang GitHub của họ. Bạn có thể lấy thư viện bằng một trong các cách sau:

    * Sao chép kho lưu trữ từ [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Truy cập kho lưu trữ trên GitHub tại [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) và tải mã xuống dưới dạng tệp zip từ nút **Code** (Mã)

1. Bạn chỉ cần thư mục `ArduCAM` trong mã này. Sao chép toàn bộ thư mục vào thư mục `lib` trong dự án của bạn.

    > ⚠️ Phải sao chép toàn bộ thư mục để mã nằm trong `lib/ArduCam`. Đừng chỉ sao chép nội dung của thư mục `ArduCam` vào thư mục `lib` ; hãy sao chép toàn bộ thư mục.

1. Mã thư viện ArduCam hoạt động với nhiều loại camera. Loại camera bạn muốn sử dụng được cấu hình bằng các cờ trình biên dịch - cách này giúp thư viện sau khi biên dịch nhỏ nhất có thể bằng cách loại bỏ mã dành cho những camera bạn không sử dụng. Để cấu hình thư viện cho camera OV2640, hãy thêm nội dung sau vào cuối tệp `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Thao tác này thiết lập 2 cờ trình biên dịch:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Thêm một tệp header vào thư mục `src` có tên `camera.h`. Tệp này sẽ chứa mã giao tiếp với camera. Thêm mã sau vào tệp này:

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

    Đây là mã cấp thấp cấu hình camera bằng các thư viện ArduCam và trích xuất ảnh khi cần thông qua bus SPI. Mã này dành riêng cho ArduCam, vì vậy bạn chưa cần lo lắng về cách thức hoạt động của nó.

1. Trong tệp `main.cpp`, thêm mã sau bên dưới các câu lệnh `include` khác để đưa tệp mới này vào và tạo một đối tượng của lớp camera:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Thao tác này tạo một `Camera` để lưu ảnh dưới dạng JPEG với độ phân giải 640 x 480. Mặc dù có hỗ trợ độ phân giải cao hơn (lên đến 3280x2464), bộ phân loại hình ảnh hoạt động với ảnh nhỏ hơn nhiều (227x227) nên không cần chụp và gửi ảnh lớn hơn.

1. Thêm đoạn mã sau bên dưới để định nghĩa một hàm thiết lập camera:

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

    Hàm `setupCamera` bắt đầu bằng cách cấu hình chân chọn chip SPI (`PIN_SPI_SS`) ở mức cao, đặt Wio Terminal làm bộ điều khiển SPI. Sau đó, hàm khởi động các bus I<sup>2</sup>C và SPI. Cuối cùng, hàm khởi tạo lớp camera để cấu hình các cài đặt cảm biến camera và đảm bảo mọi thứ được nối đúng cách.

1. Gọi hàm này ở cuối hàm `setup` :

    ```cpp
    setupCamera();
    ```

1. Biên dịch và tải mã này lên, rồi kiểm tra đầu ra trong màn hình nối tiếp. Nếu bạn thấy `Error setting up the camera!` thì hãy kiểm tra dây nối để đảm bảo tất cả cáp đều nối đúng chân trên ArduCam với đúng chân GPIO trên Wio Terminal, đồng thời tất cả dây nối jumper đều được cắm chắc chắn.

## Chụp ảnh

Giờ đây, Wio Terminal có thể được lập trình để chụp ảnh khi nhấn một nút.

### Bài tập - chụp ảnh

1. Vi điều khiển chạy mã liên tục, nên không dễ kích hoạt một việc như chụp ảnh nếu không phản hồi tín hiệu từ cảm biến. Wio Terminal có các nút bấm, vì vậy có thể thiết lập camera để được kích hoạt bằng một trong các nút đó. Thêm đoạn mã sau vào cuối hàm `setup` để cấu hình nút C (một trong ba nút ở phía trên, nút gần công tắc nguồn nhất).

    ![Nút C ở phía trên, gần công tắc nguồn nhất](../../../../../translated_images/vi/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Chế độ của `INPUT_PULLUP` về cơ bản sẽ đảo ngược tín hiệu đầu vào. Ví dụ, thông thường một nút sẽ gửi tín hiệu mức thấp khi không được nhấn và mức cao khi được nhấn. Khi được đặt thành `INPUT_PULLUP`, nút sẽ gửi tín hiệu mức cao khi không được nhấn và mức thấp khi được nhấn.

1. Thêm một hàm rỗng để phản hồi khi nhấn nút, đặt trước hàm `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Gọi hàm này trong phương thức `loop` khi nút được nhấn:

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

    Phần mã này kiểm tra xem nút có được nhấn hay không. Nếu nút được nhấn, hàm `buttonPressed` sẽ được gọi và vòng lặp tạm dừng 2 giây. Khoảng thời gian này giúp người dùng nhả nút, tránh ghi nhận một lần nhấn giữ lâu thành hai lần nhấn.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Thêm đoạn mã sau vào hàm `buttonPressed` :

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

    Đoạn mã này bắt đầu quá trình chụp ảnh bằng cách gọi `startCapture`. Phần cứng camera không hoạt động bằng cách trả về dữ liệu khi bạn yêu cầu; thay vào đó, bạn gửi lệnh bắt đầu chụp, rồi camera sẽ hoạt động ở chế độ nền để chụp ảnh, chuyển ảnh thành JPEG và lưu vào bộ đệm cục bộ ngay trên camera. Lệnh `captureReady` sau đó kiểm tra xem quá trình chụp ảnh đã hoàn tất chưa.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Biên dịch và tải mã này lên, rồi kiểm tra đầu ra trên màn hình nối tiếp. Mỗi lần bạn nhấn nút C, một ảnh sẽ được chụp và kích thước ảnh sẽ được gửi đến màn hình nối tiếp.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Các ảnh khác nhau sẽ có kích thước khác nhau. Ảnh được nén dưới dạng JPEG và kích thước tệp JPEG ở một độ phân giải nhất định phụ thuộc vào nội dung trong ảnh.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Bạn đã chụp ảnh thành công bằng Wio Terminal.

## Tùy chọn - kiểm tra ảnh từ camera bằng thẻ SD

Cách dễ nhất để xem ảnh camera đã chụp là ghi chúng vào thẻ SD trong Wio Terminal rồi xem trên máy tính. Hãy thực hiện bước này nếu bạn có sẵn thẻ microSD và máy tính có khe cắm thẻ microSD hoặc bộ chuyển đổi.

Wio Terminal chỉ hỗ trợ thẻ microSD có dung lượng tối đa 16GB. Nếu thẻ SD của bạn có dung lượng lớn hơn thì thẻ sẽ không hoạt động.

### Bài tập - kiểm tra ảnh từ camera bằng thẻ SD

1. Định dạng thẻ microSD thành FAT32 hoặc exFAT bằng ứng dụng phù hợp trên máy tính (Disk Utility trên macOS, File Explorer trên Windows hoặc các công cụ dòng lệnh trên Linux)

1. Cắm thẻ microSD vào khe cắm ngay bên dưới công tắc nguồn. Đẩy thẻ vào hết cỡ cho đến khi nghe tiếng tách và thẻ nằm yên tại chỗ; bạn có thể cần dùng móng tay hoặc dụng cụ mỏng để đẩy thẻ.

1. Thêm các câu lệnh include sau vào đầu tệp `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Thêm hàm sau trước hàm `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Hàm này cấu hình thẻ SD bằng bus SPI.

1. Gọi hàm này từ hàm `setup` :

    ```cpp
    setupSDCard();
    ```

1. Thêm đoạn mã sau phía trên hàm `buttonPressed` :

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

    Đoạn mã này định nghĩa một biến toàn cục dùng để đếm số tệp. Biến này được dùng để đặt tên tệp ảnh, giúp có thể chụp nhiều ảnh với tên tệp tăng dần - `1.jpg`, `2.jpg` và cứ tiếp tục như vậy.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Gọi hàm `saveToSDCard` từ hàm `buttonPressed` . Lệnh gọi phải được thực hiện **trước khi** bộ đệm bị xóa:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Biên dịch và tải mã này lên, rồi kiểm tra đầu ra trên màn hình nối tiếp. Mỗi lần bạn nhấn nút C, một ảnh sẽ được chụp và lưu vào thẻ SD.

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

1. Tắt nguồn thẻ microSD rồi đẩy thẻ ra bằng cách ấn nhẹ vào thẻ và thả tay; thẻ sẽ bật ra. Bạn có thể cần dùng một dụng cụ mỏng để làm việc này. Cắm thẻ microSD vào máy tính để xem ảnh.

    ![Ảnh quả chuối được chụp bằng ArduCam](../../../../../translated_images/vi/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Có thể cần chụp vài ảnh để cân bằng trắng của camera tự điều chỉnh. Bạn sẽ nhận thấy điều này qua màu sắc của ảnh đã chụp; vài ảnh đầu tiên có thể bị lệch màu. Bạn luôn có thể khắc phục bằng cách sửa mã để chụp một vài ảnh không được sử dụng trong hàm `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->