# Điều khiển đèn ngủ qua Internet - Wio Terminal

Trong phần này của bài học, bạn sẽ đăng ký nhận các lệnh được gửi từ một MQTT broker đến Wio Terminal của mình.

## Đăng ký nhận lệnh

Bước tiếp theo là đăng ký nhận các lệnh được gửi từ MQTT broker và phản hồi các lệnh đó.

### Nhiệm vụ

Đăng ký nhận lệnh.

1. Mở dự án đèn ngủ trong VS Code.

1. Thêm đoạn mã sau vào cuối tệp `config.h` để xác định tên chủ đề cho các lệnh:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Tên `SERVER_COMMAND_TOPIC` là chủ đề mà thiết bị sẽ đăng ký nhận để nhận các lệnh điều khiển LED.

1. Thêm dòng sau vào cuối hàm `reconnectMQTTClient` để đăng ký nhận chủ đề lệnh khi MQTT client kết nối lại:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Thêm đoạn mã sau bên dưới hàm `reconnectMQTTClient` .

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Hàm này sẽ là hàm callback mà MQTT client gọi khi nhận được tin nhắn từ máy chủ.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Thêm đoạn mã sau vào hàm `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Đoạn mã này đặt `clientCallback` làm hàm callback được gọi khi nhận được tin nhắn từ MQTT broker.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Tải mã lên Wio Terminal và dùng Serial Monitor để xem các mức ánh sáng được gửi đến MQTT broker.

1. Điều chỉnh các mức ánh sáng được thiết bị thực hoặc ảo của bạn phát hiện. Bạn sẽ thấy các tin nhắn được nhận và các lệnh được gửi trong terminal. Bạn cũng sẽ thấy LED bật và tắt tùy theo mức ánh sáng.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Bạn đã lập trình thành công thiết bị của mình để phản hồi các lệnh từ MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->