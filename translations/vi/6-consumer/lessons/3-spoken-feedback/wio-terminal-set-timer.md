# Đặt hẹn giờ - Wio Terminal

Trong phần này của bài học, bạn sẽ gọi mã serverless để nhận dạng lời nói và đặt hẹn giờ trên Wio Terminal dựa trên kết quả.

## Đặt hẹn giờ

Văn bản nhận được từ lệnh gọi chuyển giọng nói thành văn bản cần được gửi đến mã serverless để LUIS xử lý, từ đó trả về số giây của bộ hẹn giờ. Có thể dùng số giây này để đặt hẹn giờ.

Vi điều khiển không hỗ trợ sẵn nhiều luồng trong Arduino, nên không có các lớp hẹn giờ tiêu chuẩn như khi lập trình bằng Python hoặc các ngôn ngữ cấp cao khác. Thay vào đó, bạn có thể dùng các thư viện hẹn giờ hoạt động bằng cách đo thời gian đã trôi qua trong `loop` hàm, rồi gọi các hàm khi hết thời gian.

### Nhiệm vụ - gửi văn bản đến hàm serverless

1. Mở `smart-timer` dự án trong VS Code nếu chưa mở.

1. Mở `config.h` tệp tiêu đề và thêm URL của ứng dụng hàm:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Thay thế `<URL>` bằng URL của ứng dụng hàm mà bạn lấy được ở bước cuối cùng của bài học trước, trỏ đến địa chỉ IP của máy cục bộ đang chạy ứng dụng hàm.

1. Tạo một tệp mới trong thư mục `src` có tên `language_understanding.h`. Tệp này sẽ được dùng để định nghĩa một lớp gửi lời nói đã nhận dạng đến ứng dụng hàm để chuyển thành số giây bằng LUIS.

1. Thêm nội dung sau vào đầu tệp này:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Nội dung này bao gồm một số tệp tiêu đề cần thiết.

1. Định nghĩa một lớp có tên là `LanguageUnderstanding`, rồi khai báo một thể hiện của lớp này:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Để gọi ứng dụng hàm, bạn cần khai báo một ứng dụng WiFi. Thêm nội dung sau vào phần `private` của lớp:

    ```cpp
    WiFiClient _client;
    ```

1. Trong phần `public` khai báo một phương thức có tên là `GetTimerDuration` để gọi ứng dụng hàm:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Trong phương thức `GetTimerDuration` thêm đoạn mã sau để tạo JSON sẽ được gửi đến ứng dụng hàm:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Đoạn mã này chuyển văn bản được truyền vào phương thức `GetTimerDuration` thành JSON như sau:

    ```json
    {
        "text" : "<text>"
    }
    ```

    trong đó `<text>` là văn bản được truyền đến hàm.

1. Bên dưới đoạn này, thêm mã sau để gọi ứng dụng hàm:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Đoạn mã này gửi yêu cầu POST đến ứng dụng hàm, truyền phần nội dung JSON và nhận mã phản hồi.

1. Thêm đoạn mã sau bên dưới:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Đoạn mã này kiểm tra mã phản hồi. Nếu mã là 200 (thành công), thì số giây của bộ hẹn giờ được lấy từ nội dung phản hồi. Nếu không, lỗi sẽ được gửi đến màn hình nối tiếp và số giây được đặt thành 0.

1. Thêm đoạn mã sau vào cuối phương thức này để đóng kết nối HTTP và trả về số giây:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Trong tệp `main.cpp` thêm tệp tiêu đề mới này:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Ở cuối hàm `processAudio` gọi phương thức `GetTimerDuration` để lấy thời lượng hẹn giờ:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Đoạn mã này chuyển văn bản từ lời gọi đến lớp `SpeechToText` thành số giây của bộ hẹn giờ.

### Nhiệm vụ - đặt hẹn giờ

Có thể dùng số giây để đặt hẹn giờ.

1. Thêm phần phụ thuộc thư viện sau vào tệp `platformio.ini` để thêm thư viện đặt hẹn giờ:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Thêm chỉ thị include cho thư viện này vào tệp `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Phía trên hàm `processAudio` thêm đoạn mã sau:

    ```cpp
    auto timer = timer_create_default();
    ```

    Đoạn mã này khai báo một bộ hẹn giờ có tên là `timer`.

1. Bên dưới đoạn này, thêm mã sau:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Hàm `say` này cuối cùng sẽ chuyển văn bản thành giọng nói, nhưng hiện tại chỉ ghi văn bản được truyền vào ra màn hình nối tiếp.

1. Bên dưới hàm `say` thêm đoạn mã sau:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Đây là hàm gọi lại sẽ được gọi khi bộ hẹn giờ hết hạn. Hàm này nhận một thông báo cần nói khi bộ hẹn giờ hết hạn. Bộ hẹn giờ có thể lặp lại, và điều này được điều khiển bằng giá trị trả về của hàm gọi lại này - giá trị trả về là `false`, để báo cho bộ hẹn giờ không chạy lại.

1. Thêm đoạn mã sau vào cuối hàm `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Đoạn mã này kiểm tra tổng số giây; nếu bằng 0, hàm sẽ trả về để không đặt bộ hẹn giờ nào. Sau đó, mã chuyển tổng số giây thành phút và giây.

1. Bên dưới đoạn mã này, thêm nội dung sau để tạo thông báo cho biết khi bộ hẹn giờ bắt đầu:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Bên dưới đoạn này, thêm mã tương tự để tạo thông báo khi bộ hẹn giờ kết thúc:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Sau đó, phát thông báo bộ hẹn giờ đã bắt đầu:

    ```cpp
    say(begin_message);
    ```

1. Ở cuối hàm này, khởi động bộ hẹn giờ:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Thao tác này kích hoạt bộ hẹn giờ. Bộ hẹn giờ được thiết lập bằng mili giây, nên tổng số giây được nhân với 1.000 để chuyển thành mili giây. Hàm `timerExpired` được truyền làm hàm gọi lại, còn `end_message` được truyền làm đối số cho hàm gọi lại. Hàm gọi lại này chỉ nhận `void *` đối số, nên chuỗi sẽ được chuyển đổi cho phù hợp.

1. Cuối cùng, bộ hẹn giờ cần được *nhịp*, và việc này được thực hiện trong hàm `loop` . Thêm đoạn mã sau vào cuối hàm `loop` :

    ```cpp
    timer.tick();
    ```

1. Biên dịch mã này, tải lên Wio Terminal và thử nghiệm qua màn hình nối tiếp. Khi thấy `Ready` trên màn hình nối tiếp, hãy nhấn nút C (nút ở bên trái, gần công tắc nguồn nhất), rồi nói. Âm thanh trong 4 giây sẽ được ghi lại, chuyển thành văn bản rồi gửi đến ứng dụng hàm của bạn, sau đó bộ hẹn giờ sẽ được đặt. Đảm bảo ứng dụng hàm đang chạy cục bộ.

    Bạn sẽ thấy thời điểm bộ hẹn giờ bắt đầu và kết thúc.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Chương trình hẹn giờ của bạn đã chạy thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->