# Gửi thông báo bằng Twilio

## Hướng dẫn

Trong đoạn mã cho đến nay, bạn chỉ ghi nhật ký khoảng cách đến vùng hàng rào địa lý. Trong bài tập này, bạn cần thêm thông báo, bằng tin nhắn văn bản hoặc email, khi tọa độ GPS nằm bên trong vùng hàng rào địa lý.

Azure Functions có nhiều tùy chọn binding, bao gồm cả binding với các dịch vụ bên thứ ba như Twilio, một nền tảng truyền thông.

* Đăng ký tài khoản miễn phí tại [Twilio.com](https://www.twilio.com)
* Đọc tài liệu về cách liên kết Azure Functions với Twilio SMS trên [trang tài liệu Microsoft về binding Twilio cho Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Đọc tài liệu về cách liên kết Azure Functions với Twilio SendGrid để gửi email trên [trang tài liệu Microsoft về binding SendGrid cho Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Thêm binding vào ứng dụng Functions để nhận thông báo khi tọa độ GPS nằm bên trong hoặc bên ngoài vùng hàng rào địa lý — không phải cả hai.

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Cấu hình binding của functions và nhận email hoặc SMS | Đã cấu hình được binding của functions và nhận email hoặc SMS khi tọa độ nằm bên trong hoặc bên ngoài vùng hàng rào địa lý, nhưng không phải cả hai | Đã cấu hình được binding nhưng không gửi được email hoặc SMS, hoặc chỉ gửi được khi tọa độ vừa nằm bên trong vừa nằm bên ngoài vùng hàng rào địa lý | Không cấu hình được binding và gửi email hoặc SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->