# Kết nối thiết bị IoT của bạn với đám mây - Wio Terminal

Trong phần này của bài học, bạn sẽ kết nối Wio Terminal với IoT Hub để gửi dữ liệu đo từ xa và nhận lệnh.

## Kết nối thiết bị với IoT Hub

Bước tiếp theo là kết nối thiết bị với IoT Hub.

### Nhiệm vụ - kết nối với IoT Hub

1. Mở `soil-moisture-sensor` dự án trong VS Code

1. Mở `platformio.ini` tệp. Xóa phần phụ thuộc vào thư viện `knolleary/PubSubClient` . Thư viện này được dùng để kết nối với máy chủ MQTT công cộng và không cần thiết khi kết nối với IoT Hub.

1. Thêm các phần phụ thuộc vào thư viện sau:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Thư viện `Seeed Arduino RTC` cung cấp mã để tương tác với đồng hồ thời gian thực trong Wio Terminal, dùng để theo dõi thời gian. Các thư viện còn lại cho phép thiết bị IoT của bạn kết nối với IoT Hub.

1. Thêm nội dung sau vào cuối `platformio.ini` tệp:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Thao tác này đặt cờ trình biên dịch cần thiết khi biên dịch mã Arduino IoT Hub.

1. Mở `config.h` tệp tiêu đề. Xóa tất cả cài đặt MQTT và thêm hằng số sau cho chuỗi kết nối của thiết bị:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Thay `<connection string>` bằng chuỗi kết nối của thiết bị mà bạn đã sao chép trước đó.

