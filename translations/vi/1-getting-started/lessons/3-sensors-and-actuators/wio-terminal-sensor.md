# Thêm cảm biến - Wio Terminal

Trong phần này của bài học, bạn sẽ sử dụng cảm biến ánh sáng trên Wio Terminal.

## Phần cứng

Cảm biến dùng trong bài học này là một **cảm biến ánh sáng** sử dụng một [điốt quang](https://wikipedia.org/wiki/Photodiode) để chuyển đổi ánh sáng thành tín hiệu điện. Đây là cảm biến analog gửi một giá trị số nguyên từ 0 đến 1.023 để biểu thị mức ánh sáng tương đối, không tương ứng với đơn vị đo tiêu chuẩn nào như [lux](https://wikipedia.org/wiki/Lux).

Cảm biến ánh sáng được tích hợp trong Wio Terminal và có thể nhìn thấy qua cửa sổ nhựa trong ở mặt sau.

![Cảm biến ánh sáng ở mặt sau Wio Terminal](../../../../../translated_images/vi/wio-light-sensor.b1f529f3c95f5165.webp)

## Lập trình cảm biến ánh sáng

Giờ đây, thiết bị có thể được lập trình để sử dụng cảm biến ánh sáng tích hợp.

### Nhiệm vụ

Lập trình thiết bị.

1. Mở dự án nightlight trong VS Code mà bạn đã tạo ở phần trước của bài tập này

1. Thêm dòng sau vào cuối `setup` hàm:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Dòng này cấu hình các chân dùng để giao tiếp với phần cứng cảm biến.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Xóa nội dung của `loop` hàm.

1. Thêm đoạn mã sau vào `loop` hàm hiện đang trống.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Đoạn mã này đọc một giá trị analog từ chân `WIO_LIGHT` này. Thao tác này đọc giá trị từ 0 đến 1.023 từ cảm biến ánh sáng tích hợp. Sau đó, giá trị này được gửi đến cổng nối tiếp để bạn có thể đọc trong Serial Monitor khi đoạn mã này đang chạy. `Serial.print` ghi văn bản mà không thêm dòng mới ở cuối, vì vậy mỗi dòng sẽ bắt đầu bằng `Light value:` và kết thúc bằng giá trị ánh sáng thực tế.

1. Thêm độ trễ ngắn một giây (1.000 ms) ở cuối `loop` vì không cần kiểm tra mức ánh sáng liên tục. Độ trễ giúp giảm mức tiêu thụ điện năng của thiết bị.

    ```cpp
    delay(1000);
    ```

1. Kết nối lại Wio Terminal với máy tính rồi tải đoạn mã mới lên như bạn đã làm trước đó.

1. Kết nối Serial Monitor. Các giá trị ánh sáng sẽ được xuất ra thiết bị đầu cuối. Che và bỏ che cảm biến ánh sáng ở mặt sau Wio Terminal; các giá trị sẽ thay đổi.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Thêm cảm biến vào chương trình đèn ngủ của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->