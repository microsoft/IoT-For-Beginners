# Hủy bộ hẹn giờ

## Hướng dẫn

Trong bài học này, bạn đã huấn luyện một mô hình để hiểu yêu cầu đặt bộ hẹn giờ. Một tính năng hữu ích khác là hủy bộ hẹn giờ — chẳng hạn, bánh mì của bạn có thể đã chín và cần được lấy ra khỏi lò trước khi bộ hẹn giờ chạy hết.

Thêm một ý định mới vào ứng dụng LUIS để hủy bộ hẹn giờ. Ý định này không cần thực thể nào, nhưng cần một số câu ví dụ. Hãy xử lý trường hợp này trong mã serverless nếu đây là ý định có điểm cao nhất, ghi nhật ký rằng ý định đã được nhận diện và trả về phản hồi phù hợp.

## Thang đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Thêm ý định hủy bộ hẹn giờ vào ứng dụng LUIS | Đã thêm ý định và huấn luyện mô hình | Đã thêm ý định nhưng chưa huấn luyện mô hình | Không thể thêm ý định và huấn luyện mô hình  |
| Xử lý ý định trong ứng dụng serverless | Đã phát hiện ý định là ý định có điểm cao nhất và ghi nhật ký | Đã phát hiện ý định là ý định có điểm cao nhất | Không thể phát hiện ý định là ý định có điểm cao nhất |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->