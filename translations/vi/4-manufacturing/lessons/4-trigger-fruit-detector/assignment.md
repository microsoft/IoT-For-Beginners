# Xây dựng bộ phát hiện chất lượng trái cây

## Hướng dẫn

Xây dựng bộ phát hiện chất lượng trái cây!

Vận dụng mọi kiến thức bạn đã học đến nay để xây dựng nguyên mẫu bộ phát hiện chất lượng trái cây. Kích hoạt tính năng phân loại hình ảnh dựa trên khoảng cách bằng mô hình AI chạy trên thiết bị biên, lưu kết quả phân loại vào bộ lưu trữ và điều khiển đèn LED dựa trên độ chín của trái cây.

Bạn có thể ghép các phần này lại bằng cách sử dụng mã đã viết trong tất cả các bài học trước đó.

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Cấu hình tất cả các dịch vụ | Có thể thiết lập IoT Hub, ứng dụng Azure Functions và Azure Storage | Có thể thiết lập IoT Hub nhưng không thiết lập được ứng dụng Azure Functions hoặc Azure Storage | Không thể thiết lập bất kỳ dịch vụ IoT nào trên internet |
| Theo dõi khoảng cách và gửi dữ liệu đến IoT Hub nếu có vật thể ở gần hơn khoảng cách xác định trước, đồng thời kích hoạt camera bằng một lệnh | Có thể đo khoảng cách và gửi thông báo đến IoT Hub khi vật thể đủ gần, đồng thời gửi lệnh để kích hoạt camera | Có thể đo khoảng cách và gửi dữ liệu đến IoT Hub nhưng không thể gửi lệnh đến camera | Không thể đo khoảng cách và gửi thông báo đến IoT Hub hoặc kích hoạt lệnh  |
| Chụp ảnh, phân loại ảnh và gửi kết quả đến IoT Hub | Có thể chụp ảnh, phân loại ảnh bằng thiết bị biên và gửi kết quả đến IoT Hub | Có thể phân loại ảnh nhưng không sử dụng thiết bị biên, hoặc không thể gửi kết quả đến IoT Hub | Không thể phân loại ảnh |
| Bật hoặc tắt đèn LED tùy theo kết quả phân loại bằng lệnh gửi đến thiết bị | Có thể bật đèn LED bằng lệnh nếu trái cây còn xanh | Có thể gửi lệnh đến thiết bị nhưng không điều khiển được đèn LED | Không thể gửi lệnh để điều khiển đèn LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->