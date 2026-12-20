# Phát hiện khoảng cách gần - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm một cảm biến khoảng cách vào thiết bị IoT ảo và đọc khoảng cách từ cảm biến đó.

## Phần cứng

Thiết bị IoT ảo sẽ sử dụng một cảm biến khoảng cách mô phỏng.

Trong thiết bị IoT vật lý, bạn sẽ sử dụng cảm biến có mô-đun đo khoảng cách bằng laser để phát hiện khoảng cách.

### Thêm cảm biến khoảng cách vào CounterFit

Để sử dụng cảm biến khoảng cách ảo, bạn cần thêm cảm biến vào ứng dụng CounterFit

#### Tác vụ - thêm cảm biến khoảng cách vào CounterFit

Thêm cảm biến khoảng cách vào ứng dụng CounterFit.

1. Mở `fruit-quality-detector` mã trong VS Code và đảm bảo môi trường ảo đã được kích hoạt.

1. Cài đặt thêm một gói Pip để cài shim CounterFit có thể giao tiếp với cảm biến khoảng cách bằng cách mô phỏng gói [gói Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), một gói Python tương tác với [cảm biến đo khoảng cách theo thời gian bay VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Đảm bảo bạn cài đặt gói này từ terminal khi môi trường ảo đã được kích hoạt.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Đảm bảo ứng dụng web CounterFit đang chạy

1. Tạo cảm biến khoảng cách:

    1. Trong hộp *Tạo cảm biến* trong ngăn *Cảm biến* mở danh sách thả xuống của hộp *Loại cảm biến* và chọn *Khoảng cách*.

    1. Giữ nguyên *Đơn vị* là `Millimeter`

    1. Cảm biến này là cảm biến I<sup>2</sup>C, vì vậy hãy đặt địa chỉ thành `0x29`. Nếu bạn sử dụng cảm biến VL53L0X vật lý, địa chỉ này sẽ được cố định sẵn.

    1. Chọn nút **Thêm** để tạo cảm biến khoảng cách

    ![Cài đặt cảm biến khoảng cách](../../../../../translated_images/vi/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Cảm biến khoảng cách sẽ được tạo và xuất hiện trong danh sách cảm biến.

    ![Cảm biến khoảng cách đã tạo](../../../../../translated_images/vi/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Lập trình cảm biến khoảng cách

Giờ đây, thiết bị IoT ảo có thể được lập trình để sử dụng cảm biến khoảng cách mô phỏng.

### Tác vụ - lập trình cảm biến thời gian bay

1. Tạo một tệp mới trong `fruit-quality-detector` dự án có tên `distance-sensor.py`.

    > 💁 Một cách dễ dàng để mô phỏng nhiều thiết bị IoT là tạo mỗi thiết bị trong một tệp Python riêng, sau đó chạy chúng cùng lúc.

1. Bắt đầu kết nối với CounterFit bằng đoạn mã sau:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Thêm đoạn mã sau bên dưới:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Đoạn này nhập shim thư viện cảm biến cho cảm biến thời gian bay VL53L0X.

1. Bên dưới đoạn này, thêm mã sau để truy cập cảm biến:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Đoạn mã này khai báo cảm biến khoảng cách, sau đó khởi động cảm biến.

1. Cuối cùng, thêm một vòng lặp vô hạn để đọc khoảng cách:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Đoạn mã này chờ đến khi có giá trị sẵn sàng được đọc từ cảm biến, sau đó in giá trị đó ra bảng điều khiển.

1. Chạy mã này.

    > 💁 Đừng quên tệp này có tên là `distance-sensor.py`! Hãy chạy tệp này bằng Python, không phải `app.py`.

1. Bạn sẽ thấy các phép đo khoảng cách xuất hiện trong bảng điều khiển. Thay đổi giá trị trong CounterFit để xem giá trị này thay đổi, hoặc sử dụng các giá trị ngẫu nhiên.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Chương trình cảm biến khoảng cách gần của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->