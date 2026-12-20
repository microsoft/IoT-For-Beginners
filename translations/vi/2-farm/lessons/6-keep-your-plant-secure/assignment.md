# Tạo một thiết bị IoT mới

## Hướng dẫn

Trong 6 bài học vừa qua, bạn đã tìm hiểu về nông nghiệp số và cách sử dụng các thiết bị IoT để thu thập dữ liệu nhằm dự đoán sự phát triển của cây trồng, cũng như tự động hóa việc tưới nước dựa trên số liệu đo độ ẩm của đất.

Hãy vận dụng những gì đã học để tạo một thiết bị IoT mới bằng cảm biến và bộ truyền động do bạn lựa chọn. Gửi dữ liệu đo từ xa đến IoT Hub và sử dụng dữ liệu đó để điều khiển bộ truyền động thông qua mã không máy chủ. Bạn có thể sử dụng cảm biến và bộ truyền động đã dùng trong dự án này hoặc dự án trước, hoặc thử thứ gì đó mới nếu có phần cứng khác.

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Lập trình thiết bị IoT để sử dụng cảm biến và bộ truyền động | Đã lập trình thiết bị IoT hoạt động với cảm biến và bộ truyền động | Đã lập trình thiết bị IoT hoạt động với cảm biến hoặc bộ truyền động | Không thể lập trình thiết bị IoT để sử dụng cảm biến hoặc bộ truyền động |
| Kết nối thiết bị IoT với IoT Hub | Đã triển khai IoT Hub, gửi dữ liệu đo từ xa đến đó và nhận lệnh từ đó | Đã triển khai IoT Hub và có thể gửi dữ liệu đo từ xa hoặc nhận lệnh | Không thể triển khai IoT Hub và giao tiếp với nó từ thiết bị IoT |
| Điều khiển bộ truyền động bằng mã không máy chủ | Đã triển khai Azure Function để điều khiển thiết bị khi có sự kiện dữ liệu đo từ xa | Đã triển khai Azure Function được kích hoạt bởi sự kiện dữ liệu đo từ xa nhưng không thể điều khiển bộ truyền động | Không thể triển khai Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->