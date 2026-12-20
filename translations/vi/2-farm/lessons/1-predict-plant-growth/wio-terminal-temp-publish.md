# Xuất bản nhiệt độ - Wio Terminal

Trong phần này của bài học, bạn sẽ xuất bản các giá trị nhiệt độ mà Wio Terminal phát hiện qua MQTT để có thể sử dụng chúng sau này nhằm tính GDD.

## Xuất bản nhiệt độ

Sau khi đọc được nhiệt độ, có thể xuất bản dữ liệu qua MQTT đến một đoạn mã 'máy chủ' để đọc các giá trị và lưu trữ chúng, sẵn sàng sử dụng cho phép tính GDD. Các bộ vi điều khiển không đọc thời gian từ Internet và theo dõi thời gian bằng đồng hồ thời gian thực ngay từ đầu; thiết bị cần được lập trình để thực hiện việc này, với điều kiện có phần cứng cần thiết.

Để đơn giản hóa bài học này, thời gian sẽ không được gửi cùng dữ liệu cảm biến; thay vào đó, mã máy chủ có thể thêm thời gian sau khi nhận được các thông báo.

### Nhiệm vụ

Lập trình thiết bị để xuất bản dữ liệu nhiệt độ.

1. Mở `temperature-sensor` dự án Wio Terminal

1. Lặp lại các bước bạn đã thực hiện trong bài học 4 để kết nối với MQTT và gửi dữ liệu đo từ xa. Bạn sẽ sử dụng cùng một máy chủ trung gian Mosquitto công khai.

    Các bước thực hiện như sau:

    - Thêm thư viện Seeed WiFi và MQTT vào `.ini` tệp
    - Thêm tệp cấu hình và mã để kết nối với WiFi
    - Thêm mã để kết nối với máy chủ trung gian MQTT
    - Thêm mã để xuất bản dữ liệu đo từ xa

    > ⚠️ Nếu cần, hãy tham khảo [hướng dẫn kết nối với MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) và [hướng dẫn gửi dữ liệu đo từ xa](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) trong bài học 4.

1. Đảm bảo rằng `CLIENT_NAME` trong `config.h` tệp tiêu đề phản ánh dự án này:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Đối với dữ liệu đo từ xa, thay vì gửi giá trị ánh sáng, hãy gửi giá trị nhiệt độ đọc được từ cảm biến DHT trong một thuộc tính của tài liệu JSON có tên là `temperature` bằng cách thay đổi hàm `loop` trong `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Không cần đọc giá trị nhiệt độ quá thường xuyên — nhiệt độ sẽ không thay đổi nhiều trong một khoảng thời gian ngắn, vì vậy hãy đặt `delay` trong `loop` hàm thành 10 phút:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Hàm `delay` nhận thời gian tính bằng mili giây, vì vậy để dễ đọc hơn, giá trị được truyền dưới dạng kết quả của một phép tính. Có 1.000 ms trong một giây, 60 giây trong một phút, nên 10 x (60 giây trong một phút) x (1.000 ms trong một giây) sẽ tạo ra khoảng trễ 10 phút.

1. Tải nội dung này lên Wio Terminal của bạn và dùng màn hình giám sát nối tiếp để xem nhiệt độ được gửi đến máy chủ trung gian MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Bạn đã xuất bản thành công nhiệt độ dưới dạng dữ liệu đo từ xa từ thiết bị của mình.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->