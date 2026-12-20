# Phần cứng

Chữ **T** trong IoT là **Vạn vật** và đề cập đến các thiết bị tương tác với thế giới xung quanh chúng ta. Mỗi dự án đều dựa trên phần cứng thực tế mà học sinh và người đam mê có thể tiếp cận. Chúng tôi có hai lựa chọn phần cứng IoT tùy theo sở thích cá nhân, kiến thức hoặc ngôn ngữ lập trình yêu thích, mục tiêu học tập và khả năng tiếp cận. Chúng tôi cũng cung cấp phiên bản «phần cứng ảo» dành cho những người không có phần cứng hoặc muốn tìm hiểu thêm trước khi quyết định mua.

> 💁 Bạn không cần mua phần cứng IoT để hoàn thành các bài tập. Bạn có thể thực hiện mọi thứ bằng phần cứng IoT ảo.

Các lựa chọn phần cứng vật lý là Arduino hoặc Raspberry Pi. Mỗi nền tảng đều có ưu và nhược điểm riêng, tất cả đều được trình bày trong một bài học ban đầu. Nếu bạn chưa quyết định chọn nền tảng phần cứng nào, hãy xem lại [bài học thứ hai của dự án đầu tiên](./1-getting-started/lessons/2-deeper-dive/README.md) để quyết định nền tảng phần cứng nào bạn muốn tìm hiểu nhất.

Phần cứng cụ thể được chọn nhằm giảm độ phức tạp của các bài học và bài tập. Dù phần cứng khác có thể hoạt động, chúng tôi không thể đảm bảo rằng thiết bị của bạn sẽ hỗ trợ tất cả bài tập nếu không có phần cứng bổ sung. Ví dụ, nhiều thiết bị Arduino không có WiFi, vốn cần thiết để kết nối với đám mây — Wio Terminal được chọn vì đã tích hợp WiFi.

Bạn cũng sẽ cần một vài vật dụng không liên quan đến công nghệ, chẳng hạn như đất hoặc chậu cây, trái cây hoặc rau củ.

## Mua bộ thiết bị

