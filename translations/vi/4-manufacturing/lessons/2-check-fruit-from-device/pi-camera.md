# Chụp ảnh - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm cảm biến camera vào Raspberry Pi và đọc hình ảnh từ đó.

## Phần cứng

Raspberry Pi cần có camera.

Camera bạn sẽ sử dụng là [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Camera này được thiết kế để hoạt động với Raspberry Pi và kết nối qua một đầu nối chuyên dụng trên Pi.

> 💁 Camera này sử dụng [Camera Serial Interface, một giao thức của Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), gọi tắt là MIPI-CSI. Đây là giao thức chuyên dụng để truyền hình ảnh

## Kết nối camera

Có thể kết nối camera với Raspberry Pi bằng cáp dẹt.

### Nhiệm vụ - kết nối camera

![Một camera Raspberry Pi](../../../../../translated_images/vi/pi-camera-module.4278753c31bd6e75.webp)

1. Tắt nguồn Pi.

1. Kết nối cáp dẹt đi kèm camera với camera. Để thực hiện việc này, nhẹ nhàng kéo kẹp nhựa màu đen trong giá đỡ để kẹp nhô ra một chút, sau đó trượt cáp vào khe cắm, sao cho mặt màu xanh hướng ra xa ống kính và các dải chân kim loại hướng về phía ống kính. Khi cáp đã được cắm hết vào, đẩy kẹp nhựa màu đen trở lại vị trí.

    Bạn có thể xem hoạt ảnh minh họa cách mở kẹp và cắm cáp trong tài liệu [Bắt đầu sử dụng Camera module với Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Cáp dẹt được cắm vào camera module](../../../../../translated_images/vi/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Tháo Grove Base Hat khỏi Pi.

1. Luồn cáp dẹt qua khe camera trên Grove Base Hat. Đảm bảo mặt màu xanh của cáp hướng về phía các cổng analog có nhãn **A0**, **A1** v.v.

    ![Cáp dẹt được luồn qua Grove Base Hat](../../../../../translated_images/vi/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Cắm cáp dẹt vào cổng camera trên Pi. Một lần nữa, kéo kẹp nhựa màu đen lên, cắm cáp vào rồi đẩy kẹp trở lại vị trí. Mặt màu xanh của cáp phải hướng về phía các cổng USB và Ethernet.

    ![Cáp dẹt được kết nối với ổ cắm camera trên Pi](../../../../../translated_images/vi/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Lắp lại Grove Base Hat

## Lập trình camera

Giờ đây, Raspberry Pi có thể được lập trình để sử dụng camera bằng thư viện Python [PiCamera](https://pypi.org/project/picamera/) .

### Nhiệm vụ - bật chế độ camera cũ

Đáng tiếc là khi Raspberry Pi OS Bullseye được phát hành, phần mềm camera đi kèm hệ điều hành đã thay đổi, khiến PiCamera không còn hoạt động theo mặc định. Đang có một phiên bản thay thế tên là PiCamera2, nhưng hiện chưa thể sử dụng.

Hiện tại, bạn có thể chuyển Pi sang chế độ camera cũ để PiCamera hoạt động. Ổ cắm camera cũng bị tắt theo mặc định, nhưng việc bật phần mềm camera cũ sẽ tự động bật ổ cắm này.

1. Bật nguồn Pi và đợi khởi động xong

1. Khởi chạy VS Code trực tiếp trên Pi hoặc kết nối thông qua tiện ích Remote SSH.

1. Chạy các lệnh sau trong terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Thao tác này sẽ bật một cài đặt để kích hoạt phần mềm camera cũ, sau đó khởi động lại Pi để áp dụng cài đặt đó.

1. Đợi Pi khởi động lại, sau đó khởi chạy lại VS Code.

### Nhiệm vụ - lập trình camera

Lập trình thiết bị.

1. Trong terminal, tạo một thư mục mới trong `pi` thư mục chính của người dùng có tên là `fruit-quality-detector`. Tạo một tệp trong thư mục này có tên là `app.py`.

1. Mở thư mục này trong VS Code

1. Để tương tác với camera, bạn có thể sử dụng thư viện Python PiCamera. Cài đặt gói Pip cho thư viện này bằng lệnh sau:

    ```sh
    pip3 install picamera
    ```

1. Thêm đoạn mã sau vào tệp `app.py` của bạn:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Đoạn mã này nhập một số thư viện cần thiết, bao gồm thư viện `PiCamera` .

1. Thêm đoạn mã sau bên dưới để khởi tạo camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Đoạn mã này tạo một đối tượng PiCamera và đặt độ phân giải thành 640x480. Mặc dù có hỗ trợ độ phân giải cao hơn (lên đến 3280x2464), bộ phân loại hình ảnh hoạt động với những hình ảnh nhỏ hơn nhiều (227x227) nên không cần chụp và gửi hình ảnh lớn hơn.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/vi/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Camera cần vài giây để khởi động, vì vậy hãy dùng `time.sleep(2)`

1. Thêm đoạn mã sau bên dưới để chụp ảnh dưới dạng dữ liệu nhị phân:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Đoạn mã này tạo một đối tượng `BytesIO` để lưu trữ dữ liệu nhị phân. Ảnh được đọc từ camera dưới dạng tệp JPEG và lưu vào đối tượng này. Đối tượng có một chỉ báo vị trí để xác định vị trí hiện tại trong dữ liệu, nhờ đó có thể ghi thêm dữ liệu vào cuối nếu cần, vì vậy dòng `image.seek(0)` đưa vị trí này trở về đầu để có thể đọc toàn bộ dữ liệu sau đó.

1. Bên dưới đoạn này, thêm mã sau để lưu ảnh vào tệp:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Đoạn mã này mở một tệp có tên là `image.jpg` để ghi, sau đó đọc toàn bộ dữ liệu từ đối tượng `BytesIO` và ghi dữ liệu đó vào tệp.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Hướng camera vào một vật nào đó rồi chạy đoạn mã này.

1. Một ảnh sẽ được chụp và lưu dưới tên `image.jpg` trong thư mục hiện tại. Bạn sẽ thấy tệp này trong trình khám phá của VS Code. Chọn tệp để xem ảnh. Nếu cần xoay ảnh, hãy cập nhật dòng `camera.rotation = 0` cho phù hợp rồi chụp ảnh lại.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Chương trình camera của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->