1. Kết nối với IoT Hub sử dụng mã thông báo dựa trên thời gian. Điều này có nghĩa là thiết bị IoT cần biết thời gian hiện tại. Không giống như các hệ điều hành như Windows, macOS hoặc Linux, vi điều khiển không tự động đồng bộ hóa thời gian hiện tại qua Internet. Do đó, bạn cần thêm mã để lấy thời gian hiện tại từ máy chủ [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Sau khi lấy được thời gian, có thể lưu thời gian đó vào đồng hồ thời gian thực trong Wio Terminal, nhờ vậy có thể yêu cầu thời gian chính xác vào lúc khác, với điều kiện thiết bị không bị mất nguồn. Thêm một tệp mới có tên `ntp.h` với mã sau:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Phần giải thích chi tiết về mã này nằm ngoài phạm vi của bài học. Mã định nghĩa một hàm có tên `initTime` để lấy thời gian hiện tại từ máy chủ NTP và dùng thời gian đó để đặt đồng hồ trên Wio Terminal.

1. Mở `main.cpp` tệp và xóa toàn bộ mã MQTT, bao gồm `PubSubClient.h` tệp tiêu đề, khai báo biến `PubSubClient` , các phương thức `reconnectMQTTClient` và `createMQTTClient` , cũng như mọi lệnh gọi các biến và phương thức này. Tệp này chỉ nên chứa mã để kết nối với WiFi, lấy độ ẩm đất và tạo tài liệu JSON chứa dữ liệu đó.

1. Thêm các chỉ thị `#include` sau vào đầu `main.cpp` tệp để đưa các tệp tiêu đề của thư viện IoT Hub vào và thiết lập thời gian:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Thêm lệnh gọi sau vào cuối hàm `setup` để đặt thời gian hiện tại:

    ```cpp
    initTime();
    ```

1. Thêm khai báo biến sau vào đầu tệp, ngay bên dưới các chỉ thị include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Thao tác này khai báo một `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, một trình xử lý kết nối với IoT Hub.

1. Bên dưới phần này, thêm mã sau:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Thao tác này khai báo một hàm callback sẽ được gọi khi trạng thái kết nối với IoT Hub thay đổi, chẳng hạn như khi kết nối hoặc ngắt kết nối. Trạng thái được gửi đến cổng nối tiếp.

1. Bên dưới phần này, thêm một hàm để kết nối với IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Mã này khởi tạo mã thư viện IoT Hub, sau đó tạo kết nối bằng chuỗi kết nối trong tệp tiêu đề `config.h` . Kết nối này dựa trên MQTT. Nếu kết nối không thành công, thông báo sẽ được gửi đến cổng nối tiếp - nếu thấy thông báo này trong đầu ra, hãy kiểm tra chuỗi kết nối. Cuối cùng, callback trạng thái kết nối được thiết lập.

1. Gọi hàm này trong hàm `setup` bên dưới lệnh gọi đến `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Giống như với ứng dụng khách MQTT, mã này chạy trên một luồng duy nhất nên cần thời gian để xử lý các thông điệp được gửi đến và gửi từ hub. Thêm nội dung sau vào đầu hàm `loop` để thực hiện việc này:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Biên dịch và tải mã này lên. Bạn sẽ thấy kết nối trong màn hình nối tiếp:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Trong đầu ra, bạn có thể thấy thời gian NTP được lấy, sau đó ứng dụng khách của thiết bị kết nối. Quá trình kết nối có thể mất vài giây, vì vậy bạn có thể thấy độ ẩm đất trong đầu ra trong khi thiết bị đang kết nối.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Gửi dữ liệu đo từ xa

Giờ đây khi thiết bị đã kết nối, bạn có thể gửi dữ liệu đo từ xa đến IoT Hub thay vì máy chủ MQTT.

### Nhiệm vụ - gửi dữ liệu đo từ xa

1. Thêm hàm sau phía trên hàm `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Mã này tạo một thông điệp IoT Hub từ chuỗi được truyền làm tham số, gửi thông điệp đến hub, sau đó dọn dẹp đối tượng thông điệp.

1. Gọi đoạn mã này trong hàm `loop` , ngay sau dòng gửi dữ liệu đo từ xa đến cổng nối tiếp:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Xử lý lệnh

Thiết bị của bạn cần xử lý lệnh từ mã máy chủ để điều khiển rơ-le. Lệnh này được gửi dưới dạng yêu cầu phương thức trực tiếp.

## Nhiệm vụ - xử lý yêu cầu phương thức trực tiếp

1. Thêm mã sau trước hàm `connectIoTHub` :

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Mã này định nghĩa một phương thức callback mà thư viện IoT Hub có thể gọi khi nhận được yêu cầu phương thức trực tiếp. Phương thức được yêu cầu được gửi trong tham số `method_name` . Hàm này in phương thức được gọi ra cổng nối tiếp, sau đó bật hoặc tắt rơ-le tùy theo tên phương thức.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Thêm mã sau vào cuối hàm `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Yêu cầu phương thức trực tiếp cần có phản hồi, gồm hai phần - nội dung phản hồi dưới dạng văn bản và mã trả về. Mã này sẽ tạo kết quả dưới dạng tài liệu JSON như sau:

    ```JSON
    {
        "Result": ""
    }
    ```

    Sau đó, nội dung này được sao chép vào tham số `response` , và kích thước của phản hồi này được đặt trong tham số `response_size` . Sau đó, mã này trả về `IOTHUB_CLIENT_OK` để cho biết phương thức đã được xử lý chính xác.

1. Kết nối callback bằng cách thêm nội dung sau vào cuối hàm `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Hàm `loop` sẽ gọi hàm `IoTHubDeviceClient_LL_DoWork` để xử lý các sự kiện do IoT Hub gửi đến. Hàm này chỉ được gọi mỗi 10 giây do `delay`, nghĩa là các phương thức trực tiếp chỉ được xử lý mỗi 10 giây. Để tăng hiệu quả, có thể chia khoảng chờ 10 giây thành nhiều khoảng chờ ngắn hơn, mỗi lần gọi `IoTHubDeviceClient_LL_DoWork` . Để thực hiện việc này, thêm mã sau phía trên hàm `loop` :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Mã này sẽ lặp đi lặp lại, gọi `IoTHubDeviceClient_LL_DoWork` và chờ 100 ms mỗi lần. Mã sẽ thực hiện việc này đủ số lần cần thiết để chờ trong khoảng thời gian được chỉ định trong tham số  `delay_time` . Điều này có nghĩa là thiết bị sẽ chờ tối đa 100 ms để xử lý các yêu cầu phương thức trực tiếp.

1. Trong hàm `loop` , xóa lệnh gọi đến `IoTHubDeviceClient_LL_DoWork`và thay lệnh gọi `delay(10000)` bằng nội dung sau để gọi hàm mới này:

    ```cpp
    work_delay(10000);
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Chương trình cảm biến độ ẩm đất của bạn đã kết nối với IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->