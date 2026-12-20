# Đo độ ẩm đất - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm cảm biến độ ẩm đất điện dung vào Raspberry Pi và đọc các giá trị từ cảm biến.

## Phần cứng

Raspberry Pi cần một cảm biến độ ẩm đất điện dung.

Cảm biến bạn sẽ sử dụng là một [Cảm biến độ ẩm đất điện dung](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), đo độ ẩm đất bằng cách phát hiện điện dung của đất, một đặc tính thay đổi khi độ ẩm đất thay đổi. Khi độ ẩm đất tăng, điện áp giảm.

Đây là cảm biến analog, vì vậy nó sử dụng chân analog và ADC 10 bit trong Grove Base Hat trên Pi để chuyển đổi điện áp thành tín hiệu số từ 1-1.023. Sau đó, tín hiệu này được gửi qua I<sup>2</sup>C qua các chân GPIO trên Pi.

### Kết nối cảm biến độ ẩm đất

Có thể kết nối cảm biến độ ẩm đất Grove với Raspberry Pi.

#### Bài tập - kết nối cảm biến độ ẩm đất

Kết nối cảm biến độ ẩm đất.

![Một cảm biến độ ẩm đất Grove](../../../../../translated_images/vi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến độ ẩm đất. Cáp chỉ có thể cắm theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm analog có ký hiệu **A0** trên Grove Base Hat gắn với Pi. Đây là ổ cắm thứ hai từ bên phải, trên hàng ổ cắm cạnh các chân GPIO.

![Cảm biến độ ẩm đất Grove được kết nối với ổ cắm A0](../../../../../translated_images/vi/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Cắm cảm biến độ ẩm đất vào đất. Cảm biến có 'vạch vị trí tối đa' - một vạch trắng chạy ngang cảm biến. Cắm cảm biến đến vạch này nhưng không vượt quá vạch.

![Cảm biến độ ẩm đất Grove cắm trong đất](../../../../../translated_images/vi/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Lập trình cảm biến độ ẩm đất

Giờ đây, Raspberry Pi có thể được lập trình để sử dụng cảm biến độ ẩm đất đã kết nối.

### Bài tập - lập trình cảm biến độ ẩm đất

Lập trình thiết bị.

1. Bật nguồn Pi và chờ khởi động

1. Khởi chạy VS Code trực tiếp trên Pi hoặc kết nối qua tiện ích mở rộng Remote SSH.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn thiết lập và khởi chạy VS Code trong bài học 1 về nightlight nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Từ terminal, tạo một thư mục mới trong `pi` thư mục home của người dùng có tên `soil-moisture-sensor`. Tạo một tệp trong thư mục này có tên `app.py`.

1. Mở thư mục này trong VS Code

1. Thêm đoạn mã sau vào tệp `app.py` để nhập một số thư viện cần thiết:

    ```python
    import time
    from grove.adc import ADC
    ```

    Lệnh `import time` nhập `time` mô-đun sẽ được sử dụng sau trong bài tập này.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Thêm đoạn mã sau bên dưới để tạo một thực thể của lớp `ADC` :

    ```python
    adc = ADC()
    ```

1. Thêm một vòng lặp vô hạn để đọc dữ liệu từ ADC này trên chân A0 và ghi kết quả ra bảng điều khiển. Sau đó, vòng lặp có thể tạm dừng 10 giây giữa các lần đọc.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Chạy ứng dụng Python. Bạn sẽ thấy các phép đo độ ẩm đất được ghi ra bảng điều khiển. Thêm nước vào đất hoặc rút cảm biến khỏi đất rồi xem giá trị thay đổi.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Trong kết quả ví dụ ở trên, bạn có thể thấy điện áp giảm khi thêm nước.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Chương trình cảm biến độ ẩm đất của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->