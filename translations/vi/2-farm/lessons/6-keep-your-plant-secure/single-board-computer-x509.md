# Sử dụng chứng chỉ X.509 trong mã thiết bị của bạn - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ kết nối thiết bị IoT ảo hoặc Raspberry Pi với IoT Hub bằng chứng chỉ X.509.

## Kết nối thiết bị của bạn với IoT Hub

Bước tiếp theo là kết nối thiết bị của bạn với IoT Hub bằng chứng chỉ X.509.

### Tác vụ - kết nối với IoT Hub

1. Sao chép các tệp khóa và chứng chỉ vào thư mục chứa mã thiết bị IoT của bạn. Nếu bạn đang sử dụng Raspberry Pi thông qua VS Code Remote SSH và đã tạo khóa trên PC hoặc máy Mac, bạn có thể kéo thả các tệp vào trình khám phá trong VS Code để sao chép chúng.

1. Mở `app.py` tệp

1. Để kết nối bằng chứng chỉ X.509, bạn cần tên máy chủ của IoT Hub và chứng chỉ X.509. Trước tiên, hãy tạo một biến chứa tên máy chủ bằng cách thêm đoạn mã sau trước khi tạo client thiết bị:

    ```python
    host_name = "<host_name>"
    ```

    Thay `<host_name>` bằng tên máy chủ của IoT Hub. Bạn có thể lấy thông tin này từ phần `HostName` trong `connection_string`. Tên này sẽ là tên IoT Hub của bạn, kết thúc bằng `.azure-devices.net`

1. Bên dưới đoạn này, khai báo một biến chứa ID thiết bị:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Bạn sẽ cần một thể hiện của lớp `X509` chứa các tệp X.509. Thêm `X509` vào danh sách các lớp được nhập từ mô-đun `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Tạo một thể hiện lớp `X509` bằng các tệp chứng chỉ và khóa của bạn bằng cách thêm đoạn mã này bên dưới khai báo `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Đoạn mã này sẽ tạo lớp `X509` bằng cách sử dụng các tệp `soil-moisture-sensor-x509-cert.pem` và `soil-moisture-sensor-x509-key.pem` đã tạo trước đó.

1. Thay dòng mã tạo `device_client` từ chuỗi kết nối bằng đoạn mã sau:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Thao tác này sẽ kết nối bằng chứng chỉ X.509 thay vì chuỗi kết nối.
    
1. Xóa dòng có biến `connection_string` .

1. Chạy mã của bạn. Theo dõi các thông báo được gửi đến IoT Hub và gửi yêu cầu phương thức trực tiếp như trước. Bạn sẽ thấy thiết bị kết nối và gửi các chỉ số độ ẩm đất, đồng thời nhận yêu cầu phương thức trực tiếp.

> 💁 Bạn có thể tìm thấy mã này trong [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) hoặc [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) thư mục.

😀 Chương trình cảm biến độ ẩm đất của bạn đã kết nối với IoT Hub bằng chứng chỉ X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->