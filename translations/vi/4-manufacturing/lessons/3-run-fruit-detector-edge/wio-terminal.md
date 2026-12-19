# Phân loại hình ảnh bằng bộ phân loại hình ảnh dựa trên IoT Edge - Wio Terminal

Trong phần này của bài học, bạn sẽ sử dụng Bộ phân loại hình ảnh chạy trên thiết bị IoT Edge.

## Sử dụng bộ phân loại IoT Edge

Có thể chuyển hướng thiết bị IoT để sử dụng bộ phân loại hình ảnh IoT Edge. URL của Bộ phân loại hình ảnh là `http://<IP address or name>/image`, thay thế `<IP address or name>` bằng địa chỉ IP hoặc tên máy chủ của máy tính đang chạy IoT Edge.

### Tác vụ - sử dụng bộ phân loại IoT Edge

1. Mở `fruit-quality-detector` dự án ứng dụng nếu dự án chưa được mở.

1. Bộ phân loại hình ảnh chạy dưới dạng REST API sử dụng HTTP, không phải HTTPS, vì vậy lệnh gọi cần sử dụng một ứng dụng WiFi client chỉ hỗ trợ các lệnh gọi HTTP. Điều này có nghĩa là không cần chứng chỉ. Xóa `CERTIFICATE` khỏi `config.h` tệp.

1. URL dự đoán trong tệp `config.h` cần được cập nhật thành URL mới. Bạn cũng có thể xóa `PREDICTION_KEY` vì không cần thiết.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Thay thế `<URL>` bằng URL của bộ phân loại.

1. Trong `main.cpp`, hãy đổi chỉ thị include cho WiFi Client Secure để nhập phiên bản HTTP tiêu chuẩn:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Đổi khai báo của `WiFiClient` thành phiên bản HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Chọn dòng thiết lập chứng chỉ trên WiFi client. Xóa dòng `client.setCACert(CERTIFICATE);` khỏi `connectWiFi` hàm.

1. Trong hàm `classifyImage` , xóa `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` dòng thiết lập khóa dự đoán trong tiêu đề.

1. Tải lên và chạy mã của bạn. Hướng camera vào một loại trái cây nào đó rồi nhấn nút C. Bạn sẽ thấy kết quả trong màn hình theo dõi nối tiếp:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Chương trình phân loại chất lượng trái cây của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->