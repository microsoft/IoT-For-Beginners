# Hiệu chuẩn cảm biến của bạn

## Hướng dẫn

Trong bài học này, bạn đã thu thập các số liệu từ cảm biến độ ẩm đất, được đo dưới dạng giá trị từ 0-1023. Để chuyển đổi các giá trị này thành số đo độ ẩm đất thực tế, bạn cần hiệu chuẩn cảm biến. Bạn có thể thực hiện việc này bằng cách lấy số đo từ các mẫu đất, sau đó tính hàm lượng độ ẩm đất trọng lượng từ các mẫu này.

Bạn sẽ cần lặp lại các bước này nhiều lần để thu thập đủ số liệu cần thiết, mỗi lần sử dụng đất có độ ẩm khác nhau.

1. Dùng cảm biến độ ẩm đất để đo độ ẩm của đất. Ghi lại số đo này.

1. Lấy một mẫu đất và cân mẫu. Ghi lại khối lượng này.

1. Phơi khô đất - dùng lò nướng ở nhiệt độ 110°C (230°F) trong vài giờ là cách tốt nhất; bạn cũng có thể phơi đất dưới ánh nắng hoặc đặt ở nơi ấm, khô cho đến khi đất khô hoàn toàn. Đất phải tơi và rời như dạng bột.

    > 💁 Trong phòng thí nghiệm, để có kết quả chính xác nhất, bạn nên sấy đất trong lò từ 48-72 giờ. Nếu trường bạn có lò sấy, hãy hỏi xem bạn có thể dùng lò để sấy lâu hơn không. Thời gian sấy càng lâu, mẫu càng khô và kết quả càng chính xác.

1. Cân đất lần nữa.

    > 🔥 Nếu bạn sấy đất trong lò, hãy đảm bảo đất đã nguội trước!

Độ ẩm đất trọng lượng được tính như sau:

![% độ ẩm đất bằng khối lượng đất ướt trừ khối lượng đất khô, chia cho khối lượng đất khô, rồi nhân với 100](../../../../../translated_images/vi/gsm-calculation.6da38c6201eec14e.webp)

* W<sub>ướt</sub> - khối lượng đất ướt
* W<sub>khô</sub> - khối lượng đất khô

Ví dụ, giả sử bạn có một mẫu đất nặng 212g khi ướt và 197g khi khô.

![Phép tính đã điền sẵn](../../../../../translated_images/vi/gsm-calculation-example.99f9803b4f29e976.webp)

* W<sub>ướt</sub> = 212g
* W<sub>khô</sub> = 197g
* 212 - 197 = 15
* 15 / 197 = 0.076
* 0.076 * 100 = 7.6%

Trong ví dụ này, độ ẩm đất trọng lượng là 7.6%.

Sau khi có số liệu của ít nhất 3 mẫu, hãy vẽ đồ thị % độ ẩm đất theo số đo của cảm biến độ ẩm đất và thêm đường phù hợp nhất với các điểm dữ liệu. Sau đó, bạn có thể dùng đường này để tính hàm lượng độ ẩm đất trọng lượng ứng với một số đo cảm biến nhất định bằng cách đọc giá trị trên đường.

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Thu thập dữ liệu hiệu chuẩn | Thu thập ít nhất 3 mẫu hiệu chuẩn | Thu thập ít nhất 2 mẫu hiệu chuẩn |Thu thập ít nhất 1 mẫu hiệu chuẩn |
| Thực hiện phép đo đã hiệu chuẩn | Vẽ thành công đồ thị hiệu chuẩn, lấy số đo từ cảm biến và chuyển đổi số đo đó thành hàm lượng độ ẩm đất trọng lượng | Vẽ thành công đồ thị hiệu chuẩn | Không thể vẽ đồ thị |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->