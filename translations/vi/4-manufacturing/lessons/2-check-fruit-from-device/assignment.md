# Phản hồi kết quả phân loại

## Hướng dẫn

Thiết bị của bạn đã phân loại hình ảnh và có các giá trị dự đoán. Thiết bị có thể sử dụng thông tin này để thực hiện một việc nào đó — chẳng hạn gửi thông tin đến IoT Hub để các hệ thống khác xử lý, hoặc điều khiển một bộ truyền động như đèn LED bật sáng khi quả chưa chín.

Thêm mã vào thiết bị để thiết bị phản hồi theo cách bạn chọn — gửi dữ liệu đến IoT Hub, điều khiển một bộ truyền động, hoặc kết hợp cả hai: gửi dữ liệu đến IoT Hub cùng với một đoạn mã serverless xác định quả đã chín hay chưa, rồi gửi lại lệnh điều khiển bộ truyền động.

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Phản hồi dự đoán | Đã triển khai được phản hồi cho các dự đoán và phản hồi hoạt động nhất quán với các dự đoán có cùng giá trị. | Đã triển khai được phản hồi không phụ thuộc vào các dự đoán, chẳng hạn chỉ gửi dữ liệu thô đến IoT Hub. | Không thể lập trình thiết bị để phản hồi các dự đoán. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->