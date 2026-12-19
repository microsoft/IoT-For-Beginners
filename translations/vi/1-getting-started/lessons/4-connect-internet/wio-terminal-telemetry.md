# Điều khiển đèn ngủ qua Internet - Wio Terminal

Trong phần này của bài học, bạn sẽ gửi dữ liệu đo từ xa về mức ánh sáng từ Wio Terminal đến MQTT broker.

## Cài đặt các thư viện JSON cho Arduino

Một cách phổ biến để gửi thông điệp qua MQTT là sử dụng JSON. Có một thư viện Arduino dành cho JSON giúp việc đọc và ghi tài liệu JSON dễ dàng hơn.

### Nhiệm vụ

Cài đặt thư viện Arduino JSON.

1. Mở dự án đèn ngủ trong VS Code.

1. Thêm dòng sau vào mục `lib_deps` của danh sách trong tệp `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Thao tác này nhập [ArduinoJson](https://arduinojson.org), một thư viện JSON cho Arduino.

## Xuất bản dữ liệu đo từ xa

Bước tiếp theo là tạo một tài liệu JSON chứa dữ liệu đo từ xa và gửi đến MQTT broker.

### Nhiệm vụ - xuất bản dữ liệu đo từ xa

Xuất bản dữ liệu đo từ xa lên MQTT broker.

1. Thêm đoạn mã sau vào cuối tệp `config.h` để xác định tên chủ đề dữ liệu đo từ xa cho MQTT broker:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Giá trị `CLIENT_TELEMETRY_TOPIC` là chủ đề mà thiết bị sẽ xuất bản mức ánh sáng lên.

1. Mở tệp `main.cpp` này

1. Thêm chỉ thị `#include` sau vào đầu tệp:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Thêm đoạn mã sau vào bên trong `loop` , ở phần thân hàm, ngay trước `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Đoạn mã này đọc mức ánh sáng và tạo một tài liệu JSON chứa mức này bằng ArduinoJson. Sau đó, tài liệu được tuần tự hóa thành chuỗi và MQTT client xuất bản chuỗi đó lên chủ đề dữ liệu đo từ xa.

1. Tải mã lên Wio Terminal và sử dụng Serial Monitor để xem các mức ánh sáng được gửi đến MQTT broker.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Bạn có thể tìm mã này tại [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) trong thư mục.

😀 Bạn đã gửi thành công dữ liệu đo từ xa từ thiết bị của mình.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->