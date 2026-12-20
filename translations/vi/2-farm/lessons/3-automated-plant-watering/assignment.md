# Xây dựng chu kỳ tưới nước hiệu quả hơn

## Hướng dẫn

Bài học này đã đề cập đến cách điều khiển rơ-le thông qua dữ liệu cảm biến; rơ-le đó có thể điều khiển máy bơm cho hệ thống tưới tiêu. Với một lượng đất xác định, việc chạy máy bơm trong một khoảng thời gian cố định luôn tạo ra cùng một tác động đến độ ẩm của đất. Điều này có nghĩa là bạn có thể xác định số giây tưới tương ứng với một mức giảm nhất định trong chỉ số độ ẩm đất. Dựa trên dữ liệu này, bạn có thể xây dựng một hệ thống tưới được kiểm soát tốt hơn.

Trong bài tập này, bạn sẽ tính thời gian máy bơm cần chạy để độ ẩm đất tăng lên một mức cụ thể.

> ⚠️ Nếu bạn đang sử dụng phần cứng IoT ảo, bạn vẫn có thể thực hiện quy trình này, nhưng hãy mô phỏng kết quả bằng cách tăng thủ công chỉ số độ ẩm đất một lượng cố định cho mỗi giây rơ-le bật.

1. Bắt đầu với đất khô. Đo độ ẩm đất.

1. Thêm một lượng nước cố định bằng cách chạy máy bơm trong 1 giây hoặc đổ vào một lượng nước cố định.

    > Máy bơm phải luôn chạy với tốc độ không đổi, vì vậy mỗi giây máy bơm chạy sẽ cung cấp cùng một lượng nước.

1. Chờ cho đến khi độ ẩm đất ổn định rồi đọc chỉ số.

1. Lặp lại việc này nhiều lần và lập bảng kết quả. Dưới đây là một ví dụ về bảng này.

    | Tổng thời gian bơm | Độ ẩm đất | Mức giảm |
    | --- | --: | -: |
    | Khô | 643 |  0 |
    | 1 giây  | 621 | 22 |
    | 2 giây  | 601 | 20 |
    | 3 giây  | 579 | 22 |
    | 4 giây  | 560 | 19 |
    | 5 giây  | 539 | 21 |
    | 6 giây  | 521 | 18 |

1. Tính mức tăng độ ẩm đất trung bình cho mỗi giây tưới. Trong ví dụ trên, mỗi giây tưới làm giảm chỉ số trung bình 20,3 đơn vị.

1. Dùng dữ liệu này để cải thiện hiệu quả của mã máy chủ, cho máy bơm chạy trong khoảng thời gian cần thiết để đưa độ ẩm đất đến mức mong muốn.

## Rubric

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Thu thập dữ liệu độ ẩm đất | Có thể thu thập nhiều số liệu đo sau khi thêm các lượng nước cố định | Có thể thu thập một số số liệu đo với các lượng nước cố định | Chỉ có thể thu thập một hoặc hai số liệu đo, hoặc không thể sử dụng các lượng nước cố định |
| Hiệu chỉnh mã máy chủ | Có thể tính mức giảm trung bình của chỉ số độ ẩm đất và cập nhật mã máy chủ để sử dụng giá trị này | Có thể tính mức giảm trung bình nhưng không thể cập nhật mã máy chủ, hoặc không thể tính chính xác mức trung bình nhưng vẫn dùng giá trị này để cập nhật mã máy chủ chính xác | Không thể tính mức trung bình hoặc cập nhật mã máy chủ |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->