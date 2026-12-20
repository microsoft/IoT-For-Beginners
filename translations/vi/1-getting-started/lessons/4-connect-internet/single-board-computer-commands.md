# Điều khiển đèn ngủ qua Internet - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ đăng ký nhận các lệnh được gửi từ một MQTT broker đến Raspberry Pi hoặc thiết bị IoT ảo của mình.

## Đăng ký nhận lệnh

Bước tiếp theo là đăng ký nhận các lệnh được gửi từ MQTT broker và phản hồi chúng.

### Nhiệm vụ

Đăng ký nhận lệnh.

1. Mở dự án đèn ngủ trong VS Code.

1. Nếu bạn đang dùng thiết bị IoT ảo, hãy đảm bảo terminal đang chạy môi trường ảo. Nếu bạn đang dùng Raspberry Pi thì bạn sẽ không sử dụng môi trường ảo.

1. Thêm đoạn mã sau vào sau các định nghĩa của `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Chủ đề `server_command_topic` là chủ đề MQTT mà thiết bị sẽ đăng ký nhận để nhận lệnh điều khiển LED.

1. Thêm đoạn mã sau ngay phía trên vòng lặp chính, sau dòng `mqtt_client.loop_start()` dòng:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Đoạn mã này định nghĩa một hàm, `handle_command`, hàm này đọc một thông báo dưới dạng tài liệu JSON và tìm giá trị của thuộc tính `led_on` . Nếu thuộc tính này được đặt thành `True` thì LED sẽ bật, nếu không thì sẽ tắt.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Chạy mã theo cách tương tự như khi bạn chạy mã ở phần trước của bài tập. Nếu bạn đang dùng thiết bị IoT ảo, hãy đảm bảo ứng dụng CounterFit đang chạy và cảm biến ánh sáng cùng LED đã được tạo trên đúng các chân.

1. Điều chỉnh mức ánh sáng được thiết bị thật hoặc thiết bị ảo của bạn phát hiện. Các thông báo nhận được và lệnh được gửi sẽ hiển thị trong terminal. LED cũng sẽ bật và tắt tùy theo mức ánh sáng.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) hoặc thư mục [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Bạn đã lập trình thành công để thiết bị phản hồi các lệnh từ MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->