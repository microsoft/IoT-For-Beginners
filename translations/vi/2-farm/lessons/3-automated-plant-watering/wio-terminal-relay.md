# Điều khiển rơ-le - Wio Terminal

Trong phần này của bài học, bạn sẽ bổ sung một rơ-le vào Wio Terminal cùng với cảm biến độ ẩm đất, rồi điều khiển rơ-le dựa trên mức độ ẩm của đất.

## Phần cứng

Wio Terminal cần có một rơ-le.

Rơ-le bạn sẽ sử dụng là [rơ-le Grove](https://www.seeedstudio.com/Grove-Relay.html), một rơ-le thường mở (nghĩa là mạch đầu ra sẽ mở, hay bị ngắt kết nối khi không có tín hiệu gửi đến rơ-le) có thể xử lý các mạch đầu ra lên đến 250 V và 10 A.

Đây là bộ chấp hành kỹ thuật số, vì vậy nó kết nối với các chân kỹ thuật số trên Wio Terminal. Cổng kết hợp analog/và kỹ thuật số hiện đã được dùng cho cảm biến độ ẩm đất, vì vậy hãy cắm rơ-le vào cổng còn lại, là cổng kết hợp I<sub>2</sub>C và kỹ thuật số.

### Kết nối rơ-le

Có thể kết nối rơ-le Grove với cổng kỹ thuật số của Wio Terminal.

#### Bài tập

Kết nối rơ-le.

![Một rơ-le Grove](../../../../../translated_images/vi/grove-relay.d426958ca210fbd0.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên rơ-le. Cáp chỉ có thể cắm theo một chiều.

1. Khi Wio Terminal đã được ngắt kết nối khỏi máy tính hoặc nguồn điện khác, hãy cắm đầu còn lại của cáp Grove vào ổ cắm Grove bên trái trên Wio Terminal khi nhìn vào màn hình. Để cảm biến độ ẩm đất kết nối với ổ cắm bên phải.

![Rơ-le Grove được kết nối với ổ cắm bên trái, còn cảm biến độ ẩm đất được kết nối với ổ cắm bên phải](../../../../../translated_images/vi/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Cắm cảm biến độ ẩm đất vào đất nếu bạn chưa cắm từ bài học trước.

## Lập trình rơ-le

Giờ đây có thể lập trình Wio Terminal để sử dụng rơ-le đã kết nối.

### Bài tập

Lập trình thiết bị.

1. Mở `soil-moisture-sensor` dự án từ bài học trước trong VS Code nếu dự án chưa được mở. Bạn sẽ bổ sung vào dự án này.

2. Không có thư viện dành cho bộ chấp hành này — đây là bộ chấp hành kỹ thuật số được điều khiển bằng tín hiệu mức cao hoặc mức thấp. Để bật, hãy gửi tín hiệu mức cao đến chân (3,3 V), để tắt, hãy gửi tín hiệu mức thấp (0 V). Bạn có thể thực hiện việc này bằng hàm Arduino tích hợp sẵn [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Trước tiên, hãy thêm đoạn sau vào cuối hàm `setup` để thiết lập cổng kết hợp I<sub>2</sub>C/và kỹ thuật số làm chân đầu ra, dùng để gửi điện áp đến rơ-le:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` là số cổng của cổng kết hợp I<sub>2</sub>C/và kỹ thuật số.

1. Để kiểm tra rơ-le có hoạt động hay không, hãy thêm đoạn sau vào hàm `loop` , bên dưới câu lệnh cuối cùng `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Mã sẽ ghi tín hiệu mức cao vào chân kết nối với rơ-le để bật rơ-le, chờ 500 ms (nửa giây), rồi ghi tín hiệu mức thấp để tắt rơ-le.

1. Biên dịch và tải mã lên Wio Terminal.

1. Sau khi tải lên, rơ-le sẽ bật rồi tắt sau mỗi 10 giây, với độ trễ nửa giây giữa lúc bật và tắt. Bạn sẽ nghe thấy tiếng rơ-le bật rồi tắt. Đèn LED trên bo mạch Grove sẽ sáng khi rơ-le bật, rồi tắt khi rơ-le tắt.

    ![Rơ-le bật và tắt](../../../../../images/relay-turn-on-off.gif)

## Điều khiển rơ-le bằng độ ẩm đất

Giờ đây rơ-le đã hoạt động, bạn có thể điều khiển rơ-le dựa trên các số đo độ ẩm đất.

### Bài tập

Điều khiển rơ-le.

1. Xóa 3 dòng mã bạn đã thêm để kiểm tra rơ-le. Thay chúng bằng đoạn mã sau:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Mã này kiểm tra mức độ ẩm đất từ cảm biến độ ẩm đất. Nếu mức này lớn hơn 450, mã sẽ bật rơ-le và tắt rơ-le khi mức này giảm xuống dưới 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Biên dịch và tải mã lên Wio Terminal.

1. Theo dõi thiết bị qua màn hình nối tiếp. Bạn sẽ thấy rơ-le bật hoặc tắt tùy theo mức độ ẩm đất. Hãy thử trong đất khô, sau đó thêm nước.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Chương trình điều khiển rơ-le bằng cảm biến độ ẩm đất của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->