# Hướng dẫn khắc phục sự cố

Hướng dẫn này giúp bạn giải quyết các vấn đề thường gặp khi sử dụng chương trình học IoT for Beginners. Các sự cố được sắp xếp theo danh mục để dễ tra cứu.

## Mục lục

- [Sự cố cài đặt](#installation-issues)
  - [Cài đặt Python](#python-installation)
  - [VS Code và tiện ích mở rộng](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Thư viện Grove](#grove-libraries)
- [Sự cố phần cứng](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Thiết bị ảo (CounterFit)](#virtual-device-counterfit)
- [Sự cố kết nối](#connectivity-issues)
  - [Kết nối WiFi](#wifi-connection)
  - [Dịch vụ đám mây](#cloud-services)
  - [MQTT](#mqtt)
- [Sự cố cảm biến và cơ cấu chấp hành](#sensor-and-actuator-issues)
  - [Cảm biến Grove](#grove-sensors)
  - [Camera](#camera)
  - [Micrô và loa](#microphone-and-speaker)
- [Sự cố môi trường phát triển](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Môi trường ảo Python](#python-virtual-environments)
  - [Phần phụ thuộc](#dependencies)
- [Sự cố hiệu năng](#performance-issues)
- [Thông báo lỗi thường gặp](#common-error-messages)
- [Nhận trợ giúp](#getting-help)

---

## Sự cố cài đặt

### Cài đặt Python

#### Vấn đề: Phiên bản Python quá cũ
**Lỗi:** `Python 3.6 or higher is required`

**Giải pháp:**
1. Tải phiên bản Python 3 mới nhất từ [python.org](https://www.python.org/downloads/)
2. Trong khi cài đặt trên Windows, hãy chọn "Add Python to PATH"
3. Xác minh cài đặt:
   ```bash
   python3 --version
   ```

#### Vấn đề: Nhiều phiên bản Python gây xung đột
**Triệu chứng:** Chạy sai phiên bản Python, gói được cài đặt vào sai vị trí

**Giải pháp:**
- **Windows:** Dùng `py -3` thay cho `python` để gọi rõ ràng Python 3
- **macOS/Linux:** Dùng `python3` thay cho `python`
- Luôn tạo và sử dụng môi trường ảo cho các dự án

#### Vấn đề: Không tìm thấy lệnh pip
**Lỗi:** `'pip' is not recognized as an internal or external command`

**Giải pháp:**
1. Thử `pip3` thay cho `pip`
2. Hoặc dùng `python -m pip` hoặc `python3 -m pip`
3. Đảm bảo Python đã được thêm vào PATH (cài đặt lại Python và chọn tùy chọn này)

### VS Code và tiện ích mở rộng

#### Vấn đề: Tiện ích mở rộng Pylance không hoạt động
**Triệu chứng:** Không có IntelliSense, tính năng hoàn tất mã hoặc kiểm tra kiểu cho Python

**Giải pháp:**
1. Mở Bảng lệnh của VS Code (`Ctrl+Shift+P` hoặc `Cmd+Shift+P`)
2. Chạy "Python: Select Interpreter"
3. Chọn trình thông dịch Python phù hợp (môi trường ảo nếu đang sử dụng)
4. Tải lại cửa sổ VS Code

#### Vấn đề: VS Code không phát hiện môi trường ảo
**Triệu chứng:** Đã chọn sai trình thông dịch Python

**Giải pháp:**
1. Đảm bảo bạn đã kích hoạt môi trường ảo trong terminal
2. Mở Bảng lệnh và chạy "Python: Select Interpreter"
3. Chọn trình thông dịch trong thư mục `.venv` folder
4. Kiểm tra thanh trạng thái (góc dưới bên trái) để xác nhận phiên bản Python chính xác đang hiển thị

### PlatformIO (Wio Terminal)

#### Vấn đề: Cài đặt PlatformIO thất bại
**Lỗi:** Nhiều lỗi khác nhau trong khi cài đặt PlatformIO

**Giải pháp:**
1. Đảm bảo VS Code đã được cập nhật
2. Cài tiện ích mở rộng C/C++ trước
3. Khởi động lại VS Code sau khi cài PlatformIO
4. Kiểm tra kết nối Internet (PlatformIO tải xuống các tệp dung lượng lớn)

#### Vấn đề: PlatformIO không phát hiện bo mạch
**Triệu chứng:** Không thể tải mã lên Wio Terminal

**Giải pháp:**
1. Thử dùng cáp USB khác (một số cáp chỉ dùng để sạc)
2. Kiểm tra Trình quản lý Thiết bị (Windows) hoặc `ls /dev/tty*` (macOS/Linux)
3. Cài đặt hoặc cập nhật trình điều khiển USB
4. Thử cổng USB khác
5. Trượt công tắc nguồn trên Wio Terminal hai lần thật nhanh để vào chế độ bootloader

#### Vấn đề: Lỗi biên dịch trong PlatformIO
**Lỗi:** `fatal error: Arduino.h: No such file or directory`

**Giải pháp:**
1. Xóa thư mục `.pio` trong dự án của bạn
2. Chạy "PlatformIO: Rebuild" từ Bảng lệnh
3. Đảm bảo `platformio.ini` có cấu hình bo mạch chính xác:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Thư viện Grove

#### Vấn đề: Không thể nhập thư viện Grove trên Raspberry Pi
**Lỗi:** `ModuleNotFoundError: No module named 'grove'`

**Giải pháp:**
1. Cài đặt lại thư viện Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Nếu sử dụng môi trường ảo, bạn có thể cần cài đặt trên toàn hệ thống hoặc sao chép thư viện
3. Xác minh I2C đã được bật: `sudo raspi-config nonint do_i2c 0`

#### Vấn đề: Không phát hiện cảm biến Grove
**Lỗi:** `IOError: [Errno 121] Remote I/O error`

**Giải pháp:**
1. Kiểm tra các kết nối vật lý (đảm bảo cáp Grove được cắm hết vào)
2. Xác minh cảm biến được kết nối với đúng cổng (analog, digital, I2C, UART)
3. Chạy `i2cdetect -y 1` để xem thiết bị có xuất hiện trên bus I2C hay không
4. Thử dùng cáp Grove khác
5. Đảm bảo Grove Base Hat được gắn đúng vào các chân GPIO của Raspberry Pi

---

## Sự cố phần cứng

### Raspberry Pi

#### Vấn đề: Raspberry Pi không khởi động
**Triệu chứng:** Không có hình ảnh, đèn LED không hoạt động hoặc màn hình cầu vồng

**Giải pháp:**
1. **Kiểm tra nguồn điện:** Dùng nguồn USB-C 5V 3A chính hãng cho Pi 4
2. **Sự cố thẻ SD:** 
   - Định dạng lại thẻ SD và cài đặt lại Raspberry Pi OS
   - Thử thẻ SD khác (dùng các nhãn hiệu được khuyến nghị)
   - Đảm bảo thẻ SD được lắp đúng cách
3. **Kiểm tra kết nối HDMI:** Thử cả hai cổng HDMI trên Pi 4, dùng cổng HDMI gần nguồn điện nhất

#### Vấn đề: Không thể SSH vào Raspberry Pi
**Triệu chứng:** Kết nối bị từ chối hoặc hết thời gian chờ

**Giải pháp:**
1. Bật SSH:
   - Khi ghi ảnh vào thẻ SD bằng Raspberry Pi Imager, hãy cấu hình SSH trong tùy chọn nâng cao
   - Hoặc tạo tệp trống có tên `ssh` (không có phần mở rộng) trong phân vùng boot
2. Tìm địa chỉ IP của Pi:
   - Kiểm tra các thiết bị được kết nối trên bộ định tuyến
   - Dùng `ping raspberrypi.local` (nếu mDNS hoạt động)
   - Dùng các công cụ quét mạng như `nmap` hoặc Angry IP Scanner
3. Kiểm tra mạng:
   - Đảm bảo Pi nằm trên cùng mạng với máy tính của bạn
   - Thử kết nối Ethernet thay vì WiFi
4. Xác minh tên người dùng/mật khẩu (mặc định: tên người dùng `pi`, mật khẩu `raspberry`)

#### Vấn đề: Không nhận diện Grove Base Hat
**Triệu chứng:** Cảm biến không hoạt động, lỗi I2C

**Giải pháp:**
1. Đảm bảo Base Hat được gắn đúng vào tất cả các chân GPIO
2. Kiểm tra chân bị cong trên Pi hoặc Base Hat
3. Bật giao diện I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Xác minh I2C đang hoạt động: `i2cdetect -y 1`

#### Vấn đề: Raspberry Pi chạy chậm
**Triệu chứng:** Giao diện người dùng giật, phản hồi chậm

**Giải pháp:**
1. Kiểm tra tốc độ thẻ SD (dùng Class 10 trở lên, hoặc SSD qua USB)
2. Giải phóng dung lượng ổ đĩa: `df -h` để kiểm tra, xóa các tệp không cần thiết
3. Giảm bộ nhớ GPU trong `raspi-config` nếu không sử dụng camera/nhiều cho màn hình
4. Đóng các ứng dụng không cần thiết
5. Cân nhắc nâng cấp lên Pi 4 với nhiều RAM hơn nếu đang dùng Pi 3 hoặc đời cũ hơn

### Wio Terminal

#### Vấn đề: Màn hình Wio Terminal luôn trống
**Triệu chứng:** Không có hình ảnh sau khi tải mã lên

**Giải pháp:**
1. Kiểm tra xem mã có khởi tạo màn hình không (TFT_eSPI thư viện)
2. Cập nhật firmware Wio Terminal từ [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Thêm mã khởi tạo màn hình:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Thử tải chương trình ví dụ từ PlatformIO lên để kiểm tra phần cứng

#### Vấn đề: WiFi không hoạt động trên Wio Terminal
**Triệu chứng:** Không thể kết nối WiFi, lỗi mạng

**Giải pháp:**
1. **Cập nhật firmware WiFi:** Làm theo [hướng dẫn cập nhật firmware WiFi cho Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Kiểm tra thông tin đăng nhập WiFi:** Đảm bảo SSID và mật khẩu chính xác
3. **Băng tần WiFi:** Wio Terminal chỉ hỗ trợ WiFi 2.4GHz (không hỗ trợ 5GHz)
4. **Cường độ tín hiệu:** Di chuyển lại gần bộ định tuyến
5. **Cài đặt bộ định tuyến:** Một số mạng doanh nghiệp/WPA-Enterprise có thể không hoạt động

#### Vấn đề: Máy tính không nhận diện Wio Terminal
**Triệu chứng:** Không phát hiện thiết bị USB

**Giải pháp:**
1. **Thử cáp USB khác:** Dùng cáp truyền dữ liệu, không dùng cáp chỉ sạc
2. **Vào chế độ bootloader:** Trượt công tắc nguồn xuống hai lần thật nhanh
   - Đèn LED xanh sẽ nhấp nháy, thiết bị xuất hiện dưới tên "Arduino" trong Trình quản lý Thiết bị
3. **Cài đặt trình điều khiển (Windows):**
   - Tải xuống và cài đặt [trình điều khiển USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Thử cổng USB khác:** Tránh dùng bộ chia USB, hãy kết nối trực tiếp
5. **Cập nhật trình điều khiển USB của hệ thống**

#### Vấn đề: Cảm biến không hoạt động trên Wio Terminal
**Triệu chứng:** Cảm biến Grove không đọc được dữ liệu

**Giải pháp:**
1. Kiểm tra các kết nối cáp Grove
2. Xác minh bạn đang dùng đúng cổng Grove (bên trái hoặc bên phải)
3. Thêm đúng thư viện cho cảm biến
4. Kiểm tra yêu cầu nguồn điện của cảm biến
5. Thử cảm biến bằng mã ví dụ từ thư viện

### Thiết bị ảo (CounterFit)

#### Vấn đề: Ứng dụng CounterFit không khởi động
**Lỗi:** Nhiều lỗi Python khác nhau khi khởi động CounterFit

**Giải pháp:**
1. Đảm bảo môi trường ảo đã được kích hoạt
2. Cài đặt/cài đặt lại CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Kiểm tra cổng 5000 chưa được sử dụng:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Dừng tiến trình đang sử dụng cổng 5000 hoặc dùng cổng khác:
   ```bash
   counterfit --port 5001
   ```

#### Vấn đề: Không thể kết nối CounterFit từ mã
**Lỗi:** Kết nối bị từ chối hoặc hết thời gian chờ

**Giải pháp:**
1. Xác minh CounterFit đang chạy: Mở trình duyệt tại `http://127.0.0.1:5000`
2. Kiểm tra URL kết nối trong mã có khớp với địa chỉ CounterFit không
3. Đảm bảo tường lửa không chặn kết nối
4. Thử khởi động lại cả ứng dụng CounterFit và mã của bạn

#### Vấn đề: Cảm biến không xuất hiện trong CounterFit
**Triệu chứng:** Các cảm biến đã tạo không hiển thị trong giao diện CounterFit

**Giải pháp:**
1. Tạo cảm biến trong giao diện CounterFit trước khi chạy mã
2. Làm mới trang trình duyệt
3. Kiểm tra loại cảm biến có khớp với loại mã mong đợi không
4. Xóa bộ nhớ đệm của trình duyệt

---

## Sự cố kết nối

### Kết nối WiFi

#### Vấn đề: Thiết bị không thể kết nối WiFi
**Triệu chứng:** Kết nối hết thời gian chờ, xác thực thất bại

**Giải pháp:**
1. **Kiểm tra SSID và mật khẩu:** Xác minh thông tin đăng nhập chính xác
2. **Băng tần WiFi:** Hầu hết thiết bị IoT chỉ hỗ trợ 2.4GHz (không hỗ trợ 5GHz)
3. **Cài đặt bộ định tuyến:**
   - Tắt AP isolation nếu đang bật
   - Dùng bảo mật WPA2-PSK (tránh WPA3, WEP hoặc mạng mở)
   - Đảm bảo DHCP được bật
4. **Mạng ẩn:** Nếu SSID bị ẩn, bạn có thể cần cấu hình rõ ràng
5. **Cường độ tín hiệu:** Di chuyển thiết bị lại gần bộ định tuyến
6. **Nhiễu:** Các thiết bị khác, lò vi sóng hoặc tường có thể gây nhiễu

#### Vấn đề: Kết nối WiFi thường xuyên bị ngắt
**Triệu chứng:** Kết nối chập chờn

**Giải pháp:**
1. Kiểm tra độ ổn định của bộ định tuyến và cân nhắc khởi động lại
2. Cập nhật firmware thiết bị
3. Dùng IP tĩnh thay vì DHCP
4. Giảm khoảng cách đến bộ định tuyến hoặc thêm bộ mở rộng WiFi
5. Kiểm tra nhiễu từ các thiết bị khác
6. Xác minh nguồn điện có đủ công suất (đặc biệt là với Raspberry Pi)

### Dịch vụ đám mây

#### Vấn đề: Không thể kết nối Azure IoT Hub
**Lỗi:** Xác thực thất bại, kết nối bị từ chối

**Giải pháp:**
1. **Xác minh thông tin xác thực:**
   - Kiểm tra chuỗi kết nối chính xác
   - Đảm bảo chuỗi kết nối không có khoảng trắng thừa hoặc dấu ngắt dòng
2. **Kiểm tra đăng ký thiết bị:** Thiết bị phải được đăng ký trong IoT Hub
3. **Tường lửa/proxy:** Đảm bảo MQTT gửi đi qua (cổng 8883) hoặc HTTPS qua (cổng 443) được cho phép
4. **Khu vực IoT Hub:** Đảm bảo IoT Hub đang chạy và không nằm ở khu vực khác gây độ trễ
5. **Giới hạn hạn mức:** Kiểm tra xem có vượt giới hạn của gói miễn phí không
6. **Kiểm tra kết nối:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Vấn đề: Azure Functions không được kích hoạt
**Triệu chứng:** Đã gửi thông báo nhưng hàm không chạy

**Giải pháp:**
1. Kiểm tra Function App đang chạy (không bị dừng)
2. Xác minh chuỗi kết nối trong cài đặt Function App
3. Kiểm tra nhật ký hàm trong Azure Portal
4. Đảm bảo điểm cuối tương thích với Event Hub được cấu hình chính xác
5. Xác minh định dạng thông điệp khớp với yêu cầu của hàm
6. Kiểm tra gói dịch vụ Function App (tiêu thụ theo mức dùng hay chuyên dụng)

### MQTT

#### Sự cố: Kết nối MQTT thất bại
**Lỗi:** Kết nối bị từ chối, xác thực thất bại

**Giải pháp:**
1. **Địa chỉ broker:** Xác minh URL broker/và địa chỉ IP chính xác
2. **Cổng:** Kiểm tra số cổng (1883 cho kết nối không mã hóa, 8883 cho TLS)
3. **Xác thực:** Xác minh tên người dùng/và mật khẩu nếu cần
4. **TLS/SSL:** Đảm bảo chứng chỉ hợp lệ và đáng tin cậy
5. **Tường lửa:** Kiểm tra xem cổng có bị chặn không
6. **Kiểm tra bằng ứng dụng khách MQTT:** Dùng MQTT Explorer hoặc mosquitto_pub/sub để kiểm tra

#### Sự cố: Không nhận được thông điệp MQTT
**Triệu chứng:** Thông điệp được xuất bản nhưng người đăng ký không nhận được

**Giải pháp:**
1. **Tên chủ đề:** Xác minh chủ đề của người đăng ký khớp chính xác với chủ đề của bên xuất bản
2. **Mức QoS:** Thử QoS 1 hoặc 2 thay vì 0
3. **Ký tự đại diện:** Kiểm tra xem ký tự đại diện trong chủ đề có được dùng đúng cách không (`+` cho một cấp, `#` cho nhiều cấp)
4. **Thông điệp được giữ lại:** Bên xuất bản có thể bật cờ retain để lưu thông điệp cuối cùng
5. **Thời điểm kết nối:** Đảm bảo người đăng ký kết nối trước khi thông điệp được xuất bản

---

## Sự cố với cảm biến và bộ truyền động

### Cảm biến Grove

#### Sự cố: Cảm biến trả về giá trị không chính xác
**Triệu chứng:** Giá trị đọc được là 0, -1 hoặc vô nghĩa

**Giải pháp:**
1. **Kiểm tra kết nối:** Đảm bảo cảm biến được kết nối đúng cách
2. **Cổng phù hợp:** Xác minh cảm biến được cắm vào đúng loại cổng:
   - Cảm biến analog → cổng Analog (A0, A2, A4)
   - Cảm biến kỹ thuật số → cổng Digital (D5, D16, D18, v.v.)
   - Cảm biến I2C → cổng I2C
3. **Hiệu chuẩn:** Một số cảm biến cần được hiệu chuẩn (độ ẩm đất, ánh sáng)
4. **Tắt rồi bật nguồn:** Ngắt kết nối rồi kết nối lại cảm biến
5. **Bảng dữ liệu cảm biến:** Kiểm tra thông số kỹ thuật và yêu cầu của cảm biến

#### Sự cố: Cảm biến độ ẩm đất điện dung luôn báo đất ướt
**Triệu chứng:** Cảm biến báo độ ẩm cao ngay cả khi đất khô

**Giải pháp:**
1. **Cần hiệu chuẩn:** Cảm biến đất cần được hiệu chuẩn:
   - Đọc giá trị trong không khí (mốc khô)
   - Đọc giá trị trong nước (mốc ướt)
   - Ánh xạ số đo giữa các giá trị này
2. **Kiểm tra lớp phủ cảm biến:** Cảm biến độ ẩm có thể xuống cấp nếu lớp phủ bị hỏng
3. **Vị trí đặt:** Đảm bảo cảm biến được cắm hoàn toàn vào đất

#### Sự cố: Nhiệt độ/số đo độ ẩm không chính xác
**Triệu chứng:** DHT11/DHT22 hiển thị nhiệt độ hoặc độ ẩm sai

**Giải pháp:**
1. **Vị trí đặt cảm biến:** Tránh ánh nắng trực tiếp, nguồn nhiệt hoặc luồng khí
2. **Thời gian khởi động:** Chờ 2 giây sau khi bật nguồn cảm biến rồi mới đọc
3. **Tần suất đọc:** Cảm biến DHT cần có thời gian giữa các lần đọc (ít nhất 2 giây)
4. **Kiểm tra hiện tượng ngưng tụ:** Hiện tượng này có thể ảnh hưởng đến số đo
5. **Chất lượng cảm biến:** DHT11 kém chính xác hơn DHT22

### Máy ảnh

#### Sự cố: Raspberry Pi không phát hiện máy ảnh
**Lỗi:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Giải pháp:**
1. **Bật giao diện máy ảnh:**
   ```bash
   sudo raspi-config
   ```
   Đi tới Interface Options → Camera → Enable
2. **Kiểm tra cáp dẹt:** Đảm bảo cáp máy ảnh được cắm đúng cách
   - Mặt xanh hướng về phía các cổng USB trên Pi Zero
   - Mặt xanh hướng ra xa các cổng USB trên Pi 4
3. **Cập nhật firmware:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Kiểm tra máy ảnh:**
   ```bash
   raspistill -o test.jpg
   ```

#### Sự cố: Hình ảnh từ máy ảnh có chất lượng kém
**Triệu chứng:** Hình ảnh mờ, tối hoặc nhợt nhạt

**Giải pháp:**
1. **Lấy nét:** Tháo phim bảo vệ khỏi ống kính, điều chỉnh lấy nét nếu có thể
2. **Ánh sáng:** Đảm bảo có đủ ánh sáng
3. **Cài đặt máy ảnh:** Điều chỉnh độ phơi sáng, ISO và cân bằng trắng trong mã
4. **Độ ổn định:** Giữ máy ảnh ổn định, dùng chân máy nếu cần
5. **Độ phân giải:** Không vượt quá độ phân giải tối đa của máy ảnh

### Micrô và loa

#### Sự cố: Không có âm thanh đầu vào/hoặc đầu ra
**Triệu chứng:** Micrô không ghi âm, loa không phát tiếng

**Giải pháp:**
1. **Kiểm tra kết nối:** Xác minh các thiết bị âm thanh được kết nối đúng cách
2. **Kiểm tra phần cứng:**
   - Loa: `speaker-test -t wav -c 2`
   - Micrô: `arecord -l` để liệt kê, `arecord test.wav` để ghi âm
3. **Cài đặt âm lượng:** Kiểm tra và điều chỉnh âm lượng:
   ```bash
   alsamixer
   ```
4. **Chọn thiết bị âm thanh:** Chỉ định đúng thiết bị âm thanh trong mã
5. **Sự cố trình điều khiển:** Cập nhật ALSA hoặc cài đặt lại trình điều khiển âm thanh

#### Sự cố: ReSpeaker hat không hoạt động
**Triệu chứng:** Không phát hiện thiết bị âm thanh

**Giải pháp:**
1. **Cài đặt trình điều khiển:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Kiểm tra cài đặt:** `arecord -l` sẽ liệt kê ReSpeaker
3. **Cập nhật firmware:** Một số phiên bản Pi OS cần cập nhật trình điều khiển
4. **Kiểm tra kết nối:** Đảm bảo hat được kết nối đúng cách với các chân GPIO

---

## Sự cố với môi trường phát triển

### VS Code

#### Sự cố: Terminal không tự động kích hoạt môi trường ảo
**Triệu chứng:** Terminal mở nhưng venv chưa được kích hoạt

**Giải pháp:**
1. **Đặt trình thông dịch Python:** Command Palette → "Python: Select Interpreter" → Chọn venv
2. **Khởi động lại VS Code** sau khi chọn trình thông dịch
3. **Kiểm tra cài đặt:** Trong `settings.json`, thêm:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Sự cố: Mã không chạy trên thiết bị
**Triệu chứng:** Mã chạy nhưng thiết bị không có phản ứng

**Giải pháp:**
1. **Xác minh mã đã được lưu** (kiểm tra dấu chấm trên thẻ tệp)
2. **Kiểm tra Python nào đang chạy:** `which python` hoặc `where python`
3. **Đối với Wio Terminal:** Đảm bảo mã được tải lên qua PlatformIO (nhấn nút tải lên)
4. **Đối với Raspberry Pi:** SSH vào Pi rồi chạy mã tại đó
5. **Kiểm tra cửa sổ đầu ra** để tìm lỗi

#### Sự cố: IntelliSense không hiển thị các hàm thư viện
**Triệu chứng:** Không có gợi ý tự động hoàn thành cho các mô-đun đã nhập

**Giải pháp:**
1. Đảm bảo thư viện được cài đặt trong môi trường hiện tại
2. Tải lại cửa sổ VS Code
3. Kiểm tra trình thông dịch Python có chính xác không
4. Cài đặt tệp khai báo kiểu nếu có: `pip install types-<library-name>`

### Môi trường ảo Python

#### Sự cố: Không thể tạo môi trường ảo
**Lỗi:** `The virtual environment was not created successfully`

**Giải pháp:**
1. **Cài đặt mô-đun venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Thường được tích hợp cùng Python
   - Windows: Cài đặt lại Python với đầy đủ thành phần
2. **Kiểm tra cài đặt Python:** Xác minh Python được cài đặt đúng cách
3. **Dùng đường dẫn đầy đủ:** Thử `python3 -m venv .venv` với lời gọi python3 tường minh

#### Sự cố: Gói được cài đặt sai vị trí
**Triệu chứng:** Lỗi nhập mô-đun sau khi cài đặt gói

**Giải pháp:**
1. **Xác minh venv đã được kích hoạt:** Dấu nhắc lệnh phải hiển thị `(.venv)`
2. **Kiểm tra vị trí pip:** `which pip` phải trỏ đến `.venv/bin/pip`
3. **Cài đặt lại trong venv:** Kích hoạt venv, sau đó `pip install <package>`
4. **Không dùng sudo với pip** trong môi trường ảo

#### Sự cố: Môi trường ảo không thể chuyển đổi
**Triệu chứng:** Venv không hoạt động sau khi di chuyển hoặc trên máy tính khác

**Giải pháp:**
1. **Không di chuyển venv:** Xóa và tạo lại ở vị trí mới
2. **Dùng requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Tạo lại venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Các phần phụ thuộc

#### Sự cố: Cài đặt gói thất bại
**Lỗi:** Nhiều lỗi pip khác nhau trong khi cài đặt

**Giải pháp:**
1. **Cập nhật pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Cài đặt công cụ xây dựng:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Cài đặt Visual Studio Build Tools
3. **Kiểm tra kết nối Internet**
4. **Thử chỉ mục gói khác:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Cài đặt phiên bản cụ thể:** `pip install <package>==<version>`

#### Sự cố: Xung đột phần phụ thuộc
**Lỗi:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Giải pháp:**
1. **Dùng môi trường ảo mới** cho mỗi dự án
2. **Cập nhật các gói:** `pip install --upgrade <package>`
3. **Kiểm tra requirements:** Dùng `pip check` để tìm xung đột
4. **Cài đặt các phiên bản tương thích:** Chỉ định phạm vi phiên bản trong requirements.txt

---

## Sự cố về hiệu năng

### Sự cố: Mã chạy chậm
**Triệu chứng:** Độ trễ, hết thời gian chờ, hoạt động không phản hồi

**Giải pháp:**
1. **Giảm tần suất đọc cảm biến:** Không đọc cảm biến quá thường xuyên
2. **Tối ưu hóa vòng lặp:** Tránh chờ bận, dùng sleep() hoặc độ trễ
3. **Sự cố bộ nhớ:**
   - Đóng các ứng dụng không cần thiết
   - Giải phóng dung lượng lưu trữ
   - Theo dõi bằng `top` hoặc `htop` trên Pi
4. **Tốc độ thẻ SD:** Dùng thẻ SD nhanh hơn hoặc SSD cho Raspberry Pi
5. **Độ trễ mạng:** Dùng các thao tác bất đồng bộ cho lệnh gọi mạng

### Sự cố: Lỗi hết bộ nhớ
**Lỗi:** `MemoryError` hoặc hệ thống bị treo

**Giải pháp:**
1. **Đối với Raspberry Pi:**
   - Đóng các ứng dụng không cần thiết
   - Tăng dung lượng swap
   - Dùng hệ điều hành nhẹ hơn (phiên bản Lite)
   - Nâng cấp RAM (Pi 4 có tùy chọn 2/4/hoặc 8GB)
2. **Đối với Wio Terminal:**
   - Giảm kích thước bộ đệm
   - Dùng hình ảnh nhỏ hơn
   - Tối ưu hóa việc sử dụng chuỗi
   - Kiểm tra rò rỉ bộ nhớ (bộ nhớ chưa được giải phóng)

### Sự cố: Mất hoặc hỏng dữ liệu
**Triệu chứng:** Thiếu thông điệp, tệp bị hỏng

**Giải pháp:**
1. **Sự cố thẻ SD:**
   - Dùng thẻ SD chất lượng tốt (tránh hàng rẻ/và hàng giả)
   - Sao lưu thường xuyên
   - Tắt máy đúng cách (không ngắt nguồn đột ngột)
2. **Tràn bộ đệm:** Tăng kích thước bộ đệm trong mã
3. **Độ tin cậy mạng:** Triển khai logic thử lại và xử lý lỗi
4. **Chất lượng dịch vụ:** Dùng MQTT QoS 1 hoặc 2 cho các thông điệp quan trọng

---

## Thông báo lỗi thường gặp

### `ModuleNotFoundError: No module named 'X'`
**Nguyên nhân:** Gói chưa được cài đặt hoặc môi trường ảo chưa được kích hoạt

**Giải pháp:**
```bash
pip install X
```
Trước tiên, hãy đảm bảo môi trường ảo đã được kích hoạt.

### `Permission denied` trên Linux/macOS
**Nguyên nhân:** Cần quyền nâng cao hoặc có vấn đề về quyền truy cập tệp

**Giải pháp:**
- Đối với thao tác hệ thống: Dùng `sudo`
- Đối với pip: KHÔNG dùng sudo với venv, hãy kích hoạt venv trước
- Đối với cổng nối tiếp: Thêm người dùng vào nhóm dialout: `sudo usermod -a -G dialout $USER`, sau đó đăng xuất/rồi đăng nhập

### `OSError: [Errno 98] Address already in use`
**Nguyên nhân:** Cổng đang được một tiến trình khác sử dụng

**Giải pháp:**
1. Tìm tiến trình đang sử dụng cổng: `lsof -i :<port>` hoặc `netstat -ano | findstr :<port>`
2. Dừng tiến trình hoặc dùng cổng khác trong mã

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Nguyên nhân:** Xác thực chứng chỉ SSL thất bại

**Giải pháp:**
1. Cập nhật chứng chỉ: `pip install --upgrade certifi`
2. Kiểm tra giờ hệ thống có chính xác không: `date`
3. Chỉ dành cho phát triển (không dùng trong môi trường sản xuất): Tắt xác minh trong mã

### `IndentationError: unexpected indent`
**Nguyên nhân:** Vấn đề thụt lề Python (trộn lẫn tab/và dấu cách)

**Giải pháp:**
1. Dùng cách thụt lề nhất quán (4 dấu cách là chuẩn của Python)
2. Cấu hình trình soạn thảo dùng dấu cách thay vì tab
3. VS Code: Đặt `"editor.insertSpaces": true` và `"editor.tabSize": 4`

### `UnicodeDecodeError` hoặc `UnicodeEncodeError`
**Nguyên nhân:** Vấn đề mã hóa ký tự

**Giải pháp:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Nhận trợ giúp

Nếu bạn đã thử các bước khắc phục sự cố này mà vẫn gặp vấn đề:

### 1. Kiểm tra tài nguyên hiện có
- **Tài liệu:** Xem lại [README](README.md) và hướng dẫn bài học
- **Hướng dẫn phần cứng:** Xem [hardware.md](hardware.md) để biết thông tin cụ thể về phần cứng
- **Wiki của Seeed Studio:** [Wiki của Seeed Studio](https://wiki.seeedstudio.com/) để tìm hiểu về các thành phần Grove

### 2. Tìm kiếm sự cố tương tự
- **GitHub Issues:** Tìm kiếm [các sự cố hiện có](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Tìm kiếm thông báo lỗi
- **Diễn đàn thiết bị:** Kiểm tra diễn đàn Raspberry Pi hoặc Arduino

### 3. Tạo GitHub Issue
Nếu bạn không tìm thấy giải pháp:
1. Truy cập [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Nhấp vào "New Issue"
3. Cung cấp:
   - Mô tả rõ ràng về sự cố
   - Các bước để tái hiện
   - Thông báo lỗi (toàn bộ văn bản)
   - Phiên bản phần cứng/và phần mềm
   - Những cách bạn đã thử
   - Ảnh chụp màn hình nếu phù hợp

### 4. Tham gia cộng đồng
- **Discord:** [Discord Microsoft Foundry](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Gửi báo cáo lỗi đầy đủ
Một báo cáo lỗi tốt bao gồm:
- **Môi trường:** Hệ điều hành, phiên bản Python, phần cứng được sử dụng
- **Các bước để tái hiện:** Các bước chính xác gây ra sự cố
- **Hành vi mong đợi:** Điều gì sẽ xảy ra
- **Hành vi thực tế:** Điều gì thực sự xảy ra
- **Thông báo lỗi:** Toàn bộ văn bản lỗi, không phải ảnh chụp màn hình
- **Mã:** Ví dụ mã tối thiểu tái hiện sự cố

---

## Mẹo phòng tránh

### Các phương pháp hay nhất nói chung
1. **Sao lưu:** Thường xuyên sao lưu thẻ SD đang dùng/mã
2. **Ghi lại các thay đổi:** Ghi chú trong phần bình luận những gì hoạt động hiệu quả
3. **Kiểm soát phiên bản:** Dùng git để theo dõi các thay đổi trong mã
4. **Kiểm tra từng bước:** Kiểm tra các thay đổi nhỏ trước khi kết hợp chúng
5. **Đọc thông báo lỗi:** Chúng thường cho bạn biết chính xác vấn đề là gì
6. **Thường xuyên cập nhật:** phần mềm/chương trình cơ sở luôn được cập nhật
7. **Dùng linh kiện chất lượng:** Tránh dùng cáp/và bộ nguồn giá rẻ
8. **Nguồn điện ổn định:** Dùng bộ nguồn phù hợp (đặc biệt là với Pi)

### Quy trình phát triển
1. **Bắt đầu từ đơn giản:** Bắt đầu với đoạn mã ví dụ đang hoạt động
2. **Mỗi lần chỉ thay đổi một thứ:** Dễ tìm ra nguyên nhân gây lỗi hơn
3. **Kiểm tra thường xuyên:** Phát hiện vấn đề sớm
4. **Giữ mọi thứ gọn gàng:** Sắp xếp tệp và mã một cách hợp lý
5. **Thêm chú thích cho mã:** Bạn trong tương lai sẽ cảm kích điều đó

---

*Cộng đồng duy trì hướng dẫn khắc phục sự cố này. Nếu tìm được giải pháp cho vấn đề chưa được liệt kê ở đây, vui lòng cân nhắc [đóng góp](CONTRIBUTING.md) để giúp đỡ người khác!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->