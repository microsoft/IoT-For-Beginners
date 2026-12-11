# Điều khiển đèn ngủ qua Internet - Phần cứng IoT ảo và Raspberry Pi

Thiết bị IoT cần được lập trình để giao tiếp với *test.mosquitto.org* bằng MQTT để gửi các giá trị đo từ xa có số đo của cảm biến ánh sáng và nhận lệnh điều khiển đèn LED.

Trong phần này của bài học, bạn sẽ kết nối Raspberry Pi hoặc thiết bị IoT ảo của mình với một máy chủ MQTT.

## Cài đặt gói ứng dụng khách MQTT

Để giao tiếp với máy chủ MQTT, bạn cần cài đặt một gói thư viện MQTT pip trên Pi hoặc trong môi trường ảo nếu bạn đang sử dụng thiết bị ảo.

### Nhiệm vụ

Cài đặt gói pip

1. Mở dự án đèn ngủ trong VS Code.

1. Nếu bạn đang sử dụng thiết bị IoT ảo, hãy đảm bảo thiết bị đầu cuối đang chạy môi trường ảo. Nếu bạn đang sử dụng Raspberry Pi thì bạn sẽ không dùng môi trường ảo.

1. Chạy lệnh sau để cài đặt gói MQTT pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Lập trình thiết bị

Thiết bị đã sẵn sàng để lập trình.

### Nhiệm vụ

Viết mã cho thiết bị.

1. Thêm dòng nhập sau vào đầu `app.py` tệp:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Thư viện `paho.mqtt.client` cho phép ứng dụng của bạn giao tiếp qua MQTT.

1. Thêm đoạn mã sau vào sau phần định nghĩa cảm biến ánh sáng và đèn LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Thay thế `<ID>` bằng một ID duy nhất sẽ được dùng làm tên ứng dụng khách của thiết bị này, và sau đó dùng cho các chủ đề mà thiết bị này xuất bản và đăng ký. Máy chủ *test.mosquitto.org* là máy chủ công khai được nhiều người sử dụng, bao gồm cả những học viên khác đang thực hiện bài tập này. Việc dùng tên ứng dụng khách MQTT và tên chủ đề duy nhất sẽ đảm bảo mã của bạn không xung đột với mã của người khác. Bạn cũng sẽ cần ID này khi tạo mã máy chủ ở phần sau của bài tập.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Thêm đoạn mã sau bên dưới đoạn mã mới này để tạo đối tượng ứng dụng khách MQTT và kết nối với máy chủ MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Mã này tạo đối tượng ứng dụng khách bằng API callback phiên bản 2 của Paho, với `client_id` được đặt thành tên ứng dụng khách duy nhất của bạn. Mã này kết nối với máy chủ MQTT công khai và khởi chạy một vòng lặp xử lý chạy trên luồng nền, lắng nghe tin nhắn trên mọi chủ đề đã đăng ký. Paho 2 yêu cầu Python 3.7 trở lên; hãy dùng phiên bản Python hiện vẫn được hỗ trợ.

1. Chạy mã theo cách giống như khi bạn chạy mã ở phần trước của bài tập. Nếu bạn đang sử dụng thiết bị IoT ảo, hãy đảm bảo ứng dụng CounterFit đang chạy và cảm biến ánh sáng cùng đèn LED đã được tạo trên đúng chân.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) hoặc trong thư mục [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Bạn đã kết nối thành công thiết bị của mình với một máy chủ MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->