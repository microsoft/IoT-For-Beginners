# Đọc dữ liệu GPS - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm cảm biến GPS vào thiết bị IoT ảo và đọc các giá trị từ cảm biến.

## Phần cứng ảo

Thiết bị IoT ảo sẽ sử dụng một cảm biến GPS mô phỏng, có thể truy cập qua UART bằng cổng nối tiếp.

Cảm biến GPS vật lý có một ăng-ten để thu sóng vô tuyến từ các vệ tinh GPS và chuyển tín hiệu GPS thành dữ liệu GPS. Phiên bản ảo mô phỏng hoạt động này bằng cách cho phép bạn đặt vĩ độ và kinh độ, gửi câu NMEA thô hoặc tải lên một tệp GPX chứa nhiều vị trí có thể được trả về lần lượt.

> 🎓 Các câu NMEA sẽ được trình bày ở phần sau của bài học này

### Thêm cảm biến vào CounterFit

Để sử dụng cảm biến GPS ảo, bạn cần thêm cảm biến vào ứng dụng CounterFit

#### Nhiệm vụ - thêm cảm biến vào CounterFit

Thêm cảm biến GPS vào ứng dụng CounterFit.

1. Tạo một ứng dụng Python mới trên máy tính của bạn trong thư mục có tên `gps-sensor` với một tệp duy nhất có tên `app.py` và môi trường ảo Python, rồi thêm các gói pip của CounterFit.

    > ⚠️ Nếu cần, bạn có thể xem [hướng dẫn tạo và thiết lập dự án Python CounterFit trong bài học 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Cài đặt thêm một gói Pip để cài shim CounterFit có thể giao tiếp với các cảm biến dựa trên UART qua kết nối nối tiếp. Hãy đảm bảo bạn cài đặt gói này từ một cửa sổ dòng lệnh khi môi trường ảo đã được kích hoạt.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Đảm bảo ứng dụng web CounterFit đang chạy

1. Tạo cảm biến GPS:

    1. Trong hộp *Tạo cảm biến* ở ngăn *Cảm biến* mở danh sách thả xuống của hộp *Loại cảm biến* và chọn *UART GPS*.

    1. Để nguyên *Cổng* ở giá trị */dev/ttyAMA0*

    1. Chọn nút **Thêm** để tạo cảm biến GPS trên cổng `/dev/ttyAMA0`

    ![Cài đặt cảm biến GPS](../../../../../translated_images/vi/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Cảm biến GPS sẽ được tạo và xuất hiện trong danh sách cảm biến.

    ![Cảm biến GPS đã được tạo](../../../../../translated_images/vi/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Lập trình cảm biến GPS

Giờ đây, thiết bị IoT ảo có thể được lập trình để sử dụng cảm biến GPS ảo.

### Nhiệm vụ - lập trình cảm biến GPS

Lập trình ứng dụng cảm biến GPS.

1. Đảm bảo `gps-sensor` ứng dụng đang mở trong VS Code

1. Mở tệp `app.py` tệp

1. Thêm đoạn mã sau vào đầu `app.py` để kết nối ứng dụng với CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Thêm đoạn mã sau bên dưới để nhập một số thư viện cần thiết, bao gồm thư viện cho cổng nối tiếp CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Đoạn mã này nhập mô-đun `serial` từ gói `counterfit_shims_serial` Pip. Sau đó, nó kết nối với cổng nối tiếp `/dev/ttyAMA0` - đây là địa chỉ của cổng nối tiếp mà cảm biến GPS ảo sử dụng cho cổng UART.

1. Thêm đoạn mã sau bên dưới để đọc dữ liệu từ cổng nối tiếp và in các giá trị ra bảng điều khiển:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Một hàm có tên `print_gps_data` được định nghĩa để in ra bảng điều khiển dòng được truyền vào hàm.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Chạy đoạn mã này, đảm bảo bạn dùng một cửa sổ dòng lệnh khác với cửa sổ đang chạy ứng dụng CounterFit để ứng dụng CounterFit tiếp tục hoạt động.

1. Trong ứng dụng CounterFit, thay đổi giá trị của cảm biến GPS. Bạn có thể thực hiện theo một trong những cách sau:

    * Đặt **Nguồn** thành `Lat/Lon`, rồi đặt rõ vĩ độ, kinh độ và số vệ tinh được dùng để xác định vị trí GPS. Giá trị này chỉ được gửi một lần, vì vậy hãy đánh dấu vào hộp **Lặp lại** để dữ liệu được gửi lặp lại mỗi giây.

      ![Cảm biến GPS với tùy chọn vĩ độ, kinh độ được chọn](../../../../../translated_images/vi/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Đặt **Nguồn** thành `NMEA` và thêm một số câu NMEA vào hộp văn bản. Tất cả các giá trị này sẽ được gửi, với độ trễ 1 giây trước mỗi câu GGA mới (xác định vị trí) có thể được đọc.

      ![Cảm biến GPS được thiết lập bằng các câu NMEA](../../../../../translated_images/vi/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Bạn có thể dùng một công cụ như [nmeagen.org](https://www.nmeagen.org) để tạo các câu này bằng cách vẽ trên bản đồ. Các giá trị này chỉ được gửi một lần, vì vậy hãy đánh dấu vào hộp **Lặp lại** để dữ liệu được gửi lại một giây sau khi gửi xong toàn bộ.

    * Đặt **Nguồn** thành tệp GPX, rồi tải lên một tệp GPX chứa các vị trí trên lộ trình. Bạn có thể tải tệp GPX từ một số trang web lập bản đồ và đi bộ đường dài phổ biến, chẳng hạn như [AllTrails](https://www.alltrails.com/). Các tệp này chứa nhiều vị trí GPS tạo thành một tuyến đường và cảm biến GPS sẽ trả về từng vị trí mới cách nhau 1 giây.

      ![Cảm biến GPS được thiết lập bằng tệp GPX](../../../../../translated_images/vi/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Các giá trị này chỉ được gửi một lần, vì vậy hãy đánh dấu vào hộp **Lặp lại** để dữ liệu được gửi lại một giây sau khi gửi xong toàn bộ.

    Sau khi định cấu hình cài đặt GPS, hãy chọn nút **Đặt** để áp dụng các giá trị này cho cảm biến.

1. Bạn sẽ thấy đầu ra thô từ cảm biến GPS, tương tự như sau:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Chương trình cảm biến GPS của bạn đã chạy thành công!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->