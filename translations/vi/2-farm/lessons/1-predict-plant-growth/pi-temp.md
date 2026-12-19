# Đo nhiệt độ - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm một cảm biến nhiệt độ vào Raspberry Pi.

## Phần cứng

Cảm biến bạn sẽ sử dụng là một [cảm biến độ ẩm và nhiệt độ DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), kết hợp 2 cảm biến trong một thiết bị. Loại cảm biến này khá phổ biến; nhiều cảm biến thương mại kết hợp khả năng đo nhiệt độ, độ ẩm và đôi khi cả áp suất khí quyển. Bộ phận cảm biến nhiệt độ là một điện trở nhiệt có hệ số nhiệt độ âm (NTC) , tức là điện trở nhiệt có điện trở giảm khi nhiệt độ tăng.

Đây là cảm biến kỹ thuật số, nên có bộ chuyển đổi ADC tích hợp để tạo tín hiệu kỹ thuật số chứa dữ liệu nhiệt độ và độ ẩm mà bộ vi điều khiển có thể đọc.

### Kết nối cảm biến nhiệt độ

Có thể kết nối cảm biến nhiệt độ Grove với Raspberry Pi.

#### Nhiệm vụ

Kết nối cảm biến nhiệt độ

![Một cảm biến nhiệt độ Grove](../../../../../translated_images/vi/grove-dht11.07f8eafceee17004.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến độ ẩm và nhiệt độ. Cáp chỉ cắm vừa theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm kỹ thuật số có nhãn **D5** trên Grove Base hat gắn với Pi. Đây là ổ cắm thứ hai từ bên trái, nằm trên hàng ổ cắm cạnh các chân GPIO.

![Cảm biến nhiệt độ Grove được kết nối với ổ cắm A0](../../../../../translated_images/vi/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Lập trình cảm biến nhiệt độ

Bây giờ có thể lập trình thiết bị để sử dụng cảm biến nhiệt độ đã kết nối.

### Nhiệm vụ

Lập trình thiết bị.

1. Bật nguồn Pi và chờ khởi động

1. Mở VS Code trực tiếp trên Pi hoặc kết nối thông qua tiện ích mở rộng Remote SSH.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn thiết lập và khởi chạy VS Code ở bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Trong terminal, tạo một thư mục mới trong `pi` thư mục chính của người dùng có tên `temperature-sensor`. Tạo một tệp trong thư mục này có tên `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Mở thư mục này trong VS Code

1. Để sử dụng cảm biến nhiệt độ và độ ẩm, cần cài đặt thêm một gói Pip. Trong Terminal của VS Code, chạy lệnh sau để cài gói Pip này trên Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Thêm đoạn mã sau vào tệp `app.py` để nhập các thư viện cần thiết:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Lệnh `from seeed_dht import DHT` nhập `DHT` lớp cảm biến để tương tác với cảm biến nhiệt độ Grove từ mô-đun `seeed_dht` .

1. Thêm đoạn mã sau vào bên dưới đoạn mã trên để tạo một thực thể của lớp quản lý cảm biến nhiệt độ:

    ```python
    sensor = DHT("11", 5)
    ```

    Thao tác này khai báo một thực thể của lớp `DHT` quản lý cảm biến **D**igital **H**umidity và **T**emperature. Tham số đầu tiên cho biết cảm biến đang dùng là loại *DHT11* - thư viện bạn đang sử dụng hỗ trợ các biến thể khác của cảm biến này. Tham số thứ hai cho biết cảm biến được kết nối với cổng kỹ thuật số `D5` trên Grove base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Thêm một vòng lặp vô hạn bên dưới đoạn mã trên để đọc giá trị cảm biến nhiệt độ và in ra bảng điều khiển:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Lệnh gọi `sensor.read()` trả về một tuple gồm độ ẩm và nhiệt độ. Bạn chỉ cần giá trị nhiệt độ nên có thể bỏ qua độ ẩm. Sau đó, giá trị nhiệt độ được in ra bảng điều khiển.

1. Thêm một khoảng nghỉ ngắn mười giây vào cuối `loop` vì không cần kiểm tra nhiệt độ liên tục. Khoảng nghỉ giúp giảm mức tiêu thụ điện năng của thiết bị.

    ```python
    time.sleep(10)
    ```

1. Trong Terminal của VS Code, chạy lệnh sau để chạy ứng dụng Python:

    ```sh
    python3 app.py
    ```

    Bạn sẽ thấy các giá trị nhiệt độ được in ra bảng điều khiển. Hãy dùng vật gì đó làm ấm cảm biến, chẳng hạn đặt ngón tay cái lên cảm biến hoặc dùng quạt, để xem các giá trị thay đổi:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Chương trình cảm biến nhiệt độ của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->