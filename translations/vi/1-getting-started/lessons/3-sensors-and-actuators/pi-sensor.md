# Tạo đèn ngủ - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm một cảm biến ánh sáng vào Raspberry Pi.

## Phần cứng

Cảm biến dùng trong bài học này là một **cảm biến ánh sáng** sử dụng một [điốt quang](https://wikipedia.org/wiki/Photodiode) để chuyển đổi ánh sáng thành tín hiệu điện. Đây là cảm biến tương tự, gửi một giá trị số nguyên từ 0 đến 1.000 biểu thị lượng ánh sáng tương đối, không tương ứng với đơn vị đo tiêu chuẩn nào [lux](https://wikipedia.org/wiki/Lux).

Cảm biến ánh sáng là cảm biến Grove bên ngoài và cần được kết nối với Grove Base hat trên Raspberry Pi.

### Kết nối cảm biến ánh sáng

Cảm biến ánh sáng Grove dùng để phát hiện mức độ ánh sáng cần được kết nối với Raspberry Pi.

#### Nhiệm vụ - kết nối cảm biến ánh sáng

Kết nối cảm biến ánh sáng

![Cảm biến ánh sáng Grove](../../../../../translated_images/vi/grove-light-sensor.b8127b7c434e632d.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên mô-đun cảm biến ánh sáng. Cáp chỉ cắm được theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm analog có ký hiệu **A0** trên Grove Base hat gắn với Pi. Ổ cắm này là ổ thứ hai từ bên phải, trên hàng ổ cắm cạnh các chân GPIO.

![Cảm biến ánh sáng Grove được kết nối với ổ cắm A0](../../../../../translated_images/vi/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Lập trình cảm biến ánh sáng

Giờ đây, bạn có thể lập trình thiết bị bằng cảm biến ánh sáng Grove.

### Nhiệm vụ - lập trình cảm biến ánh sáng

Lập trình thiết bị.

1. Bật nguồn Pi và chờ khởi động

1. Mở dự án đèn ngủ trong VS Code mà bạn đã tạo ở phần trước của bài tập này, chạy trực tiếp trên Pi hoặc kết nối bằng phần mở rộng Remote SSH.

1. Mở `app.py` tệp và xóa toàn bộ mã trong đó

1. Thêm đoạn mã sau vào `app.py` tệp để nhập một số thư viện cần thiết:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Câu lệnh `import time` nhập `time` mô-đun sẽ được dùng ở phần sau của bài tập này.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Thêm đoạn mã sau vào sau đoạn mã trên để tạo một thực thể của lớp quản lý cảm biến ánh sáng:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Dòng lệnh `light_sensor = GroveLightSensor(0)` tạo một thực thể của lớp `GroveLightSensor` được kết nối với chân **A0** - chân Grove analog mà cảm biến ánh sáng được kết nối vào.

1. Thêm một vòng lặp vô hạn sau đoạn mã trên để đọc giá trị cảm biến ánh sáng và in ra bảng điều khiển:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Lệnh này sẽ đọc mức ánh sáng hiện tại trên thang từ 0 đến 1.023 bằng thuộc tính `light` của lớp `GroveLightSensor` . Thuộc tính này đọc giá trị analog từ chân cắm. Sau đó, giá trị này được in ra bảng điều khiển.

1. Thêm một khoảng nghỉ ngắn một giây ở cuối `loop` vì không cần kiểm tra mức ánh sáng liên tục. Khoảng nghỉ giúp giảm mức tiêu thụ điện năng của thiết bị.

    ```python
    time.sleep(1)
    ```

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python của bạn:

    ```sh
    python3 app.py
    ```

    Các giá trị ánh sáng sẽ được xuất ra bảng điều khiển. Che rồi bỏ che cảm biến ánh sáng, bạn sẽ thấy các giá trị thay đổi:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Bạn đã thêm cảm biến vào chương trình đèn ngủ thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->