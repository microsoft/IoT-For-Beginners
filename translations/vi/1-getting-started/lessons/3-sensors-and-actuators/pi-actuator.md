# Tạo đèn ngủ - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm một đèn LED vào Raspberry Pi và dùng nó để tạo đèn ngủ.

## Phần cứng

Đèn ngủ hiện cần có một cơ cấu chấp hành.

Cơ cấu chấp hành là một **LED**, điốt [điốt phát sáng](https://wikipedia.org/wiki/Light-emitting_diode) phát ra ánh sáng khi có dòng điện chạy qua. Đây là một cơ cấu chấp hành kỹ thuật số có 2 trạng thái: bật và tắt. Gửi giá trị 1 sẽ bật LED, còn 0 sẽ tắt LED. LED là một cơ cấu chấp hành Grove bên ngoài và cần được kết nối với Grove Base hat trên Raspberry Pi.

Logic của đèn ngủ dưới dạng mã giả là:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Kết nối LED

LED Grove là một mô-đun có nhiều loại LED để bạn chọn màu.

#### Nhiệm vụ - kết nối LED

Kết nối LED.

![Một đèn LED Grove](../../../../../translated_images/vi/grove-led.6c853be93f473cf2.webp)

1. Chọn đèn LED bạn thích nhất và cắm hai chân vào hai lỗ trên mô-đun LED.

    LED là điốt phát sáng, còn điốt là thiết bị điện tử chỉ cho dòng điện chạy theo một chiều. Điều này có nghĩa là LED cần được kết nối đúng chiều, nếu không nó sẽ không hoạt động.

    Một chân của LED là chân dương, chân còn lại là chân âm. LED không hoàn toàn tròn và hơi dẹt ở một bên. Bên hơi dẹt là chân âm. Khi kết nối LED với mô-đun, hãy đảm bảo chân ở phía tròn được nối với ổ cắm được đánh dấu **+** ở phía ngoài mô-đun, còn phía dẹt được nối với ổ cắm gần giữa mô-đun hơn.

1. Mô-đun LED có nút xoay cho phép bạn điều khiển độ sáng. Trước tiên, hãy vặn nút hết cỡ bằng cách xoay ngược chiều kim đồng hồ đến hết mức bằng một tua vít đầu Phillips nhỏ.

1. Cắm một đầu cáp Grove vào ổ cắm trên mô-đun LED. Cáp chỉ có thể cắm theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm kỹ thuật số được đánh dấu **D5** trên Grove Base hat gắn với Pi. Đây là ổ cắm thứ hai từ bên trái, nằm trên hàng ổ cắm cạnh các chân GPIO.

![Đèn LED Grove được kết nối với ổ cắm D5](../../../../../translated_images/vi/pi-led.97f1d474981dc35d.webp)

## Lập trình đèn ngủ

Giờ đây có thể lập trình đèn ngủ bằng cảm biến ánh sáng Grove và đèn LED Grove.

### Nhiệm vụ - lập trình đèn ngủ

Lập trình đèn ngủ.

1. Bật nguồn Pi và chờ khởi động

1. Mở dự án đèn ngủ trong VS Code mà bạn đã tạo ở phần trước của bài tập này, chạy trực tiếp trên Pi hoặc kết nối bằng tiện ích mở rộng Remote SSH.

1. Thêm đoạn mã sau vào tệp `app.py` để kết nối và nhập một thư viện cần thiết. Hãy thêm đoạn mã này ở đầu tệp, bên dưới các dòng `import` khác.

    ```python
    from grove.grove_led import GroveLed
    ```

    Câu lệnh `from grove.grove_led import GroveLed` nhập `GroveLed` từ các thư viện Python của Grove. Thư viện này có mã để tương tác với đèn LED Grove.

1. Thêm đoạn mã sau sau khai báo `light_sensor` để tạo một thực thể của lớp điều khiển đèn LED:

    ```python
    led = GroveLed(5)
    ```

    Dòng `led = GroveLed(5)` tạo một thực thể của lớp `GroveLed` được kết nối với chân **D5** - chân Grove kỹ thuật số mà đèn LED được kết nối vào.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Thêm một kiểm tra bên trong vòng lặp `while` và trước `time.sleep` để kiểm tra mức ánh sáng và bật hoặc tắt đèn LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Đoạn mã này kiểm tra giá trị `light` . Nếu giá trị nhỏ hơn 300, đoạn mã gọi phương thức `on` của lớp `GroveLed` , gửi giá trị kỹ thuật số 1 đến đèn LED để bật đèn. Nếu giá trị ánh sáng lớn hơn hoặc bằng 300, đoạn mã gọi phương thức `off` , gửi giá trị kỹ thuật số 0 đến đèn LED để tắt đèn.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python của bạn:

    ```sh
    python3 app.py
    ```

    Các giá trị ánh sáng sẽ được xuất ra bảng điều khiển.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Che và mở cảm biến ánh sáng. Hãy chú ý rằng đèn LED sẽ sáng khi mức ánh sáng là 300 trở xuống và tắt khi mức ánh sáng lớn hơn 300.

    > 💁 Nếu đèn LED không bật, hãy đảm bảo đèn được kết nối đúng chiều và nút xoay được đặt ở mức bật tối đa.

![Đèn LED kết nối với Pi bật và tắt khi mức ánh sáng thay đổi](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Bạn có thể tìm thấy mã này trong [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) thư mục.

😀 Chương trình đèn ngủ của bạn đã chạy thành công!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->