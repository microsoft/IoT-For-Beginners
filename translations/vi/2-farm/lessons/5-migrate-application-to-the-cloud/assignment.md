# Thêm điều khiển rơ-le thủ công

## Hướng dẫn

Mã serverless có thể được kích hoạt bởi nhiều sự kiện khác nhau, bao gồm cả yêu cầu HTTP. Bạn có thể dùng trình kích hoạt HTTP để thêm chức năng ghi đè thủ công cho bộ điều khiển rơ-le, cho phép người dùng bật hoặc tắt rơ-le bằng một yêu cầu web.

Trong bài tập này, bạn cần thêm hai trình kích hoạt HTTP vào Functions App để bật và tắt rơ-le, áp dụng những gì đã học trong bài học này để gửi lệnh đến thiết bị.

Một vài gợi ý:

* Bạn có thể thêm trình kích hoạt HTTP vào Functions App hiện có bằng lệnh sau:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Thay thế `<trigger name>` bằng tên cho trình kích hoạt HTTP của bạn. Hãy dùng tên như `relay_on` và `relay_off`

* Trình kích hoạt HTTP có thể được thiết lập kiểm soát quyền truy cập. Theo mặc định, chúng yêu cầu truyền khóa API riêng cho hàm cùng với URL để chạy. Trong bài tập này, bạn có thể bỏ giới hạn này để bất kỳ ai cũng có thể chạy hàm. Để thực hiện việc này, hãy cập nhật `authLevel` cài đặt trong tệp `function.json` cho các trình kích hoạt HTTP thành như sau:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Bạn có thể đọc thêm về tính năng kiểm soát quyền truy cập này trong [tài liệu về khóa truy cập hàm](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Theo mặc định, trình kích hoạt HTTP hỗ trợ các yêu cầu GET và POST. Điều này có nghĩa là bạn có thể gọi chúng bằng trình duyệt web — trình duyệt web gửi các yêu cầu GET.

    Khi chạy Functions App trên máy cục bộ, bạn sẽ thấy URL của trình kích hoạt:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Dán URL vào trình duyệt rồi nhấn `return`hoặc `Ctrl+click` (`Cmd+click` trên macOS) nhấp vào liên kết trong cửa sổ terminal của VS Code để mở liên kết bằng trình duyệt mặc định. Thao tác này sẽ chạy trình kích hoạt.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Khi triển khai Functions App, URL của trình kích hoạt HTTP sẽ là:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Trong đó `<functions app name>` là tên Functions App của bạn, còn `<trigger name>` là tên trình kích hoạt.

## Thang đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Tạo trình kích hoạt HTTP | Đã tạo 2 trình kích hoạt với tên phù hợp để bật và tắt rơ-le | Đã tạo một trình kích hoạt với tên phù hợp | Không thể tạo trình kích hoạt nào |
| Điều khiển rơ-le bằng các trình kích hoạt HTTP | Đã kết nối được cả hai trình kích hoạt với IoT Hub và điều khiển rơ-le phù hợp | Đã kết nối được một trình kích hoạt với IoT Hub và điều khiển rơ-le phù hợp | Không thể kết nối các trình kích hoạt với IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->