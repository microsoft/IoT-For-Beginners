# Tạo đèn ngủ - Wio Terminal

Trong phần này của bài học, bạn sẽ thêm một đèn LED vào Wio Terminal và dùng nó để tạo đèn ngủ.

## Phần cứng

Đèn ngủ giờ cần một cơ cấu chấp hành.

Cơ cấu chấp hành là một **LED**, đi-ốt [phát sáng](https://wikipedia.org/wiki/Light-emitting_diode) phát ra ánh sáng khi có dòng điện chạy qua. Đây là một cơ cấu chấp hành kỹ thuật số có 2 trạng thái: bật và tắt. Gửi giá trị 1 sẽ bật LED, còn 0 sẽ tắt LED. Đây là cơ cấu chấp hành Grove bên ngoài và cần được kết nối với Wio Terminal.

Logic của đèn ngủ dưới dạng mã giả là:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Kết nối LED

Đèn LED Grove có dạng mô-đun với nhiều loại LED để bạn chọn màu.

#### Nhiệm vụ - kết nối LED

Kết nối LED.

![Một đèn LED Grove](../../../../../translated_images/vi/grove-led.6c853be93f473cf2.webp)

1. Chọn đèn LED bạn thích nhất rồi cắm hai chân vào hai lỗ trên mô-đun LED.

    LED là đi-ốt phát sáng, còn đi-ốt là thiết bị điện tử chỉ cho dòng điện chạy theo một chiều. Vì vậy, LED cần được nối đúng chiều, nếu không nó sẽ không hoạt động.

    Một chân của LED là chân dương, chân còn lại là chân âm. LED không hoàn toàn tròn và hơi dẹt ở một bên. Bên hơi dẹt là chân âm. Khi nối LED với mô-đun, hãy đảm bảo chân ở phía tròn được nối với ổ cắm được đánh dấu **+** ở mặt ngoài mô-đun, còn chân ở phía dẹt hơn được nối với ổ cắm gần giữa mô-đun.

1. Mô-đun LED có nút xoay cho phép bạn điều chỉnh độ sáng. Trước tiên, hãy vặn nút lên mức tối đa bằng cách dùng tua vít đầu Phillips nhỏ xoay ngược chiều kim đồng hồ hết cỡ.

1. Cắm một đầu cáp Grove vào ổ cắm trên mô-đun LED. Cáp chỉ cắm được theo một chiều.

1. Khi Wio Terminal đã ngắt kết nối khỏi máy tính hoặc nguồn điện khác, hãy cắm đầu còn lại của cáp Grove vào ổ cắm Grove bên phải trên Wio Terminal khi bạn nhìn vào màn hình. Đây là ổ cắm xa nút nguồn nhất.

    > 💁 Ổ cắm Grove bên phải có thể dùng với cảm biến và cơ cấu chấp hành tương tự hoặc kỹ thuật số. Ổ cắm bên trái chỉ dành cho I<sup>2</sup>C và cảm biến, cơ cấu chấp hành kỹ thuật số. I<sup>2</sup>C sẽ được đề cập trong bài học sau.

![Đèn LED Grove được kết nối với ổ cắm bên phải](../../../../../translated_images/vi/wio-led.265a1897e72d7f21.webp)

## Lập trình đèn ngủ

Giờ đây, có thể lập trình đèn ngủ bằng cảm biến ánh sáng tích hợp và đèn LED Grove.

### Nhiệm vụ - lập trình đèn ngủ

Lập trình đèn ngủ.

1. Mở dự án đèn ngủ trong VS Code mà bạn đã tạo ở phần trước của bài tập này

1. Thêm dòng sau vào cuối `setup` hàm:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Dòng này cấu hình chân dùng để giao tiếp với LED qua cổng Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Thêm đoạn mã sau ngay trước `delay` trong hàm loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Đoạn mã này kiểm tra giá trị `light` . Nếu giá trị này nhỏ hơn 300, nó gửi giá trị `HIGH` đến chân `D0` kỹ thuật số. Giá trị này `HIGH` là 1, bật LED. Nếu giá trị ánh sáng lớn hơn hoặc bằng 300, giá trị `LOW` 0 sẽ được gửi đến chân, tắt LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Kết nối lại Wio Terminal với máy tính rồi tải mã mới lên như trước.

1. Kết nối Serial Monitor. Các giá trị ánh sáng sẽ được xuất ra thiết bị đầu cuối.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Che rồi bỏ che cảm biến ánh sáng. Lưu ý LED sẽ sáng khi mức ánh sáng là 300 trở xuống và tắt khi mức ánh sáng lớn hơn 300.

![Đèn LED kết nối với WIO bật và tắt khi mức ánh sáng thay đổi](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Bạn đã lập trình đèn ngủ thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->