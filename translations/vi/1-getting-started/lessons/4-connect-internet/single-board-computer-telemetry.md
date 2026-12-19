# Điều khiển đèn ngủ qua Internet - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ gửi dữ liệu đo về mức ánh sáng từ Raspberry Pi hoặc thiết bị IoT ảo đến một MQTT broker.

## Xuất bản dữ liệu đo

Bước tiếp theo là tạo một tài liệu JSON chứa dữ liệu đo và gửi tài liệu đó đến MQTT broker.

### Nhiệm vụ

Xuất bản dữ liệu đo lên MQTT broker.

1. Mở dự án đèn ngủ trong VS Code.

1. Nếu bạn đang dùng thiết bị IoT ảo, hãy đảm bảo thiết bị đầu cuối đang chạy môi trường ảo. Nếu bạn đang dùng Raspberry Pi thì bạn sẽ không sử dụng môi trường ảo.

1. Thêm lệnh import sau vào đầu `app.py` của tệp:

    ```python
    import json
    ```

    Thư viện `json` được dùng để mã hóa dữ liệu đo thành tài liệu JSON.

1. Thêm đoạn sau vào sau phần `client_name` khai báo:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Chủ đề `client_telemetry_topic` là chủ đề MQTT mà thiết bị sẽ dùng để xuất bản mức ánh sáng.

1. Thay nội dung bên trong vòng lặp `while True:` ở cuối tệp bằng đoạn sau:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Đoạn mã này đóng gói mức ánh sáng thành một tài liệu JSON và xuất bản tài liệu đó lên MQTT broker. Sau đó, chương trình tạm dừng để giảm tần suất gửi tin nhắn.

1. Chạy mã theo cách tương tự như khi bạn chạy mã ở phần trước của bài tập. Nếu bạn đang dùng thiết bị IoT ảo, hãy đảm bảo ứng dụng CounterFit đang chạy và cảm biến ánh sáng cùng đèn LED đã được tạo trên đúng các chân.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) hoặc thư mục [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Bạn đã gửi dữ liệu đo thành công từ thiết bị của mình.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->