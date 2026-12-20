# Đo nhiệt độ - Wio Terminal

Trong phần này của bài học, bạn sẽ thêm một cảm biến nhiệt độ vào Wio Terminal và đọc các giá trị nhiệt độ từ cảm biến.

## Phần cứng

Wio Terminal cần có một cảm biến nhiệt độ.

Cảm biến bạn sẽ sử dụng là [cảm biến độ ẩm và nhiệt độ DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), kết hợp 2 cảm biến trong cùng một linh kiện. Loại này khá phổ biến; hiện có nhiều cảm biến bán trên thị trường kết hợp nhiệt độ, độ ẩm và đôi khi cả áp suất khí quyển. Thành phần cảm biến nhiệt độ là một điện trở nhiệt có hệ số nhiệt âm (NTC) , một điện trở nhiệt có điện trở giảm khi nhiệt độ tăng.

Đây là cảm biến kỹ thuật số, vì vậy nó có ADC tích hợp để tạo tín hiệu kỹ thuật số chứa dữ liệu nhiệt độ và độ ẩm mà vi điều khiển có thể đọc.

### Kết nối cảm biến nhiệt độ

Có thể kết nối cảm biến nhiệt độ Grove với cổng kỹ thuật số của Wio Terminal.

#### Bài tập - kết nối cảm biến nhiệt độ

Kết nối cảm biến nhiệt độ.

![Một cảm biến nhiệt độ Grove](../../../../../translated_images/vi/grove-dht11.07f8eafceee17004.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến độ ẩm và nhiệt độ. Cáp chỉ có thể cắm theo một chiều.

1. Khi Wio Terminal đã được ngắt kết nối khỏi máy tính hoặc nguồn điện khác, hãy kết nối đầu còn lại của cáp Grove với ổ cắm Grove bên phải trên Wio Terminal khi bạn nhìn vào màn hình. Đây là ổ cắm xa nút nguồn nhất.

![Cảm biến nhiệt độ Grove được kết nối với ổ cắm bên phải](../../../../../translated_images/vi/wio-temperature-sensor.2934928f38c7f79a.webp)

## Lập trình cảm biến nhiệt độ

Giờ đây có thể lập trình Wio Terminal để sử dụng cảm biến nhiệt độ đã kết nối.

### Bài tập: lập trình cảm biến nhiệt độ

Lập trình thiết bị.

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên dự án là `temperature-sensor`. Thêm mã vào `setup` hàm để cấu hình cổng nối tiếp.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo dự án PlatformIO trong dự án 1, bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Thêm phần phụ thuộc thư viện Seeed Grove Humidity and Temperature sensor vào tệp `platformio.ini` của dự án:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Bạn có thể tham khảo [hướng dẫn thêm thư viện vào dự án PlatformIO trong dự án 1, bài học 4 nếu cần](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Thêm các chỉ thị sau `#include` vào đầu tệp, bên dưới phần hiện có `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Phần này nhập các tệp cần thiết để tương tác với cảm biến. Tệp tiêu đề `DHT.h` chứa mã cho chính cảm biến, còn việc thêm tệp tiêu đề `SPI.h` đảm bảo mã cần thiết để giao tiếp với cảm biến được liên kết khi ứng dụng được biên dịch.

1. Trước hàm`setup` hãy khai báo cảm biến DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Phần này khai báo một đối tượng thuộc lớp `DHT` quản lý cảm biến **D**igital **H**umidity and **T**emperature. Cảm biến được kết nối với cổng `D0`, ổ cắm Grove bên phải của Wio Terminal. Tham số thứ hai cho biết cảm biến đang sử dụng là *DHT11* - thư viện bạn đang sử dụng hỗ trợ các biến thể khác của cảm biến này.

1. Trong hàm `setup` hãy thêm mã để thiết lập kết nối nối tiếp:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Ở cuối hàm `setup` sau lệnh cuối cùng `delay`, hãy thêm lời gọi để khởi động cảm biến DHT:

    ```cpp
    dht.begin();
    ```

1. Trong hàm `loop` hãy thêm mã để gọi cảm biến và in nhiệt độ ra cổng nối tiếp:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Mã này khai báo một mảng rỗng gồm 2 số thực và truyền mảng đó vào lời gọi `readTempAndHumidity` trên đối tượng `DHT` . Lời gọi này điền 2 giá trị vào mảng - độ ẩm được đặt ở phần tử thứ 0 trong mảng (hãy nhớ rằng mảng trong C++ bắt đầu từ chỉ số 0, vì vậy phần tử thứ 0 là phần tử 'đầu tiên' trong mảng), còn nhiệt độ được đặt ở phần tử thứ 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Biên dịch và tải mã lên Wio Terminal.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo dự án PlatformIO trong dự án 1, bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Sau khi tải lên, bạn có thể theo dõi nhiệt độ bằng trình theo dõi cổng nối tiếp:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Chương trình cảm biến nhiệt độ của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->