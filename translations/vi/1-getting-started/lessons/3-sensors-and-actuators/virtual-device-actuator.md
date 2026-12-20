# Tạo đèn ngủ - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm một đèn LED vào thiết bị IoT ảo và dùng nó để tạo đèn ngủ.

## Phần cứng ảo

Đèn ngủ cần một bộ chấp hành, được tạo trong ứng dụng CounterFit.

Bộ chấp hành là một **LED**. Trong thiết bị IoT thực tế, đó sẽ là một [điốt phát sáng](https://wikipedia.org/wiki/Light-emitting_diode) phát ra ánh sáng khi có dòng điện chạy qua. Đây là một bộ chấp hành kỹ thuật số có 2 trạng thái: bật và tắt. Gửi giá trị 1 sẽ bật đèn LED, còn 0 sẽ tắt đèn.

Logic của đèn ngủ dưới dạng mã giả là:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Thêm bộ chấp hành vào CounterFit

Để dùng đèn LED ảo, bạn cần thêm nó vào ứng dụng CounterFit

#### Nhiệm vụ - thêm bộ chấp hành vào CounterFit

Thêm đèn LED vào ứng dụng CounterFit.

1. Đảm bảo ứng dụng web CounterFit vẫn đang chạy như ở phần trước của bài tập này. Nếu không, hãy khởi động ứng dụng và thêm lại cảm biến ánh sáng.

1. Tạo một đèn LED:

    1. Trong hộp *Tạo bộ chấp hành* trong ngăn *Bộ chấp hành* mở danh sách thả xuống của hộp *Loại bộ chấp hành* và chọn *LED*.

    1. Đặt *Chân* thành *5*

    1. Chọn nút **Thêm** để tạo đèn LED trên Chân 5

    ![Cài đặt đèn LED](../../../../../translated_images/vi/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Đèn LED sẽ được tạo và xuất hiện trong danh sách bộ chấp hành.

    ![Đèn LED đã tạo](../../../../../translated_images/vi/counterfit-led.c0ab02de6d256ad8.webp)

    Sau khi tạo đèn LED, bạn có thể đổi màu bằng *bộ chọn* . Chọn nút **Đặt** để đổi màu sau khi đã chọn màu.

### Lập trình đèn ngủ

Giờ đây có thể lập trình đèn ngủ bằng cảm biến ánh sáng CounterFit và đèn LED.

#### Nhiệm vụ - lập trình đèn ngủ

Lập trình đèn ngủ.

1. Mở dự án đèn ngủ trong VS Code mà bạn đã tạo ở phần trước của bài tập này. Nếu cần, hãy đóng rồi mở lại terminal để đảm bảo terminal đang chạy trong môi trường ảo.

1. Mở `app.py` tệp

1. Thêm đoạn mã sau vào `app.py` tệp để kết nối và nhập một thư viện cần thiết. Hãy thêm đoạn này ở đầu tệp, bên dưới các dòng `import` khác.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Câu lệnh `from counterfit_shims_grove.grove_led import GroveLed` nhập `GroveLed` từ các thư viện Python CounterFit Grove shim. Thư viện này có mã để tương tác với đèn LED được tạo trong ứng dụng CounterFit.

1. Thêm đoạn mã sau sau phần khai báo `light_sensor` để tạo một thực thể của lớp quản lý đèn LED:

    ```python
    led = GroveLed(5)
    ```

    Dòng mã `led = GroveLed(5)` tạo một thực thể của lớp `GroveLed` kết nối với chân **5** - chân CounterFit Grove mà đèn LED được kết nối với.

1. Thêm một kiểm tra bên trong vòng lặp `while` , và trước `time.sleep` để kiểm tra mức ánh sáng và bật hoặc tắt đèn LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Mã này kiểm tra giá trị `light` . Nếu giá trị này nhỏ hơn 300, mã sẽ gọi phương thức `on` của lớp `GroveLed` để gửi giá trị kỹ thuật số 1 đến đèn LED, khiến đèn bật. Nếu giá trị ánh sáng lớn hơn hoặc bằng 300, mã sẽ gọi phương thức `off` , gửi giá trị kỹ thuật số 0 đến đèn LED, khiến đèn tắt.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python của bạn:

    ```sh
    python3 app.py
    ```

    Các giá trị ánh sáng sẽ được xuất ra bảng điều khiển.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Thay đổi *giá trị* hoặc cài đặt *ngẫu nhiên* để thay đổi mức ánh sáng lên trên hoặc xuống dưới 300. Đèn LED sẽ bật và tắt.

![Đèn LED trong ứng dụng CounterFit bật và tắt khi mức ánh sáng thay đổi](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Chương trình đèn ngủ của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->