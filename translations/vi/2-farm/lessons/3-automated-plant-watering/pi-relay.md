# Điều khiển rơ-le - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm một rơ-le vào Raspberry Pi cùng với cảm biến độ ẩm đất, rồi điều khiển rơ-le dựa trên mức độ ẩm của đất.

## Phần cứng

Raspberry Pi cần có một rơ-le.

Rơ-le bạn sẽ sử dụng là [rơ-le Grove](https://www.seeedstudio.com/Grove-Relay.html), một rơ-le thường mở (nghĩa là mạch đầu ra mở hoặc bị ngắt kết nối khi không có tín hiệu gửi đến rơ-le) có thể xử lý mạch đầu ra lên đến 250 V và 10 A.

Đây là một bộ truyền động kỹ thuật số, vì vậy nó kết nối với một chân kỹ thuật số trên Grove Base Hat.

### Kết nối rơ-le

Có thể kết nối rơ-le Grove với Raspberry Pi.

#### Nhiệm vụ

Kết nối rơ-le.

![Một rơ-le Grove](../../../../../translated_images/vi/grove-relay.d426958ca210fbd0.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên rơ-le. Cáp chỉ cắm vừa theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm kỹ thuật số có nhãn **D5** trên Grove Base Hat được gắn vào Pi. Đây là ổ cắm thứ hai từ bên trái, trên hàng ổ cắm cạnh các chân GPIO. Để cảm biến độ ẩm đất kết nối với ổ cắm **A0** .

![Rơ-le Grove được kết nối với ổ cắm D5, còn cảm biến độ ẩm đất được kết nối với ổ cắm A0](../../../../../translated_images/vi/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Cắm cảm biến độ ẩm đất vào đất nếu bạn chưa cắm cảm biến từ bài học trước.

## Lập trình rơ-le

Giờ đây, Raspberry Pi có thể được lập trình để sử dụng rơ-le đã kết nối.

### Nhiệm vụ

Lập trình thiết bị.

1. Bật nguồn Pi và đợi khởi động

1. Mở `soil-moisture-sensor` dự án từ bài học trước trong VS Code nếu dự án chưa được mở. Bạn sẽ bổ sung vào dự án này.

1. Thêm đoạn mã sau vào `app.py` tệp, bên dưới các lệnh nhập hiện có:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Câu lệnh này nhập `GroveRelay` từ các thư viện Grove Python để giao tiếp với rơ-le Grove.

1. Thêm đoạn mã sau bên dưới phần khai báo của `ADC` lớp để tạo một đối tượng `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Thao tác này tạo một rơ-le bằng chân **D5**, , chân kỹ thuật số mà bạn đã kết nối rơ-le vào.

1. Để kiểm tra rơ-le có hoạt động hay không, hãy thêm đoạn mã sau vào `while True:` vòng lặp:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Đoạn mã bật rơ-le, đợi 0,5 giây rồi tắt rơ-le.

1. Chạy ứng dụng Python. Rơ-le sẽ bật rồi tắt sau mỗi 10 giây, với khoảng nghỉ nửa giây giữa lúc bật và tắt. Bạn sẽ nghe thấy tiếng rơ-le bật rồi tắt. Đèn LED trên bo mạch Grove sẽ sáng khi rơ-le bật, sau đó tắt khi rơ-le tắt.

    ![Rơ-le bật và tắt](../../../../../images/relay-turn-on-off.gif)

## Điều khiển rơ-le bằng độ ẩm đất

Giờ đây rơ-le đã hoạt động, bạn có thể điều khiển rơ-le dựa trên kết quả đo độ ẩm đất.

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

    Đoạn mã này kiểm tra mức độ ẩm đất từ cảm biến độ ẩm đất. Nếu mức này lớn hơn 450, rơ-le sẽ bật và sẽ tắt khi mức này giảm xuống dưới 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Chạy ứng dụng Python. Bạn sẽ thấy rơ-le bật hoặc tắt tùy theo mức độ ẩm đất. Hãy thử với đất khô, sau đó tưới thêm nước.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Chúc mừng, chương trình dùng cảm biến độ ẩm đất để điều khiển rơ-le của bạn đã hoạt động thành công!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->