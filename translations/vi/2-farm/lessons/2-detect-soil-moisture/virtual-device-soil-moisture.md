# Đo độ ẩm đất - Phần cứng IoT ảo

Trong phần này của bài học, bạn sẽ thêm cảm biến độ ẩm đất điện dung vào thiết bị IoT ảo và đọc giá trị từ cảm biến.

## Phần cứng ảo

Thiết bị IoT ảo sẽ sử dụng cảm biến độ ẩm đất điện dung Grove mô phỏng. Nhờ vậy, bài thực hành này sẽ giống như khi sử dụng Raspberry Pi với cảm biến độ ẩm đất điện dung Grove thực tế.

Trong thiết bị IoT thực tế, cảm biến độ ẩm đất sẽ là cảm biến điện dung đo độ ẩm đất bằng cách phát hiện điện dung của đất, một đặc tính thay đổi theo độ ẩm của đất. Khi độ ẩm đất tăng, điện áp giảm.

Đây là cảm biến analog, vì vậy nó sử dụng ADC 10 bit mô phỏng để báo cáo giá trị từ 1 đến 1.023.

### Thêm cảm biến độ ẩm đất vào CounterFit

Để sử dụng cảm biến độ ẩm đất ảo, bạn cần thêm cảm biến vào ứng dụng CounterFit

#### Nhiệm vụ - Thêm cảm biến độ ẩm đất vào CounterFit

Thêm cảm biến độ ẩm đất vào ứng dụng CounterFit.

1. Tạo một ứng dụng Python mới trên máy tính trong thư mục có tên `soil-moisture-sensor` với một tệp duy nhất có tên `app.py` và một môi trường ảo Python, rồi thêm các gói pip của CounterFit.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo và thiết lập dự án Python CounterFit trong bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Đảm bảo ứng dụng web CounterFit đang chạy

1. Tạo cảm biến độ ẩm đất:

    1. Trong hộp *Tạo cảm biến* ở ngăn *Cảm biến* , mở danh sách thả xuống của hộp *Loại cảm biến* và chọn *Độ ẩm đất*.

    1. Để nguyên *Đơn vị* ở giá trị *NoUnits*

    1. Đảm bảo *Chân* được đặt thành *0*

    1. Chọn nút **Thêm** để tạo cảm biến *Độ ẩm đất* trên Chân 0

    ![Cài đặt cảm biến độ ẩm đất](../../../../../translated_images/vi/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Cảm biến độ ẩm đất sẽ được tạo và xuất hiện trong danh sách cảm biến.

    ![Cảm biến độ ẩm đất đã được tạo](../../../../../translated_images/vi/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Lập trình ứng dụng cảm biến độ ẩm đất

Giờ đây, ứng dụng cảm biến độ ẩm đất có thể được lập trình bằng các cảm biến CounterFit.

### Nhiệm vụ - Lập trình ứng dụng cảm biến độ ẩm đất

Lập trình ứng dụng cảm biến độ ẩm đất.

1. Đảm bảo `soil-moisture-sensor` ứng dụng đang mở trong VS Code

1. Mở tệp `app.py` tệp

1. Thêm đoạn mã sau vào đầu tệp `app.py` để kết nối ứng dụng với CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Thêm đoạn mã sau vào tệp `app.py` để nhập một số thư viện cần thiết:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Câu lệnh `import time` nhập lớp `time` để tương tác với bộ chuyển đổi analog sang digital ảo có thể kết nối với cảm biến CounterFit.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Thêm đoạn mã sau bên dưới để tạo một thể hiện của lớp `ADC` lớp:

    ```python
    adc = ADC()
    ```

1. Thêm một vòng lặp vô hạn để đọc từ ADC này ở chân 0 và ghi kết quả ra bảng điều khiển. Sau đó, vòng lặp có thể tạm dừng 10 giây giữa các lần đọc.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Trong ứng dụng CounterFit, thay đổi giá trị của cảm biến độ ẩm đất mà ứng dụng sẽ đọc. Bạn có thể thực hiện việc này theo một trong hai cách:

    * Nhập một số vào hộp *Giá trị* của cảm biến độ ẩm đất, rồi chọn nút **Đặt** . Số bạn nhập sẽ là giá trị được cảm biến trả về.

    * Đánh dấu vào hộp kiểm *Ngẫu nhiên* và nhập giá trị *Tối thiểu* và *Tối đa* , rồi chọn nút **Đặt** . Mỗi lần cảm biến đọc một giá trị, nó sẽ đọc một số ngẫu nhiên trong khoảng từ *Tối thiểu* đến *Tối đa*.

1. Chạy ứng dụng Python. Bạn sẽ thấy các phép đo độ ẩm đất được ghi vào bảng điều khiển. Thay đổi cài đặt *Giá trị* hoặc *Ngẫu nhiên* để xem giá trị thay đổi.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Chương trình cảm biến độ ẩm đất của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->