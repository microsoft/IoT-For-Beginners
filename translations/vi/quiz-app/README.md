# Bài kiểm tra

Đây là các bài kiểm tra trước và sau bài giảng dành cho [IoT cho người mới bắt đầu](https://aka.ms/iot-beginners). Ứng dụng sử dụng Vue 3, Vue Router 4 và Vue I18n 11, với Vite để phát triển và tạo bản dựng sản xuất.

Các câu hỏi kiểm tra được đóng gói từ `src/assets/translations`. Khi chỉnh sửa câu hỏi, hãy giữ nguyên định dạng JSON hiện có; văn bản câu hỏi được hiển thị dưới dạng văn bản thuần, không phải HTML hay biểu thức thông điệp bản dịch.

## Thiết lập dự án

Cài đặt Node.js 22.12 trở lên thuộc nhánh Node 22, hoặc Node 24 trở lên. Từ `quiz-app` thư mục, hãy cài đặt chính xác các phiên bản được ghi trong tệp khóa:

```sh
npm ci
```

Khởi động máy chủ phát triển, sau đó mở URL localhost được in trong terminal:

```sh
npm run serve
```

Máy chủ phát triển lắng nghe trên `127.0.0.1`. Chỉ sử dụng cục bộ: đây không phải máy chủ sản xuất và không nên để máy chủ tiếp xúc với Internet.

## Tạo bản dựng và kiểm tra

Tạo các tệp tĩnh cho môi trường sản xuất trong `dist`, sau đó kiểm tra mã nguồn bằng ESLint:

```sh
npm run build
npm run lint
```

Để chạy thử bản dựng sản xuất cục bộ, hãy chạy `npm run preview`. Cả lệnh phát triển lẫn lệnh xem trước chỉ dành cho sử dụng cục bộ.

Các bài kiểm thử hồi quy trên trình duyệt bao quát cả bốn ngôn ngữ được hỗ trợ, câu trả lời và việc hoàn thành bài kiểm tra, điều hướng cũng như đầu vào ngôn ngữ không được hỗ trợ. Sau khi tạo bản dựng ứng dụng bài kiểm tra ở trên, hãy chạy các lệnh này từ thư mục gốc của kho lưu trữ để cài đặt các phần phụ thuộc và trình duyệt cần cho kiểm thử, rồi chạy các bài kiểm thử:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Triển khai lên Azure

Triển khai nội dung của `quiz-app/dist`, không phải cây mã nguồn hoặc máy chủ phát triển. Trong [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), hãy kết nối nhánh fork của bạn và sử dụng các cài đặt bản dựng sau:

| Cài đặt | Giá trị |
| --- | --- |
| Vị trí ứng dụng | `quiz-app` |
| Vị trí API | Để trống |
| Vị trí đầu ra | `dist` |
| Node.js | Một phiên bản được `package.json` |

Để Azure tạo quy trình triển khai và lưu mã thông báo triển khai dưới dạng bí mật GitHub Actions. Tuyệt đối không đưa mã thông báo vào mã nguồn.

Tệp `public/staticwebapp.config.json` được bao gồm sẽ viết lại các tuyến phía máy khách như `/quiz/1` thành `index.html`, nhờ đó việc làm mới URL bài kiểm tra vẫn hoạt động. Các dịch vụ lưu trữ tĩnh khác cũng cần cơ chế dự phòng lịch sử tương tự. Để triển khai trong một thư mục con, hãy đặt tùy chọn Vite `base` trong `vite.config.mjs`; bộ định tuyến sẽ tự động sử dụng đường dẫn cơ sở đó.

Ghi nhận: Dựa trên [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->