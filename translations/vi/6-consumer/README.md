# IoT tiêu dùng - xây dựng trợ lý giọng nói thông minh

Thực phẩm đã được trồng, vận chuyển đến nhà máy chế biến, phân loại chất lượng, bán tại cửa hàng và giờ là lúc nấu ăn! Một trong những vật dụng thiết yếu trong mọi căn bếp là bộ hẹn giờ. Ban đầu, chúng là đồng hồ cát - thức ăn chín khi toàn bộ cát chảy xuống bầu dưới. Sau đó là loại lên dây cót, rồi đến loại chạy điện.

Các phiên bản mới nhất hiện đã trở thành một phần trong những thiết bị thông minh của chúng ta. Trong các căn bếp trên khắp thế giới, bạn sẽ nghe thấy người nấu ăn gọi lớn: "Hey Siri - đặt hẹn giờ 10 phút", hoặc "Alexa - hủy hẹn giờ nướng bánh mì của tôi". Bạn không còn phải quay lại bếp để kiểm tra bộ hẹn giờ nữa; bạn có thể làm việc đó từ điện thoại hoặc gọi vọng qua phòng.

Trong 4 bài học này, bạn sẽ tìm hiểu cách xây dựng một bộ hẹn giờ thông minh, dùng AI để nhận dạng giọng nói, hiểu yêu cầu của bạn và phản hồi bằng thông tin về bộ hẹn giờ. Bạn cũng sẽ bổ sung hỗ trợ cho nhiều ngôn ngữ.

> ⚠️ Xử lý dữ liệu giọng nói và micrô tiêu tốn nhiều bộ nhớ, vì vậy rất dễ chạm giới hạn trên các vi điều khiển. Dự án này xử lý những vấn đề đó, nhưng hãy lưu ý rằng các bài thực hành trên Wio Terminal khá phức tạp và có thể mất nhiều thời gian hơn các bài thực hành khác trong chương trình học này.

> 💁 Các bài học này sẽ sử dụng một số tài nguyên trên đám mây. Nếu bạn không hoàn thành tất cả bài học trong dự án này, hãy nhớ [dọn dẹp dự án của bạn](../clean-up.md).

## Chủ đề

1. [Nhận dạng giọng nói bằng thiết bị IoT](./lessons/1-speech-recognition/README.md)
1. [Hiểu ngôn ngữ](./lessons/2-language-understanding/README.md)
1. [Đặt hẹn giờ và phản hồi bằng lời nói](./lessons/3-spoken-feedback/README.md)
1. [Hỗ trợ nhiều ngôn ngữ](./lessons/4-multiple-language-support/README.md)

## Lời cảm ơn

Tất cả bài học được viết bằng ♥️ bởi [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->