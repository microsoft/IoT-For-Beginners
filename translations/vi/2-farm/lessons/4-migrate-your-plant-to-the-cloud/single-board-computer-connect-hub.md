# Kết nối thiết bị IoT của bạn với đám mây - Phần cứng IoT ảo và Raspberry Pi

Trong phần này, bạn sẽ kết nối thiết bị IoT ảo hoặc Raspberry Pi với IoT Hub để gửi dữ liệu đo từ xa và nhận lệnh.

## Kết nối thiết bị với IoT Hub

Bước tiếp theo là kết nối thiết bị với IoT Hub.

### Tác vụ - kết nối với IoT Hub

1. Mở `soil-moisture-sensor` thư mục trong VS Code. Đảm bảo môi trường ảo đang chạy trong terminal nếu bạn đang sử dụng thiết bị IoT ảo.

1. Cài đặt thêm một số gói Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` là thư viện dùng để giao tiếp với IoT Hub.

1. Thêm các câu lệnh import sau vào đầu `app.py` tệp, bên dưới các câu lệnh import hiện có:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Đoạn mã này nhập SDK để giao tiếp với IoT Hub.

1. Xóa `import paho.mqtt.client as mqtt` dòng vì thư viện này không còn cần thiết nữa. Xóa toàn bộ mã MQTT, bao gồm tên các chủ đề, và tất cả mã sử dụng `mqtt_client` và `handle_command`. Giữ lại `while True:` vòng lặp, chỉ xóa `mqtt_client.publish` dòng khỏi vòng lặp này.

1. Thêm đoạn mã sau bên dưới các câu lệnh import:

    ```python
    connection_string = "<connection string>"
    ```

    Thay thế `<connection string>` bằng chuỗi kết nối mà bạn đã lấy cho thiết bị ở phần trước của bài học này.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Bên dưới đoạn mã này, thêm đoạn mã sau để tạo đối tượng máy khách thiết bị có thể giao tiếp với IoT Hub và kết nối đối tượng đó:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Chạy đoạn mã này. Bạn sẽ thấy thiết bị kết nối.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Gửi dữ liệu đo từ xa

Giờ đây thiết bị đã kết nối, bạn có thể gửi dữ liệu đo từ xa đến IoT Hub thay vì đến MQTT broker.

### Tác vụ - gửi dữ liệu đo từ xa

1. Thêm đoạn mã sau bên trong `while True` vòng lặp, ngay trước lệnh sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Đoạn mã này tạo một thông điệp IoT Hub `Message` chứa chỉ số độ ẩm đất dưới dạng chuỗi JSON, sau đó gửi thông điệp này đến IoT Hub dưới dạng thông điệp từ thiết bị đến đám mây.

## Xử lý lệnh

Thiết bị của bạn cần xử lý lệnh từ mã máy chủ để điều khiển rơ-le. Lệnh này được gửi dưới dạng yêu cầu phương thức trực tiếp.

## Tác vụ - xử lý yêu cầu phương thức trực tiếp

1. Thêm đoạn mã sau trước `while True` vòng lặp:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Đoạn mã này định nghĩa một phương thức, `handle_method_request`, phương thức này sẽ được gọi khi IoT Hub gọi một phương thức trực tiếp. Mỗi phương thức trực tiếp đều có tên và đoạn mã này chờ một phương thức có tên `relay_on` để bật rơ-le và `relay_off` để tắt rơ-le.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Phương thức trực tiếp cần có phản hồi để thông báo cho mã gọi rằng chúng đã được xử lý. Thêm đoạn mã sau vào cuối hàm `handle_method_request` để tạo phản hồi cho yêu cầu:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Đoạn mã này gửi phản hồi cho yêu cầu phương thức trực tiếp với mã trạng thái HTTP 200, rồi gửi phản hồi đó về IoT Hub.

1. Thêm đoạn mã sau bên dưới phần định nghĩa hàm này:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Đoạn mã này yêu cầu máy khách IoT Hub gọi hàm `handle_method_request` khi một phương thức trực tiếp được gọi.

> 💁 Bạn có thể tìm thấy đoạn mã này trong [mã/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) hoặc [mã/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) thư mục.

😀 Chương trình cảm biến độ ẩm đất của bạn đã kết nối với IoT Hub!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->