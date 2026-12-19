# Điều khiển rơ-le - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm một rơ-le vào thiết bị IoT ảo bên cạnh cảm biến độ ẩm đất, rồi điều khiển rơ-le dựa trên mức độ ẩm đất.

## Phần cứng ảo

Thiết bị IoT ảo sẽ sử dụng một rơ-le Grove mô phỏng. Nhờ vậy, bài thực hành này hoạt động giống như khi sử dụng Raspberry Pi với rơ-le Grove vật lý.

Trong một thiết bị IoT vật lý, rơ-le sẽ là loại thường mở (nghĩa là mạch đầu ra sẽ mở, hay bị ngắt kết nối, khi không có tín hiệu gửi đến rơ-le). Một rơ-le như vậy có thể chịu được mạch đầu ra lên đến 250V và 10A.

### Thêm rơ-le vào CounterFit

Để sử dụng rơ-le ảo, bạn cần thêm rơ-le vào ứng dụng CounterFit

#### Nhiệm vụ

Thêm rơ-le vào ứng dụng CounterFit.

1. Mở `soil-moisture-sensor` dự án từ bài học trước trong VS Code nếu dự án chưa được mở. Bạn sẽ bổ sung vào dự án này.

1. Đảm bảo ứng dụng web CounterFit đang chạy

1. Tạo một rơ-le:

    1. Trong hộp *Tạo bộ chấp hành* thuộc ngăn *Bộ chấp hành* hãy mở danh sách thả xuống của hộp *Loại bộ chấp hành* và chọn *Rơ-le*.

    1. Đặt *Chân* thành *5*

    1. Chọn nút **Thêm** để tạo rơ-le trên Chân 5

    ![Cài đặt rơ-le](../../../../../translated_images/vi/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Rơ-le sẽ được tạo và xuất hiện trong danh sách bộ chấp hành.

    ![Rơ-le đã được tạo](../../../../../translated_images/vi/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Lập trình rơ-le

Giờ đây, ứng dụng cảm biến độ ẩm đất có thể được lập trình để sử dụng rơ-le ảo.

### Nhiệm vụ

Lập trình thiết bị ảo.

1. Mở `soil-moisture-sensor` dự án từ bài học trước trong VS Code nếu dự án chưa được mở. Bạn sẽ bổ sung vào dự án này.

1. Thêm đoạn mã sau vào tệp `app.py` bên dưới các câu lệnh import hiện có:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Câu lệnh này nhập `GroveRelay` từ các thư viện shim Grove Python để tương tác với rơ-le Grove ảo.

1. Thêm đoạn mã sau bên dưới phần khai báo của `ADC` lớp để tạo một phiên bản `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Lệnh này tạo một rơ-le bằng chân **5**, — chân bạn đã kết nối rơ-le vào.

1. Để kiểm tra rơ-le có hoạt động hay không, hãy thêm đoạn mã sau vào `while True:` vòng lặp:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Đoạn mã bật rơ-le, chờ 0,5 giây rồi tắt rơ-le.

1. Chạy ứng dụng Python. Rơ-le sẽ bật và tắt sau mỗi 10 giây, với độ trễ nửa giây giữa lúc bật và lúc tắt. Bạn sẽ thấy rơ-le ảo trong ứng dụng CounterFit đóng và mở khi rơ-le bật và tắt.

    ![Rơ-le ảo bật và tắt](../../../../../images/virtual-relay-turn-on-off.gif)

## Điều khiển rơ-le bằng độ ẩm đất

Giờ đây rơ-le đã hoạt động, bạn có thể điều khiển rơ-le dựa trên các chỉ số độ ẩm đất.

### Nhiệm vụ

Điều khiển rơ-le.

1. Xóa 3 dòng mã bạn đã thêm để kiểm tra rơ-le. Thay chúng bằng đoạn mã sau:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Đoạn mã này kiểm tra mức độ ẩm đất từ cảm biến độ ẩm đất. Nếu mức này cao hơn 450, rơ-le sẽ bật; nếu thấp hơn 450, rơ-le sẽ tắt.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Chạy ứng dụng Python. Bạn sẽ thấy rơ-le bật hoặc tắt tùy theo mức độ ẩm đất. Thay đổi cài đặt *Giá trị* hoặc *Ngẫu nhiên* của cảm biến độ ẩm đất để xem giá trị thay đổi.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Chương trình điều khiển rơ-le bằng cảm biến độ ẩm đất ảo của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->