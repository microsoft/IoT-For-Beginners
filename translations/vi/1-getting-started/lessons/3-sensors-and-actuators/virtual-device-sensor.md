# Tạo đèn ngủ - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm một cảm biến ánh sáng vào thiết bị IoT ảo của mình.

## Phần cứng ảo

Đèn ngủ cần một cảm biến, được tạo trong ứng dụng CounterFit.

Cảm biến này là **cảm biến ánh sáng**. Trong một thiết bị IoT vật lý, đó sẽ là một [điốt quang](https://wikipedia.org/wiki/Photodiode) chuyển đổi ánh sáng thành tín hiệu điện. Cảm biến ánh sáng là cảm biến analog gửi một giá trị số nguyên cho biết lượng ánh sáng tương đối; giá trị này không tương ứng với đơn vị đo tiêu chuẩn nào, chẳng hạn như [lux](https://wikipedia.org/wiki/Lux).

### Thêm cảm biến vào CounterFit

Để sử dụng cảm biến ánh sáng ảo, bạn cần thêm nó vào ứng dụng CounterFit

#### Tác vụ - thêm cảm biến vào CounterFit

Thêm cảm biến ánh sáng vào ứng dụng CounterFit.

1. Đảm bảo ứng dụng web CounterFit vẫn đang chạy từ phần trước của bài tập này. Nếu không, hãy khởi động ứng dụng.

1. Tạo cảm biến ánh sáng:

    1. Trong hộp *Tạo cảm biến* trong ngăn *Cảm biến* mở danh sách thả xuống ở hộp *Loại cảm biến* và chọn *Ánh sáng*.

    1. Để *Đơn vị* ở giá trị *Không có đơn vị*

    1. Đảm bảo *Chân* được đặt thành *0*

    1. Chọn nút **Thêm** để tạo cảm biến ánh sáng trên Chân 0

    ![Cài đặt cảm biến ánh sáng](../../../../../translated_images/vi/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Cảm biến ánh sáng sẽ được tạo và xuất hiện trong danh sách cảm biến.

    ![Cảm biến ánh sáng đã tạo](../../../../../translated_images/vi/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Lập trình cảm biến ánh sáng

Giờ đây, thiết bị có thể được lập trình để sử dụng cảm biến ánh sáng tích hợp.

### Tác vụ - lập trình cảm biến ánh sáng

Lập trình thiết bị.

1. Mở dự án đèn ngủ trong VS Code mà bạn đã tạo ở phần trước của bài tập này. Nếu cần, hãy đóng rồi mở lại terminal để đảm bảo terminal đang chạy trong môi trường ảo.

1. Mở `app.py` tệp

1. Thêm đoạn mã sau vào đầu `app.py` tệp, cùng với các `import` câu lệnh còn lại, để nhập một số thư viện cần thiết:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Câu lệnh `import time` nhập `time` mô-đun Python sẽ được dùng ở phần sau của bài tập này.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Thêm đoạn mã sau vào cuối tệp để tạo các thực thể của những lớp quản lý cảm biến ánh sáng:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Dòng lệnh `light_sensor = GroveLightSensor(0)` tạo một thực thể của lớp `GroveLightSensor` kết nối với chân **0** - chân CounterFit Grove mà cảm biến ánh sáng được kết nối vào.

1. Thêm một vòng lặp vô hạn sau đoạn mã trên để đọc giá trị cảm biến ánh sáng và in giá trị đó ra bảng điều khiển:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Lệnh này sẽ đọc mức ánh sáng hiện tại bằng thuộc tính `light` của lớp `GroveLightSensor` . Thuộc tính này đọc giá trị analog từ chân. Sau đó, giá trị này được in ra bảng điều khiển.

1. Thêm một khoảng nghỉ ngắn một giây ở cuối vòng lặp `while` vì không cần kiểm tra liên tục các mức ánh sáng. Khoảng nghỉ giúp giảm mức tiêu thụ điện năng của thiết bị.

    ```python
    time.sleep(1)
    ```

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python:

    ```sh
    python3 app.py
    ```

    Các giá trị ánh sáng sẽ được xuất ra bảng điều khiển. Ban đầu, giá trị này sẽ là 0.

1. Trong ứng dụng CounterFit, thay đổi giá trị của cảm biến ánh sáng mà ứng dụng sẽ đọc. Bạn có thể thực hiện theo một trong hai cách:

    * Nhập một số vào hộp *Giá trị* của cảm biến ánh sáng, sau đó chọn nút **Đặt** . Số bạn nhập sẽ là giá trị mà cảm biến trả về.

    * Đánh dấu vào ô *Ngẫu nhiên* và nhập giá trị *Tối thiểu* và *Tối đa* , sau đó chọn nút **Đặt** . Mỗi lần cảm biến đọc giá trị, nó sẽ đọc một số ngẫu nhiên nằm trong khoảng từ *Tối thiểu* đến *Tối đa*.

    Các giá trị bạn đặt sẽ được xuất ra bảng điều khiển. Thay đổi cài đặt *Giá trị* hoặc *Ngẫu nhiên* để thay đổi giá trị.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Chương trình đèn ngủ của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->