![Logo của Seeed Studio](../../translated_images/vi/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studio rất hào phóng cung cấp tất cả phần cứng dưới dạng các bộ thiết bị dễ mua:

### Arduino - Wio Terminal

**[IoT cho người mới bắt đầu cùng Seeed và Microsoft - Bộ khởi động Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Bộ phần cứng Wio Terminal](../../translated_images/vi/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT cho người mới bắt đầu cùng Seeed và Microsoft - Bộ khởi động Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Bộ phần cứng Raspberry Pi Terminal](../../translated_images/vi/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Toàn bộ mã thiết bị dành cho Arduino được viết bằng C++. Để hoàn thành tất cả bài tập, bạn sẽ cần những thứ sau:

### Phần cứng Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Tùy chọn* - Cáp USB-C hoặc bộ chuyển đổi USB-A sang USB-C. Wio Terminal có cổng USB-C và đi kèm cáp USB-C sang USB-A. Nếu PC hoặc Mac của bạn chỉ có cổng USB-C, bạn sẽ cần cáp USB-C hoặc bộ chuyển đổi USB-A sang USB-C.

### Cảm biến và bộ truyền động dành riêng cho Arduino

Các thiết bị này dành riêng cho việc sử dụng thiết bị Arduino Wio Terminal và không liên quan đến Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Dây nối breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Tai nghe hoặc loa khác có giắc 3,5 mm, hoặc loa JST, chẳng hạn như:
  * [Loa kín Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Thẻ microSD dung lượng 16GB trở xuống, cùng với đầu đọc để sử dụng thẻ SD với máy tính nếu máy tính chưa tích hợp sẵn đầu đọc. **LƯU Ý** - Wio Terminal chỉ hỗ trợ thẻ SD tối đa 16GB, không hỗ trợ dung lượng cao hơn.

## Raspberry Pi

Toàn bộ mã thiết bị dành cho Raspberry Pi được viết bằng Python. Để hoàn thành tất cả bài tập, bạn sẽ cần những thứ sau:

### Phần cứng Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Các phiên bản từ Pi 2B trở lên sẽ hoạt động với các bài tập trong những bài học này. Nếu định chạy VS Code trực tiếp trên Pi, bạn cần Pi 4 có RAM từ 2GB trở lên. Nếu truy cập Pi từ xa, mọi phiên bản Pi 2B trở lên đều dùng được.
* Thẻ microSD (Bạn có thể mua bộ Raspberry Pi đi kèm thẻ microSD), cùng với đầu đọc để sử dụng thẻ SD với máy tính nếu máy tính chưa tích hợp sẵn đầu đọc.
* Bộ nguồn USB (Bạn có thể mua bộ Raspberry Pi 4 đi kèm bộ nguồn). Nếu sử dụng Raspberry Pi 4, bạn cần bộ nguồn USB-C; các thiết bị đời cũ hơn cần bộ nguồn micro-USB.

### Cảm biến và bộ truyền động dành riêng cho Raspberry Pi

Các thiết bị này dành riêng cho Raspberry Pi và không liên quan đến việc sử dụng thiết bị Arduino.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Mô-đun camera Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Micrô và loa:

  Hãy sử dụng một trong các lựa chọn sau (hoặc thiết bị tương đương):
  * Bất kỳ micrô USB nào kết hợp với loa USB, loa có dây giắc 3,5 mm, hoặc đầu ra âm thanh HDMI nếu Raspberry Pi của bạn được kết nối với màn hình hoặc TV có loa
  * Bất kỳ tai nghe USB nào có micrô tích hợp
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) cùng với
    * tai nghe hoặc loa khác có giắc 3,5 mm, hoặc loa JST, chẳng hạn như:
    * [Loa kín Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Loa hội nghị USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Cảm biến ánh sáng Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Nút bấm Grove](https://www.seeedstudio.com/Grove-Button.html)

## Cảm biến và bộ truyền động

Hầu hết cảm biến và bộ truyền động cần thiết đều được dùng trong cả lộ trình học Arduino và Raspberry Pi:

* [Đèn LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Cảm biến độ ẩm và nhiệt độ Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Cảm biến độ ẩm đất điện dung Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Rơ-le Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Cảm biến khoảng cách Time of Flight Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Phần cứng tùy chọn

Các bài học về tưới nước tự động hoạt động bằng rơ-le. Nếu muốn, bạn có thể kết nối rơ-le này với máy bơm nước chạy bằng USB bằng phần cứng liệt kê bên dưới.

* [Máy bơm nước 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Đầu nối USB](https://www.adafruit.com/product/3628)
* Ống silicon
* Dây đỏ và đen
* Tua vít dẹt nhỏ

## Phần cứng ảo

Lộ trình phần cứng ảo cung cấp các trình mô phỏng cảm biến và bộ truyền động được triển khai bằng Python. Tùy vào phần cứng bạn có, bạn có thể chạy chúng trên thiết bị phát triển thông thường như Mac hoặc PC, hoặc chạy trên Raspberry Pi và chỉ mô phỏng phần cứng mà bạn không có. Ví dụ, nếu bạn có camera Raspberry Pi nhưng không có cảm biến Grove, bạn có thể chạy mã thiết bị ảo trên Pi để mô phỏng cảm biến Grove, đồng thời sử dụng camera vật lý.

Phần cứng ảo sẽ sử dụng [dự án CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Để hoàn thành các bài học này, bạn cần có webcam, micrô và đầu ra âm thanh như loa hoặc tai nghe. Các thiết bị này có thể được tích hợp sẵn hoặc dùng ngoài, và cần được cấu hình để hoạt động với hệ điều hành của bạn cũng như khả dụng cho tất cả ứng dụng.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->