# Trực quan hóa dữ liệu GDD bằng Jupyter Notebook

## Hướng dẫn

Trong bài học này, bạn đã thu thập dữ liệu GDD bằng cảm biến IoT. Để có dữ liệu GDD tốt, bạn cần thu thập dữ liệu trong nhiều ngày. Để giúp trực quan hóa dữ liệu nhiệt độ và tính GDD, bạn có thể sử dụng các công cụ như [Jupyter Notebooks](https://jupyter.org) để phân tích dữ liệu.

Trước tiên, hãy thu thập dữ liệu trong vài ngày. Bạn cần đảm bảo mã máy chủ luôn chạy trong suốt thời gian thiết bị IoT hoạt động, bằng cách điều chỉnh cài đặt quản lý nguồn hoặc chạy một thứ như [tập lệnh Python giữ cho hệ thống này luôn hoạt động](https://github.com/jaqsparow/keep-system-active).

Sau khi có dữ liệu nhiệt độ, bạn có thể dùng Jupyter Notebook trong kho lưu trữ này để trực quan hóa dữ liệu và tính GDD. Jupyter Notebook kết hợp mã và hướng dẫn trong các khối được gọi là *ô*, thường chứa mã Python. Bạn có thể đọc hướng dẫn, sau đó chạy từng khối mã một. Bạn cũng có thể chỉnh sửa mã. Ví dụ, trong notebook này, bạn có thể chỉnh sửa nhiệt độ cơ sở dùng để tính GDD cho cây trồng của mình.

1. Tạo một thư mục có tên `gdd-calculation`

1. Tải xuống tệp [gdd.ipynb](./code-notebook/gdd.ipynb) và sao chép tệp đó vào thư mục `gdd-calculation` .

1. Sao chép tệp `temperature.csv` do máy chủ MQTT tạo

1. Tạo một môi trường ảo Python mới trong thư mục `gdd-calculation` .

1. Cài đặt một số gói pip cho Jupyter Notebook, cùng với các thư viện cần thiết để quản lý và vẽ biểu đồ dữ liệu:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Chạy notebook trong Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter sẽ khởi chạy và mở notebook trong trình duyệt của bạn. Làm theo hướng dẫn trong notebook để trực quan hóa nhiệt độ đã đo và tính số ngày độ sinh trưởng.

    ![The jupyter notebook](../../../../../translated_images/vi/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Thu thập dữ liệu | Thu thập dữ liệu trong ít nhất 2 ngày trọn vẹn | Thu thập dữ liệu trong ít nhất 1 ngày trọn vẹn | Thu thập một phần dữ liệu |
| Tính GDD | Chạy notebook thành công và tính GDD | Chạy notebook thành công | Không thể chạy notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->