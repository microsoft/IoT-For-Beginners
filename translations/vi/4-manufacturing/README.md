# Sản xuất và chế biến - sử dụng IoT để cải thiện quy trình chế biến thực phẩm

Khi thực phẩm đến một trung tâm trung chuyển hoặc nhà máy chế biến, không phải lúc nào chúng cũng được chuyển thẳng đến các siêu thị. Phần lớn thời gian, thực phẩm trải qua một số bước chế biến, chẳng hạn như phân loại theo chất lượng. Trước đây, công việc này được thực hiện thủ công - bắt đầu từ ngoài đồng, nơi người hái chỉ hái quả chín; sau đó tại nhà máy, trái cây được đưa trên băng chuyền và nhân viên sẽ tự tay loại bỏ những quả bị dập hoặc thối. Từng tự tay hái và phân loại dâu tây trong một công việc mùa hè hồi còn đi học, tôi có thể khẳng định đây không phải là công việc thú vị.

Các hệ thống hiện đại hơn dựa vào IoT để phân loại. Một số thiết bị đầu tiên, chẳng hạn như máy phân loại của [Weco](https://wecotek.com) sử dụng cảm biến quang học để phát hiện chất lượng nông sản, chẳng hạn như loại bỏ cà chua xanh. Những thiết bị này có thể được lắp trên máy thu hoạch ngay tại trang trại hoặc trong các nhà máy chế biến.

Khi Trí tuệ nhân tạo ngày càng phát triển (AI) và Học máy (ML), những máy móc này có thể trở nên tiên tiến hơn, sử dụng các mô hình ML được huấn luyện để phân biệt trái cây với các vật thể lạ như đá, đất hoặc côn trùng. Những mô hình này cũng có thể được huấn luyện để phát hiện chất lượng trái cây, không chỉ nhận biết quả bị dập mà còn phát hiện sớm bệnh hoặc các vấn đề khác của cây trồng.

> 🎓 Thuật ngữ *mô hình ML* chỉ kết quả thu được khi huấn luyện phần mềm học máy trên một tập dữ liệu. Ví dụ: bạn có thể huấn luyện một mô hình ML để phân biệt cà chua chín với cà chua chưa chín, rồi dùng mô hình đó trên các hình ảnh mới để xác định cà chua đã chín hay chưa.

Trong 4 bài học này, bạn sẽ học cách huấn luyện các mô hình AI dựa trên hình ảnh để phát hiện chất lượng trái cây, cách sử dụng chúng từ một thiết bị IoT và cách chạy chúng ở biên - tức là trên thiết bị IoT thay vì trên đám mây.

> 💁 Các bài học này sẽ sử dụng một số tài nguyên đám mây. Nếu bạn không hoàn thành tất cả các bài học trong dự án này, hãy nhớ [dọn dẹp dự án của bạn](../clean-up.md).

## Chủ đề

1. [Huấn luyện bộ phát hiện chất lượng trái cây](./lessons/1-train-fruit-detector/README.md)
1. [Kiểm tra chất lượng trái cây từ thiết bị IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Chạy bộ phát hiện trái cây ở biên](./lessons/3-run-fruit-detector-edge/README.md)
1. [Kích hoạt tính năng phát hiện chất lượng trái cây từ cảm biến](./lessons/4-trigger-fruit-detector/README.md)

## Lời cảm ơn

Tất cả bài học được viết với ♥️ bởi [Jen Fox](https://github.com/jenfoxbot) và [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->