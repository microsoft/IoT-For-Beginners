# Giải mã dữ liệu GPS - Phần cứng IoT ảo và Raspberry Pi

Trong phần này của bài học, bạn sẽ giải mã các thông điệp NMEA được Raspberry Pi hoặc Thiết bị IoT ảo đọc từ cảm biến GPS, rồi trích xuất vĩ độ và kinh độ.

## Giải mã dữ liệu GPS

Sau khi đọc dữ liệu NMEA thô từ cổng nối tiếp, bạn có thể giải mã dữ liệu bằng thư viện NMEA mã nguồn mở.

### Nhiệm vụ - giải mã dữ liệu GPS

Lập trình thiết bị để giải mã dữ liệu GPS.

1. Mở `gps-sensor` dự án ứng dụng nếu dự án chưa được mở

1. Cài đặt `pynmea2` gói Pip. Gói này chứa mã để giải mã các thông điệp NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Thêm đoạn mã sau vào phần lệnh nhập trong `app.py` tệp để nhập `pynmea2` mô-đun:

    ```python
    import pynmea2
    ```

1. Thay nội dung của `print_gps_data` hàm bằng đoạn mã sau:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Đoạn mã này sẽ sử dụng thư viện `pynmea2` để phân tích dòng dữ liệu được đọc từ cổng nối tiếp UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Chạy mã. Nếu bạn đang sử dụng thiết bị IoT ảo, hãy đảm bảo ứng dụng CounterFit đang chạy và dữ liệu GPS đang được gửi.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) hoặc trong thư mục [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Chương trình cảm biến GPS có giải mã dữ liệu của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->