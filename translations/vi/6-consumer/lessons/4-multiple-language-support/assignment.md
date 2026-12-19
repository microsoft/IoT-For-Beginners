# Xây dựng máy phiên dịch đa ngôn ngữ

## Hướng dẫn

Máy phiên dịch đa ngôn ngữ là một thiết bị có thể dịch giữa nhiều ngôn ngữ, giúp những người nói các ngôn ngữ khác nhau giao tiếp với nhau. Hãy vận dụng những gì bạn đã học trong một vài bài học vừa qua để xây dựng máy phiên dịch đa ngôn ngữ bằng 2 thiết bị IoT.

> Nếu không có 2 thiết bị, hãy làm theo các bước trong một vài bài học trước để thiết lập một thiết bị IoT ảo làm một trong các thiết bị IoT.

Bạn nên cấu hình một thiết bị cho một ngôn ngữ và thiết bị còn lại cho một ngôn ngữ khác. Mỗi thiết bị cần nhận giọng nói, chuyển giọng nói thành văn bản, gửi văn bản đến thiết bị kia thông qua IoT Hub và một ứng dụng Functions, sau đó dịch văn bản và phát giọng nói đã dịch.

> 💁 Mẹo: Khi gửi giọng nói từ thiết bị này sang thiết bị khác, hãy gửi kèm ngôn ngữ của giọng nói để việc dịch dễ dàng hơn. Bạn thậm chí có thể cho mỗi thiết bị đăng ký trước bằng IoT Hub và một ứng dụng Functions, đồng thời gửi ngôn ngữ mà thiết bị hỗ trợ để lưu trữ trong Azure Storage. Sau đó, bạn có thể dùng một ứng dụng Functions để dịch và gửi văn bản đã dịch đến thiết bị IoT.

## Thang đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Tạo máy phiên dịch đa ngôn ngữ | Đã xây dựng được máy phiên dịch đa ngôn ngữ, chuyển giọng nói được một thiết bị nhận diện thành giọng nói được phát trên một thiết bị khác bằng ngôn ngữ khác | Đã khiến một số thành phần hoạt động, chẳng hạn như thu giọng nói hoặc dịch, nhưng chưa xây dựng được giải pháp hoàn chỉnh từ đầu đến cuối | Chưa xây dựng được bất kỳ phần nào của máy phiên dịch đa ngôn ngữ hoạt động |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->