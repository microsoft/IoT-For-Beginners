# Đọc dữ liệu GPS - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm cảm biến GPS vào Raspberry Pi và đọc dữ liệu từ cảm biến.

## Phần cứng

Raspberry Pi cần một cảm biến GPS.

Cảm biến bạn sẽ sử dụng là [cảm biến Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Cảm biến này có thể kết nối với nhiều hệ thống GPS để xác định vị trí nhanh và chính xác. Cảm biến gồm 2 phần: bộ phận điện tử chính và một ăng-ten ngoài được nối bằng dây mảnh để thu sóng vô tuyến từ vệ tinh.

Đây là cảm biến UART, vì vậy nó gửi dữ liệu GPS qua UART.

## Kết nối cảm biến GPS

Có thể kết nối cảm biến GPS Grove với Raspberry Pi.

### Nhiệm vụ - kết nối cảm biến GPS

Kết nối cảm biến GPS.

![Cảm biến GPS Grove](../../../../../translated_images/vi/grove-gps-sensor.247943bf69b03f0d.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên cảm biến GPS. Cáp chỉ có thể cắm theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm UART có nhãn **UART** trên Grove Base hat gắn với Pi. Ổ cắm này nằm ở hàng giữa, phía gần khe cắm thẻ SD nhất, đối diện với đầu có các cổng USB và ổ cắm Ethernet.

    ![Cảm biến GPS Grove được kết nối với ổ cắm UART](../../../../../translated_images/vi/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Đặt cảm biến GPS sao cho ăng-ten đi kèm hướng lên trời, lý tưởng nhất là cạnh cửa sổ đang mở hoặc ở ngoài trời. Tín hiệu sẽ rõ hơn nếu không có vật cản trước ăng-ten.

## Lập trình cảm biến GPS

Giờ đây có thể lập trình Raspberry Pi để sử dụng cảm biến GPS đã kết nối.

### Nhiệm vụ - lập trình cảm biến GPS

Lập trình thiết bị.

1. Bật nguồn Pi và đợi khởi động

1. Cảm biến GPS có 2 đèn LED: đèn LED xanh dương nhấp nháy khi dữ liệu được truyền và đèn LED xanh lá nhấp nháy mỗi giây khi nhận dữ liệu từ vệ tinh. Hãy đảm bảo đèn LED xanh dương nhấp nháy khi bạn bật nguồn Pi. Sau vài phút, đèn LED xanh lá sẽ nhấp nháy; nếu không, bạn có thể cần đổi vị trí ăng-ten.

1. Khởi chạy VS Code trực tiếp trên Pi hoặc kết nối thông qua tiện ích Remote SSH.

    > ⚠️ Bạn có thể xem [hướng dẫn thiết lập và khởi chạy VS Code trong bài học 1 nếu cần](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Trên các phiên bản Raspberry Pi mới hơn có hỗ trợ Bluetooth, cổng nối tiếp dùng cho Bluetooth sẽ xung đột với cổng dùng cho Grove UART. Để khắc phục, hãy làm như sau:

    1. Trong terminal của VS Code, chỉnh sửa `/boot/config.txt` tệp bằng `nano`, một trình soạn thảo văn bản tích hợp trong terminal, bằng lệnh sau:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Không thể chỉnh sửa tệp này bằng VS Code vì bạn cần chỉnh sửa bằng `sudo` quyền hạn, tức là quyền nâng cao. VS Code không chạy với quyền này.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Bạn có thể dán bằng các phím tắt thông thường trên thiết bị của mình (`Ctrl+v` trên Windows, Linux hoặc Raspberry Pi OS, `Cmd+v` trên macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Tệp này có một số cặp khóa/giá trị được phân tách bằng dấu cách. Hãy xóa mọi cặp khóa/giá trị có khóa `console`. Có thể chúng sẽ trông giống như sau:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Bạn có thể di chuyển đến các mục này bằng các phím mũi tên, sau đó xóa bằng phím `del` hoặc `backspace` thông thường.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Phiên bản mới sẽ là:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Làm theo các bước ở trên để lưu tệp này và thoát nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Trong terminal, tạo một thư mục mới trong `pi` thư mục chính của người dùng có tên `gps-sensor`. Tạo một tệp trong thư mục này có tên `app.py`.

1. Mở thư mục này trong VS Code

1. Mô-đun GPS gửi dữ liệu UART qua cổng nối tiếp. Cài đặt gói `pyserial` Pip để giao tiếp với cổng nối tiếp từ mã Python của bạn:

    ```sh
    pip3 install pyserial
    ```

1. Thêm mã sau vào tệp `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Mã này nhập mô-đun `serial` từ gói `pyserial` Pip. Sau đó, mã kết nối với `/dev/ttyAMA0` cổng nối tiếp - đây là địa chỉ của cổng nối tiếp mà Grove Pi Base Hat sử dụng cho cổng UART. Tiếp theo, mã xóa mọi dữ liệu hiện có khỏi kết nối nối tiếp này.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Chạy mã này. Bạn sẽ thấy dữ liệu thô đầu ra từ cảm biến GPS, tương tự như sau:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Nếu gặp một trong các lỗi sau khi dừng rồi khởi động lại mã, hãy thêm một khối `try - except` vào vòng lặp while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Chương trình cảm biến GPS của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->