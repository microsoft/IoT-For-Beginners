# Phát hiện vật ở gần - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm cảm biến tiệm cận vào Raspberry Pi và đọc khoảng cách từ cảm biến.

## Phần cứng

Raspberry Pi cần một cảm biến tiệm cận.

Cảm biến bạn sẽ sử dụng là [cảm biến khoảng cách Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Cảm biến này dùng mô-đun đo khoảng cách bằng laser để phát hiện khoảng cách. Cảm biến có phạm vi đo từ 10 mm đến 2000 mm (1 cm - 2 m), và báo các giá trị trong phạm vi đó khá chính xác; với khoảng cách trên 1000 mm, giá trị được báo là 8109 mm.

Máy đo khoảng cách bằng laser nằm ở mặt sau của cảm biến, phía đối diện với ổ cắm Grove.

Đây là cảm biến I<sup>2</sup>C.

### Kết nối cảm biến time of flight

Có thể kết nối cảm biến Grove time of flight với Raspberry Pi.

#### Nhiệm vụ - kết nối cảm biến time of flight

Kết nối cảm biến time of flight.

![Một cảm biến Grove time of flight](../../../../../translated_images/vi/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến time of flight. Cáp chỉ cắm vừa theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với một trong các ổ cắm I<sup>2</sup>C có nhãn **I<sup>2</sup>C** trên mũ Grove Base gắn với Pi. Các ổ cắm này nằm ở hàng dưới cùng, phía đối diện với các chân GPI và cạnh khe cắm cáp máy ảnh.

![Cảm biến Grove time of flight được kết nối với ổ cắm I²C](../../../../../translated_images/vi/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Lập trình cảm biến time of flight

Giờ đây, Raspberry Pi có thể được lập trình để sử dụng cảm biến time of flight đã kết nối.

### Nhiệm vụ - lập trình cảm biến time of flight

Lập trình thiết bị.

1. Bật nguồn Pi và chờ khởi động.

1. Mở `fruit-quality-detector` mã trong VS Code, trực tiếp trên Pi hoặc kết nối thông qua tiện ích Remote SSH.

1. Cài gói Pip rpi-vl53l0x, một gói Python tương tác với cảm biến khoảng cách time-of-flight VL53L0X. Cài đặt gói bằng lệnh pip này

    ```sh
    pip install rpi-vl53l0x
    ```

1. Tạo một tệp mới trong dự án này có tên là `distance-sensor.py`.

    > 💁 Một cách dễ dàng để mô phỏng nhiều thiết bị IoT là đặt mỗi thiết bị trong một tệp Python riêng, sau đó chạy chúng cùng lúc.

1. Thêm đoạn mã sau vào tệp này:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Đoạn này nhập thư viện bus Grove I<sup>2</sup>C và một thư viện cảm biến dành cho phần cứng cảm biến cốt lõi được tích hợp trong cảm biến Grove time of flight.

1. Bên dưới đoạn này, thêm mã sau để truy cập cảm biến:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Mã này khai báo một cảm biến khoảng cách sử dụng bus Grove I<sup>2</sup>C, sau đó khởi động cảm biến.

1. Cuối cùng, thêm một vòng lặp vô hạn để đọc khoảng cách:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Đoạn mã này chờ cho đến khi cảm biến có giá trị sẵn sàng để đọc, rồi in giá trị đó ra bảng điều khiển.

1. Chạy đoạn mã này.

    > 💁 Đừng quên tệp này có tên là `distance-sensor.py`! Hãy chạy tệp này bằng Python, không phải `app.py`.

1. Bạn sẽ thấy các phép đo khoảng cách xuất hiện trong bảng điều khiển. Đặt các vật thể gần cảm biến để xem phép đo khoảng cách:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Máy đo khoảng cách nằm ở mặt sau của cảm biến, vì vậy hãy đảm bảo bạn sử dụng đúng mặt khi đo khoảng cách.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/vi/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Chương trình cảm biến tiệm cận của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->