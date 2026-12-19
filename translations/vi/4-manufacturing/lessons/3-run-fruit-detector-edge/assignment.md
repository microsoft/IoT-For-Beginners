# Chạy các dịch vụ khác trên thiết bị biên

## Hướng dẫn

Không chỉ các bộ phân loại hình ảnh mới có thể chạy trên thiết bị biên; bất kỳ thứ gì có thể được đóng gói thành một container đều có thể được triển khai lên thiết bị IoT Edge. Mã serverless chạy dưới dạng Azure Functions, chẳng hạn như các trigger bạn đã tạo trong những bài học trước, có thể chạy trong container và do đó trên IoT Edge.

Hãy chọn một trong những bài học trước và thử chạy ứng dụng Azure Functions trong container IoT Edge. Bạn có thể tìm thấy hướng dẫn chỉ cách thực hiện việc này bằng một dự án ứng dụng Functions khác trong [Hướng dẫn: Triển khai Azure Functions dưới dạng mô-đun IoT Edge trên tài liệu Microsoft](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## Tiêu chí đánh giá

| Tiêu chí | Xuất sắc | Đạt yêu cầu | Cần cải thiện |
| -------- | --------- | -------- | ----------------- |
| Triển khai ứng dụng Azure Functions lên IoT Edge | Đã triển khai được ứng dụng Azure Functions lên IoT Edge và sử dụng ứng dụng đó với thiết bị IoT để chạy trigger từ dữ liệu IoT | Đã triển khai được ứng dụng Functions lên IoT Edge nhưng không thể kích hoạt trigger | Không thể triển khai ứng dụng Functions lên IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->