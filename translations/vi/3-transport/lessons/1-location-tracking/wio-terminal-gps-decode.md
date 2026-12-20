# Giải mã dữ liệu GPS - Wio Terminal

Trong phần này của bài học, bạn sẽ giải mã các thông báo NMEA mà Wio Terminal đọc được từ cảm biến GPS, rồi trích xuất vĩ độ và kinh độ.

## Giải mã dữ liệu GPS

Sau khi dữ liệu NMEA thô được đọc từ cổng nối tiếp, bạn có thể giải mã dữ liệu bằng thư viện NMEA mã nguồn mở.

### Nhiệm vụ - giải mã dữ liệu GPS

Lập trình thiết bị để giải mã dữ liệu GPS.

1. Mở `gps-sensor` dự án ứng dụng nếu chưa mở

1. Thêm phần phụ thuộc của thư viện [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) vào tệp `platformio.ini` của dự án. Thư viện này có mã để giải mã dữ liệu NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Trong `main.cpp`, hãy thêm chỉ thị include cho thư viện TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Bên dưới phần khai báo của `Serial3`, hãy khai báo một đối tượng TinyGPSPlus để xử lý các câu NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Thay đổi nội dung của `printGPSData` hàm thành nội dung sau:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Mã này đọc ký tự tiếp theo từ cổng nối tiếp UART vào `gps` bộ giải mã NMEA. Sau mỗi ký tự, mã sẽ kiểm tra xem bộ giải mã đã đọc được một câu hợp lệ hay chưa, sau đó kiểm tra xem nó đã đọc được vị trí hợp lệ hay chưa. Nếu vị trí hợp lệ, mã sẽ gửi vị trí đó đến màn hình nối tiếp, cùng với số lượng vệ tinh được dùng để xác định vị trí này.

1. Biên dịch và tải mã lên Wio Terminal.

1. Sau khi tải lên, bạn có thể theo dõi dữ liệu vị trí GPS bằng màn hình nối tiếp.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Chương trình cảm biến GPS có chức năng giải mã dữ liệu của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->