# Chụp ảnh - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm cảm biến camera vào thiết bị IoT ảo và đọc ảnh từ đó.

## Phần cứng

Thiết bị IoT ảo sẽ sử dụng một camera mô phỏng, gửi ảnh từ các tệp hoặc từ webcam của bạn.

### Thêm camera vào CounterFit

Để sử dụng camera ảo, bạn cần thêm một camera vào ứng dụng CounterFit

#### Bài tập - thêm camera vào CounterFit

Thêm Camera vào ứng dụng CounterFit.

1. Tạo một ứng dụng Python mới trên máy tính của bạn trong thư mục có tên `fruit-quality-detector` với một tệp duy nhất có tên `app.py` và một môi trường ảo Python, rồi thêm các gói pip của CounterFit.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo và thiết lập dự án CounterFit Python trong bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Cài đặt thêm một gói Pip để cài đặt shim CounterFit có thể giao tiếp với các cảm biến Camera bằng cách mô phỏng một số chức năng của [gói Pip Picamera](https://pypi.org/project/picamera/). Hãy đảm bảo bạn cài đặt gói này từ một terminal khi môi trường ảo đang được kích hoạt.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Đảm bảo ứng dụng web CounterFit đang chạy

1. Tạo camera:

    1. Trong hộp *Tạo cảm biến* ở ngăn *Cảm biến* mở danh sách thả xuống của hộp *Loại cảm biến* và chọn *Camera*.

    1. Đặt *Tên* thành `Picamera`

    1. Chọn nút **Thêm** để tạo camera

    ![Cài đặt camera](../../../../../translated_images/vi/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Camera sẽ được tạo và xuất hiện trong danh sách cảm biến.

    ![Camera đã được tạo](../../../../../translated_images/vi/counterfit-camera.001ec52194c8ee5d.webp)

## Lập trình camera

Giờ đây, thiết bị IoT ảo có thể được lập trình để sử dụng camera ảo.

### Bài tập - lập trình camera

Lập trình thiết bị.

1. Đảm bảo ứng dụng `fruit-quality-detector` đang mở trong VS Code

1. Mở tệp `app.py` tệp

1. Thêm đoạn mã sau vào đầu tệp `app.py` để kết nối ứng dụng với CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Thêm đoạn mã sau vào tệp `app.py` của bạn:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Đoạn mã này nhập một số thư viện cần thiết, bao gồm lớp `PiCamera` từ thư viện counterfit_shims_picamera .

1. Thêm đoạn mã sau bên dưới để khởi tạo camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Đoạn mã này tạo một đối tượng PiCamera và đặt độ phân giải thành 640x480. Mặc dù có hỗ trợ độ phân giải cao hơn, bộ phân loại ảnh hoạt động với ảnh nhỏ hơn nhiều (227x227) nên không cần chụp và gửi ảnh lớn hơn.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Thêm đoạn mã sau bên dưới để chụp ảnh dưới dạng dữ liệu nhị phân:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Đoạn mã này tạo một đối tượng `BytesIO` để lưu trữ dữ liệu nhị phân. Ảnh được đọc từ camera dưới dạng tệp JPEG và lưu trong đối tượng này. Đối tượng này có một chỉ báo vị trí để xác định vị trí hiện tại trong dữ liệu, nhờ đó có thể ghi thêm dữ liệu vào cuối nếu cần, vì vậy dòng `image.seek(0)` sẽ đưa vị trí này trở lại đầu để sau đó có thể đọc toàn bộ dữ liệu.

1. Bên dưới đoạn này, thêm nội dung sau để lưu ảnh vào tệp:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Đoạn mã này mở một tệp có tên `image.jpg` để ghi, sau đó đọc toàn bộ dữ liệu từ đối tượng `BytesIO` và ghi dữ liệu đó vào tệp.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Cấu hình ảnh mà camera trong CounterFit sẽ chụp. Bạn có thể đặt *Nguồn* thành *Tệp*, rồi tải lên một tệp ảnh, hoặc đặt *Nguồn* thành *WebCam*, để chụp ảnh từ webcam của bạn. Hãy nhớ chọn nút **Đặt** sau khi chọn ảnh hoặc webcam.

    ![CounterFit với một tệp được đặt làm nguồn ảnh và webcam đang hiển thị hình ảnh xem trước một người cầm quả chuối](../../../../../translated_images/vi/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Ảnh sẽ được chụp và lưu thành `image.jpg` trong thư mục hiện tại. Bạn sẽ thấy tệp này trong trình khám phá của VS Code. Chọn tệp để xem ảnh. Nếu cần xoay ảnh, hãy cập nhật dòng `camera.rotation = 0` nếu cần rồi chụp ảnh khác.

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Chương trình camera của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->