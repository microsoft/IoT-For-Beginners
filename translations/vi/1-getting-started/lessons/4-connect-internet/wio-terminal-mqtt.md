# Điều khiển đèn ngủ qua Internet - Wio Terminal

Thiết bị IoT cần được lập trình để giao tiếp với *test.mosquitto.org* bằng MQTT để gửi các giá trị đo từ cảm biến ánh sáng và nhận lệnh điều khiển đèn LED.

Trong phần này của bài học, bạn sẽ kết nối Wio Terminal với một MQTT broker.

## Cài đặt các thư viện Arduino cho WiFi và MQTT

Để giao tiếp với MQTT broker, bạn cần cài đặt một số thư viện Arduino để sử dụng chip WiFi trong Wio Terminal và giao tiếp qua MQTT. Khi phát triển cho các thiết bị Arduino, bạn có thể sử dụng nhiều thư viện chứa mã nguồn mở và cung cấp rất nhiều chức năng. Seeed phát hành các thư viện cho Wio Terminal, cho phép thiết bị giao tiếp qua WiFi. Các nhà phát triển khác đã phát hành thư viện để giao tiếp với MQTT broker và bạn sẽ sử dụng các thư viện này với thiết bị của mình.

Các thư viện này được cung cấp dưới dạng mã nguồn có thể tự động nhập vào PlatformIO và biên dịch cho thiết bị của bạn. Nhờ đó, các thư viện Arduino sẽ hoạt động trên mọi thiết bị hỗ trợ Arduino framework, miễn là thiết bị có phần cứng cần thiết cho thư viện đó. Một số thư viện, chẳng hạn như các thư viện WiFi của Seeed, chỉ dành cho một số phần cứng nhất định.

Bạn có thể cài đặt thư viện trên toàn hệ thống và biên dịch khi cần, hoặc cài đặt trong một dự án cụ thể. Trong bài tập này, các thư viện sẽ được cài đặt trong dự án.

✅ Bạn có thể tìm hiểu thêm về cách quản lý thư viện cũng như cách tìm và cài đặt thư viện trong [tài liệu về thư viện PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Nhiệm vụ - cài đặt các thư viện Arduino cho WiFi và MQTT

Cài đặt các thư viện Arduino.

1. Mở dự án nightlight trong VS Code.

1. Thêm nội dung sau vào cuối `platformio.ini` tệp:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Thao tác này nhập các thư viện WiFi của Seeed. Cú pháp `@ <number>` tham chiếu đến một số phiên bản cụ thể của thư viện.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Thêm nội dung sau vào `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Thao tác này nhập [PubSubClient](https://github.com/knolleary/pubsubclient), một ứng dụng khách MQTT dành cho Arduino

## Kết nối với WiFi

Giờ đây, Wio Terminal có thể kết nối với WiFi.

### Nhiệm vụ - kết nối với WiFi

Kết nối Wio Terminal với WiFi.

1. Tạo một tệp mới trong thư mục `src` có tên là `config.h`. Bạn có thể thực hiện việc này bằng cách chọn `src` thư mục hoặc `main.cpp` tệp bên trong, rồi chọn nút **Tệp mới** trong trình khám phá. Nút này chỉ xuất hiện khi con trỏ nằm trên trình khám phá.

    ![Nút tạo tệp mới](../../../../../translated_images/vi/vscode-new-file-button.182702340fe6723c.webp)

1. Thêm mã sau vào tệp này để định nghĩa các hằng số chứa thông tin xác thực WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Thay `<SSID>` bằng SSID của mạng WiFi. Thay `<PASSWORD>` bằng mật khẩu WiFi của bạn.

1. Mở tệp `main.cpp` tệp

1. Thêm các chỉ thị sau `#include` vào đầu tệp:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Thao tác này thêm các tệp tiêu đề cho những thư viện bạn đã thêm trước đó, cũng như tệp tiêu đề cấu hình. Cần có những tệp tiêu đề này để cho PlatformIO biết cần đưa mã từ các thư viện vào. Nếu không thêm rõ ràng các tệp tiêu đề này, một số mã sẽ không được biên dịch và bạn sẽ gặp lỗi trình biên dịch.

1. Thêm mã sau phía trên hàm `setup` :

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Đoạn mã này lặp liên tục khi thiết bị chưa kết nối với WiFi và thử kết nối bằng SSID cùng mật khẩu trong tệp tiêu đề cấu hình.

1. Thêm lệnh gọi hàm này ở cuối hàm `setup` , sau khi cấu hình các chân.

    ```cpp
    connectWiFi();
    ```

1. Tải mã này lên thiết bị để kiểm tra kết nối WiFi có hoạt động hay không. Bạn sẽ thấy nội dung này trong Serial Monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Kết nối với MQTT

Sau khi Wio Terminal kết nối với WiFi, thiết bị có thể kết nối với MQTT broker.

### Nhiệm vụ - kết nối với MQTT

Kết nối với MQTT broker.

1. Thêm mã sau vào cuối `config.h` tệp để định nghĩa thông tin kết nối với MQTT broker:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Thay `<ID>` bằng một ID duy nhất dùng làm tên ứng dụng khách của thiết bị này và sau đó dùng cho các chủ đề mà thiết bị đăng và đăng ký. MQTT broker *test.mosquitto.org* là máy chủ công khai được nhiều người sử dụng, bao gồm cả những học viên khác đang thực hiện bài tập này. Tên ứng dụng khách MQTT và tên chủ đề duy nhất giúp đảm bảo mã của bạn không xung đột với mã của người khác. Bạn cũng sẽ cần ID này khi tạo mã máy chủ ở phần sau của bài tập.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Mở tệp `main.cpp` và thêm mã sau bên dưới hàm `connectWiFi` và phía trên hàm `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Đoạn mã này tạo một ứng dụng khách WiFi bằng các thư viện WiFi của Wio Terminal, rồi dùng ứng dụng đó để tạo một ứng dụng khách MQTT.

1. Bên dưới đoạn mã này, hãy thêm nội dung sau:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Hàm này kiểm tra kết nối với MQTT broker và kết nối lại nếu chưa được kết nối. Hàm liên tục lặp khi chưa có kết nối và thử kết nối bằng tên ứng dụng khách duy nhất được định nghĩa trong tệp tiêu đề cấu hình.

    If the connection fails, it retries after 5 seconds.

1. Thêm mã sau bên dưới hàm `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Đoạn mã này thiết lập MQTT broker cho ứng dụng khách, đồng thời thiết lập hàm callback khi nhận được tin nhắn. Sau đó, đoạn mã thử kết nối với broker.

1. Gọi hàm `createMQTTClient` trong hàm `setup` sau khi WiFi đã kết nối.

1. Thay toàn bộ hàm `loop` bằng nội dung sau:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Đoạn mã này bắt đầu bằng cách kết nối lại với MQTT broker. Các kết nối này có thể dễ dàng bị ngắt, vì vậy nên thường xuyên kiểm tra và kết nối lại nếu cần. Sau đó, đoạn mã gọi phương thức `loop` trên ứng dụng khách MQTT để xử lý mọi tin nhắn đến trên chủ đề đã đăng ký. Ứng dụng này chạy trên một luồng đơn, vì vậy không thể nhận tin nhắn trên một luồng nền; do đó, cần dành thời gian trên luồng chính để xử lý mọi tin nhắn đang chờ trên kết nối mạng.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Tải mã lên Wio Terminal và dùng Serial Monitor để xem thiết bị kết nối với WiFi và MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Bạn đã kết nối thành công thiết bị với một MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->