# Tìm hiểu về các binding của hàm

## Hướng dẫn

Các binding của hàm cho phép mã của bạn lưu blob vào bộ nhớ lưu trữ blob bằng cách trả về chúng từ `main` hàm. Tài khoản Azure Storage, bộ sưu tập và các chi tiết khác được cấu hình trong `function.json` tệp.

Khi làm việc với Azure hoặc các công nghệ khác của Microsoft, nguồn thông tin tốt nhất là [tài liệu của Microsoft tại docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Trong bài tập này, bạn cần đọc tài liệu về binding của Azure Functions để tìm hiểu cách thiết lập binding đầu ra.

Một số trang bạn có thể xem để bắt đầu:

* [Khái niệm về trigger và binding của Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Tổng quan về binding Azure Blob Storage cho Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Binding đầu ra Azure Blob Storage cho Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Thang đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Cấu hình binding đầu ra của bộ nhớ lưu trữ blob | Đã cấu hình được binding đầu ra, trả về blob và lưu thành công blob đó vào bộ nhớ lưu trữ blob | Đã cấu hình được binding đầu ra hoặc trả về blob, nhưng không thể lưu thành công blob đó vào bộ nhớ lưu trữ blob |  Không thể cấu hình binding đầu ra |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->