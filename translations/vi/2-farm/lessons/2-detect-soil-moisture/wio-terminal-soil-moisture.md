# Đo độ ẩm đất - Wio Terminal

Trong phần này của bài học, bạn sẽ thêm một cảm biến độ ẩm đất điện dung vào Wio Terminal và đọc các giá trị từ cảm biến.

## Phần cứng

Wio Terminal cần một cảm biến độ ẩm đất điện dung.

Cảm biến bạn sẽ sử dụng là [Cảm biến độ ẩm đất điện dung](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), đo độ ẩm đất bằng cách phát hiện điện dung của đất, một đặc tính thay đổi theo độ ẩm đất. Khi độ ẩm đất tăng, điện áp giảm.

Đây là cảm biến analog, nên kết nối với các chân analog trên Wio Terminal và sử dụng ADC tích hợp để tạo ra giá trị từ 0–1.023.

### Kết nối cảm biến độ ẩm đất

Cảm biến độ ẩm đất Grove có thể kết nối với cổng analog có thể cấu hình của Wio Terminal/cổng digital.

#### Nhiệm vụ - kết nối cảm biến độ ẩm đất

Kết nối cảm biến độ ẩm đất.

![Cảm biến độ ẩm đất Grove](../../../../../translated_images/vi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến độ ẩm đất. Cáp chỉ có thể cắm theo một chiều.

1. Khi Wio Terminal đã ngắt kết nối khỏi máy tính hoặc nguồn điện khác, hãy cắm đầu còn lại của cáp Grove vào ổ cắm Grove bên phải trên Wio Terminal khi bạn nhìn vào màn hình. Đây là ổ cắm xa nút nguồn nhất.

![Cảm biến độ ẩm đất Grove được kết nối với ổ cắm bên phải](../../../../../translated_images/vi/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Cắm cảm biến độ ẩm đất vào đất. Cảm biến có một “vạch vị trí tối đa” — một vạch trắng chạy ngang cảm biến. Cắm cảm biến đến vạch này nhưng không vượt quá vạch.

![Cảm biến độ ẩm đất Grove cắm trong đất](../../../../../translated_images/vi/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Bây giờ bạn có thể kết nối Wio Terminal với máy tính.

## Lập trình cảm biến độ ẩm đất

Bây giờ có thể lập trình Wio Terminal để sử dụng cảm biến độ ẩm đất đã kết nối.

### Nhiệm vụ - lập trình cảm biến độ ẩm đất

Lập trình thiết bị.

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên dự án là `soil-moisture-sensor`. Thêm mã vào hàm `setup` để cấu hình cổng nối tiếp.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo dự án PlatformIO trong dự án 1, bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Không có thư viện dành cho cảm biến này; thay vào đó, bạn có thể đọc chân analog bằng hàm Arduino tích hợp [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Bắt đầu bằng cách cấu hình chân analog làm đầu vào để có thể đọc giá trị từ chân này, bằng cách thêm đoạn sau vào `setup` hàm.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Thao tác này đặt chân `A0` làm chân đầu vào, chân analog/digital kết hợp, để có thể đọc điện áp từ chân này.

1. Thêm đoạn sau vào hàm `loop` để đọc điện áp từ chân này:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Bên dưới đoạn mã này, thêm đoạn mã sau để in giá trị ra cổng nối tiếp:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Cuối cùng, thêm độ trễ 10 giây ở cuối:

    ```cpp
    delay(10000);
    ```

1. Biên dịch và tải mã lên Wio Terminal.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo dự án PlatformIO trong dự án 1, bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Sau khi tải lên, bạn có thể theo dõi độ ẩm đất bằng trình giám sát nối tiếp. Thêm một ít nước vào đất hoặc rút cảm biến ra khỏi đất, rồi quan sát giá trị thay đổi.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Trong đầu ra ví dụ ở trên, bạn có thể thấy điện áp giảm khi nước được thêm vào.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Chương trình cảm biến độ ẩm đất của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->