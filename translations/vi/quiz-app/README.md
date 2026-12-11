# Bài trắc nghiệm

Đây là các bài trắc nghiệm trước và sau bài giảng dành cho [IoT for Beginners](https://aka.ms/iot-beginners). Ứng dụng sử dụng Vue 3, Vue Router 4 và Vue I18n 11, với Vite để phát triển và tạo bản dựng production.

Các câu hỏi trắc nghiệm được đóng gói từ `src/assets/translations`. Hãy giữ nguyên định dạng JSON hiện có khi chỉnh sửa câu hỏi; văn bản câu hỏi được hiển thị dưới dạng văn bản thuần, không phải HTML hay biểu thức thông điệp dịch.

## Thiết lập dự án

Cài đặt Node.js 22.12 trở lên trong dòng Node 22, hoặc Node 24 trở lên. Từ thư mục `quiz-app` , hãy cài đặt chính xác các phiên bản được ghi trong tệp lock:

```sh
npm ci
```

Khởi động máy chủ phát triển, sau đó mở URL localhost được in trong terminal:

```sh
npm run serve
```

Máy chủ phát triển liên kết với `127.0.0.1`. Hãy giữ máy chủ chạy cục bộ: đây không phải máy chủ production và không nên để máy chủ truy cập được từ Internet.

## Tạo bản dựng và kiểm tra

Tạo các tệp production tĩnh trong `dist`, sau đó kiểm tra mã nguồn bằng ESLint:

```sh
npm run build
npm run lint
```

Để chạy thử bản dựng production trên máy cục bộ, hãy chạy `npm run preview`. Cả lệnh phát triển lẫn lệnh xem trước đều chỉ chạy cục bộ.

Các bài kiểm thử hồi quy trên trình duyệt bao quát cả bốn ngôn ngữ được hỗ trợ, câu trả lời và quá trình hoàn thành bài trắc nghiệm, điều hướng cũng như dữ liệu đầu vào ngôn ngữ không được hỗ trợ. Sau khi tạo bản dựng ứng dụng trắc nghiệm ở trên, hãy chạy các lệnh sau từ thư mục gốc của kho lưu trữ để cài đặt các phần phụ thuộc và trình duyệt dùng cho kiểm thử, rồi chạy các bài kiểm thử:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Triển khai lên Azure

Triển khai nội dung của `quiz-app/dist`, không phải cây mã nguồn hay máy chủ phát triển. Trong [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), hãy kết nối bản fork của bạn và sử dụng các thiết lập bản dựng sau:

| Thiết lập | Giá trị |
| --- | --- |
| Vị trí ứng dụng | `quiz-app` |
| Vị trí API | Để trống |
| Vị trí đầu ra | `dist` |
| Node.js | Phiên bản được hỗ trợ bởi `package.json` |

Hãy để Azure tạo quy trình triển khai và lưu mã thông báo triển khai dưới dạng bí mật của GitHub Actions. Không bao giờ đưa mã thông báo vào mã nguồn.

Tệp `public/staticwebapp.config.json` đi kèm sẽ viết lại các tuyến phía máy khách như `/quiz/1` thành `index.html`, nhờ đó việc làm mới URL bài trắc nghiệm vẫn hoạt động. Các dịch vụ lưu trữ tĩnh khác cũng cần cấu hình dự phòng lịch sử tương tự. Để triển khai trong một thư mục con, hãy đặt `base` tùy chọn trong `vite.config.mjs`; bộ định tuyến tự động sử dụng tiền tố cơ sở đó.

Ghi công: Dựa trên [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->