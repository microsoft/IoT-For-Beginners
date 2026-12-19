# Phát hiện khoảng cách - Wio Terminal

Trong phần này của bài học, bạn sẽ thêm một cảm biến tiệm cận vào Wio Terminal và đọc khoảng cách từ cảm biến.

## Phần cứng

Wio Terminal cần một cảm biến tiệm cận.

Cảm biến bạn sẽ sử dụng là một [cảm biến đo khoảng cách Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Cảm biến này sử dụng mô-đun đo khoảng cách bằng laser. Cảm biến có phạm vi từ 10 mm đến 2000 mm (1 cm - 2 m), và báo các giá trị trong phạm vi đó khá chính xác; với khoảng cách trên 1000 mm, giá trị được báo là 8109 mm.

Bộ đo khoảng cách bằng laser nằm ở mặt sau của cảm biến, phía đối diện với ổ cắm Grove.

Đây là cảm biến I<sup>2</sup>C.

### Kết nối cảm biến time of flight

Có thể kết nối cảm biến Grove time of flight với Wio Terminal.

#### Tác vụ - kết nối cảm biến time of flight

Kết nối cảm biến time of flight.

![Một cảm biến Grove time of flight](../../../../../translated_images/vi/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến time of flight. Đầu cáp chỉ có thể cắm theo một chiều.

1. Khi Wio Terminal đã được ngắt kết nối khỏi máy tính hoặc nguồn điện khác, hãy nối đầu còn lại của cáp Grove với ổ cắm Grove bên trái trên Wio Terminal khi bạn nhìn vào màn hình. Đây là ổ cắm gần nút nguồn nhất. Đây là ổ cắm kết hợp kỹ thuật số và I<sup>2</sup>C.

![Cảm biến Grove time of flight được kết nối với ổ cắm bên trái](../../../../../translated_images/vi/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Bây giờ bạn có thể kết nối Wio Terminal với máy tính.

## Lập trình cảm biến time of flight

Bây giờ có thể lập trình Wio Terminal để sử dụng cảm biến time of flight đã kết nối.

### Tác vụ - lập trình cảm biến time of flight

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên dự án là `distance-sensor`. Thêm mã vào `setup` hàm để cấu hình cổng nối tiếp.

1. Thêm phần phụ thuộc thư viện Seeed Grove đo khoảng cách time of flight vào tệp `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Trong `main.cpp`, hãy thêm nội dung sau bên dưới các chỉ thị include hiện có để khai báo một đối tượng của lớp `Seeed_vl53l0x` nhằm tương tác với cảm biến time of flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Thêm nội dung sau vào cuối `setup` hàm để khởi tạo cảm biến:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Trong `loop` hàm, đọc một giá trị từ cảm biến:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Mã này khởi tạo một cấu trúc dữ liệu để đọc dữ liệu vào, sau đó truyền cấu trúc đó vào phương thức `PerformSingleRangingMeasurement` để phương thức điền phép đo khoảng cách vào đó.

1. Bên dưới đoạn này, ghi phép đo khoảng cách ra, rồi chờ 1 giây:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Biên dịch, tải lên và chạy mã này. Bạn sẽ thấy các phép đo khoảng cách bằng màn hình giám sát nối tiếp. Đặt các vật thể gần cảm biến để xem phép đo khoảng cách:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Bộ đo khoảng cách nằm ở mặt sau của cảm biến, vì vậy hãy đảm bảo bạn sử dụng đúng mặt khi đo khoảng cách.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/vi/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Chương trình cảm biến tiệm cận của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->