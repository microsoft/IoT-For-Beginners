# Công bố nhiệt độ - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ công bố các giá trị nhiệt độ được Raspberry Pi hoặc Thiết bị IoT ảo phát hiện qua MQTT để có thể sử dụng chúng sau này nhằm tính GDD.

## Công bố nhiệt độ

Sau khi đọc được nhiệt độ, bạn có thể công bố nhiệt độ qua MQTT đến một đoạn mã 'máy chủ' để đọc các giá trị và lưu trữ chúng, sẵn sàng sử dụng khi tính GDD.

### Nhiệm vụ - công bố nhiệt độ

Lập trình thiết bị để công bố dữ liệu nhiệt độ.

1. Mở `temperature-sensor` dự án ứng dụng nếu chưa mở

1. Lặp lại các bước bạn đã thực hiện trong bài học 4 để kết nối với MQTT và gửi dữ liệu đo từ xa. Bạn sẽ sử dụng cùng một trình môi giới Mosquitto công khai.

    Các bước thực hiện như sau:

    - Thêm gói pip MQTT
    - Thêm mã để kết nối với trình môi giới MQTT
    - Thêm mã để công bố dữ liệu đo từ xa

    > ⚠️ Nếu cần, hãy tham khảo [hướng dẫn kết nối với MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) và [hướng dẫn gửi dữ liệu đo từ xa](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) trong bài học 4.

1. Đảm bảo `client_name` phản ánh tên của dự án này:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Đối với dữ liệu đo từ xa, thay vì gửi giá trị ánh sáng, hãy gửi giá trị nhiệt độ đọc được từ cảm biến DHT trong một thuộc tính của tài liệu JSON có tên là `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Không cần đọc giá trị nhiệt độ quá thường xuyên — giá trị này sẽ không thay đổi nhiều trong một khoảng thời gian ngắn, vì vậy hãy đặt `time.sleep` thành 10 phút:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Hàm `sleep` nhận thời gian tính bằng giây, vì vậy để dễ đọc hơn, giá trị được truyền vào dưới dạng kết quả của một phép tính. Một phút có 60 giây, vậy 10 x (60 giây trong một phút) sẽ tạo ra độ trễ 10 phút.

1. Chạy mã giống như cách bạn đã chạy mã ở phần trước của bài tập. Nếu bạn đang sử dụng thiết bị IoT ảo, hãy đảm bảo ứng dụng CounterFit đang chạy và các cảm biến độ ẩm và nhiệt độ đã được tạo trên đúng chân.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) hoặc thư mục [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Bạn đã công bố thành công nhiệt độ dưới dạng dữ liệu đo từ xa từ thiết bị của mình.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->