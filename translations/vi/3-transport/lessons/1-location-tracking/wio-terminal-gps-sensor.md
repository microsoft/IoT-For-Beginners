# Đọc dữ liệu GPS - Wio Terminal

Trong phần bài học này, bạn sẽ thêm cảm biến GPS vào Wio Terminal và đọc các giá trị từ cảm biến.

## Phần cứng

Wio Terminal cần một cảm biến GPS.

Cảm biến bạn sẽ sử dụng là một [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Cảm biến này có thể kết nối với nhiều hệ thống GPS để định vị nhanh và chính xác. Cảm biến gồm 2 phần - phần điện tử chính của cảm biến và một ăng-ten ngoài được nối bằng dây mảnh để thu sóng vô tuyến từ vệ tinh.

Đây là cảm biến UART, nên gửi dữ liệu GPS qua UART.

### Kết nối cảm biến GPS

Có thể kết nối cảm biến GPS Grove với Wio Terminal.

#### Nhiệm vụ - kết nối cảm biến GPS

Kết nối cảm biến GPS.

![Một cảm biến GPS Grove](../../../../../translated_images/vi/grove-gps-sensor.247943bf69b03f0d.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến GPS. Cáp chỉ có thể cắm theo một chiều.

1. Khi Wio Terminal đã ngắt kết nối khỏi máy tính hoặc nguồn điện khác, hãy cắm đầu còn lại của cáp Grove vào ổ cắm Grove bên trái trên Wio Terminal, khi bạn nhìn vào màn hình. Đây là ổ cắm gần nút nguồn nhất.

    ![Cảm biến GPS Grove được kết nối với ổ cắm bên trái](../../../../../translated_images/vi/wio-gps-sensor.19fd52b81ce58095.webp)

1. Đặt cảm biến GPS sao cho ăng-ten đi kèm hướng ra bầu trời - tốt nhất là cạnh cửa sổ đang mở hoặc ở ngoài trời. Tín hiệu sẽ rõ hơn nếu không có vật cản trước ăng-ten.

1. Bây giờ bạn có thể kết nối Wio Terminal với máy tính.

1. Cảm biến GPS có 2 đèn LED - đèn LED màu xanh lam nhấp nháy khi dữ liệu được truyền đi và đèn LED màu xanh lá nhấp nháy mỗi giây khi nhận dữ liệu từ vệ tinh. Đảm bảo đèn LED màu xanh lam nhấp nháy khi bạn bật nguồn Wio Terminal. Sau vài phút, đèn LED màu xanh lá sẽ nhấp nháy - nếu không, bạn có thể cần điều chỉnh lại vị trí ăng-ten.

## Lập trình cảm biến GPS

Bây giờ có thể lập trình Wio Terminal để sử dụng cảm biến GPS đã kết nối.

### Nhiệm vụ - lập trình cảm biến GPS

Lập trình thiết bị.

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên cho dự án này `gps-sensor`. Thêm mã vào `setup` để cấu hình cổng nối tiếp.

1. Thêm chỉ thị include sau đây vào đầu `main.cpp` tệp. Thao tác này thêm một tệp tiêu đề có các hàm cấu hình cổng Grove bên trái cho UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Bên dưới dòng này, thêm dòng mã sau để khai báo kết nối cổng nối tiếp với cổng UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Bạn cần thêm một số mã để chuyển hướng một số bộ xử lý tín hiệu nội bộ đến cổng nối tiếp này. Thêm đoạn mã sau bên dưới phần `Serial3` khai báo:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Trong `setup` bên dưới, tại vị trí cổng `Serial` được cấu hình, hãy cấu hình cổng nối tiếp UART bằng đoạn mã sau:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Bên dưới đoạn mã này trong `setup` hàm, thêm đoạn mã sau để kết nối chân Grove với cổng nối tiếp:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Thêm hàm sau đây trước `loop` hàm để gửi dữ liệu GPS đến màn hình nối tiếp:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Trong `loop` hàm, thêm đoạn mã sau để đọc từ cổng nối tiếp UART và in kết quả ra màn hình nối tiếp:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Mã này đọc từ cổng nối tiếp UART. Hàm `readStringUntil` đọc cho đến khi gặp ký tự kết thúc, trong trường hợp này là ký tự xuống dòng. Thao tác này sẽ đọc toàn bộ câu NMEA (Các câu NMEA kết thúc bằng ký tự xuống dòng). Trong lúc vẫn có thể đọc dữ liệu từ cổng nối tiếp UART, dữ liệu sẽ được đọc và gửi đến màn hình nối tiếp thông qua hàm `printGPSData` . Khi không còn dữ liệu nào có thể đọc được nữa, hàm `loop` chờ 1 giây (1.000 ms).

1. Biên dịch và tải mã lên Wio Terminal.

1. Sau khi tải lên, bạn có thể theo dõi dữ liệu GPS bằng màn hình nối tiếp.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Chương trình cảm biến GPS của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->