# Dọn dẹp dự án của bạn

Sau khi hoàn thành mỗi dự án, bạn nên xóa các tài nguyên trên đám mây của mình.

Trong các bài học của mỗi dự án, có thể bạn đã tạo một số tài nguyên sau:

* Một Nhóm tài nguyên
* Một IoT Hub
* Các đăng ký thiết bị IoT
* Một Tài khoản lưu trữ
* Một Ứng dụng Functions
* Một tài khoản Azure Maps
* Một dự án Custom Vision
* Một Azure Container Registry
* Một tài nguyên dịch vụ nhận thức

Hầu hết các tài nguyên này sẽ không mất phí — hoặc hoàn toàn miễn phí, hoặc bạn đang sử dụng gói miễn phí. Đối với các dịch vụ yêu cầu gói trả phí, bạn đã sử dụng chúng ở mức nằm trong hạn mức miễn phí, hoặc chỉ tốn vài xu.

Dù chi phí tương đối thấp, bạn vẫn nên xóa các tài nguyên này khi dùng xong. Ví dụ, bạn chỉ có thể sử dụng một IoT Hub với gói miễn phí, vì vậy nếu muốn tạo một IoT Hub khác, bạn sẽ cần dùng gói trả phí.

Tất cả dịch vụ của bạn đều được tạo bên trong các Nhóm tài nguyên, nhờ đó việc quản lý trở nên dễ dàng hơn. Bạn có thể xóa Nhóm tài nguyên, và tất cả dịch vụ trong Nhóm tài nguyên đó cũng sẽ bị xóa.

Để xóa Nhóm tài nguyên, hãy chạy lệnh sau trong terminal hoặc dấu nhắc lệnh:

```sh
az group delete --name <resource-group-name>
```

Thay thế `<resource-group-name>` bằng tên của Nhóm tài nguyên mà bạn muốn thao tác.

Một thông báo xác nhận sẽ xuất hiện:

```output
Are you sure you want to perform this operation? (y/n): 
```

Nhập `y` để xác nhận và xóa Nhóm tài nguyên.

Sẽ mất một lúc để xóa tất cả các dịch vụ.

> 💁 Bạn có thể đọc thêm về cách xóa nhóm tài nguyên trong [tài liệu về việc xóa nhóm tài nguyên và tài nguyên trong Azure Resource Manager trên Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->