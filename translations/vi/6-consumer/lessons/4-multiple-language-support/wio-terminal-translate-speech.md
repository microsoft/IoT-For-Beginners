# Dịch lời nói - Wio Terminal

Trong phần này của bài học, bạn sẽ viết mã để dịch văn bản bằng dịch vụ Translator.

## Chuyển văn bản thành lời nói bằng dịch vụ Translator

REST API của dịch vụ speech không hỗ trợ dịch trực tiếp; thay vào đó, bạn có thể dùng dịch vụ Translator để dịch văn bản do dịch vụ speech to text tạo ra và văn bản của phản hồi được đọc thành tiếng. Dịch vụ này có REST API mà bạn có thể dùng để dịch văn bản, nhưng để dễ sử dụng hơn, chức năng này sẽ được bọc trong một HTTP trigger khác trong ứng dụng functions của bạn.

### Tác vụ - tạo một hàm không máy chủ để dịch văn bản

1. Mở `smart-timer-trigger` dự án trong VS Code và mở terminal, đảm bảo môi trường ảo đã được kích hoạt. Nếu chưa, hãy đóng rồi tạo lại terminal.

1. Mở tệp `local.settings.json` và thêm các cài đặt cho khóa API và vị trí của Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Thay `<key>` bằng khóa API của tài nguyên dịch vụ Translator. Thay `<location>` bằng vị trí bạn đã dùng khi tạo tài nguyên dịch vụ Translator.

1. Thêm một HTTP trigger mới vào ứng dụng này, đặt tên là `translate-text` bằng cách chạy lệnh sau trong terminal của VS Code tại thư mục gốc của dự án ứng dụng functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Lệnh này sẽ tạo một HTTP trigger có tên `translate-text`.

1. Thay nội dung của tệp `__init__.py` trong thư mục `translate-text` bằng nội dung sau:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Mã này trích xuất văn bản và các ngôn ngữ từ yêu cầu HTTP. Sau đó, mã gửi yêu cầu đến REST API của Translator, truyền các ngôn ngữ dưới dạng tham số URL và văn bản cần dịch trong phần thân yêu cầu. Cuối cùng, bản dịch được trả về.

1. Chạy ứng dụng functions cục bộ. Sau đó, bạn có thể gọi ứng dụng bằng một công cụ như curl, tương tự như cách bạn đã kiểm tra HTTP trigger `text-to-timer` . Đảm bảo truyền văn bản cần dịch và các ngôn ngữ trong phần thân JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Ví dụ này dịch *Définir une minuterie de 30 secondes* từ tiếng Pháp sang tiếng Anh-Mỹ. Kết quả trả về sẽ là *Set a 30-second timer*.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tác vụ - dùng hàm Translator để dịch văn bản

1. Mở dự án `smart-timer` trong VS Code nếu dự án chưa được mở.

1. Bộ hẹn giờ thông minh của bạn sẽ được thiết lập với 2 ngôn ngữ - ngôn ngữ của máy chủ đã được dùng để huấn luyện LUIS ((ngôn ngữ này cũng được dùng để tạo các thông báo đọc cho người dùng)), và ngôn ngữ người dùng nói. Cập nhật hằng số `LANGUAGE` trong tệp tiêu đề `config.h` thành ngôn ngữ người dùng sẽ nói, rồi thêm một hằng số mới có tên `SERVER_LANGUAGE` cho ngôn ngữ dùng để huấn luyện LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Thay `<user language>` bằng tên locale của ngôn ngữ bạn sẽ nói, chẳng hạn như `fr-FR` cho tiếng Pháp hoặc `zn-HK` cho tiếng Quảng Đông.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/vi/bing-translate.348aa796d6efe2a9.webp)

1. Thêm khóa API và vị trí của Translator bên dưới `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Thay `<KEY>` bằng khóa API của tài nguyên dịch vụ Translator. Thay `<LOCATION>` bằng vị trí bạn đã dùng khi tạo tài nguyên dịch vụ Translator.

1. Thêm URL của trigger Translator bên dưới `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Thay `<URL>` bằng URL của HTTP trigger `translate-text` trong ứng dụng functions của bạn. Giá trị này sẽ giống với giá trị của `TEXT_TO_TIMER_FUNCTION_URL`, ngoại trừ tên hàm là `translate-text` thay vì `text-to-timer`.

1. Thêm một tệp mới vào thư mục `src` có tên là `text_translator.h`.

1. Tệp `text_translator.h` tiêu đề mới này sẽ chứa một lớp để dịch văn bản. Thêm nội dung sau vào tệp này để khai báo lớp:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Đoạn mã này khai báo lớp `TextTranslator` cùng với một thể hiện của lớp này. Lớp có một trường duy nhất dành cho WiFi client.

1. Trong phần `public` của lớp này, thêm một phương thức để dịch văn bản:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Phương thức này nhận ngôn ngữ cần dịch từ và ngôn ngữ cần dịch sang. Khi xử lý lời nói, lời nói sẽ được dịch từ ngôn ngữ của người dùng sang ngôn ngữ của máy chủ LUIS; khi đưa ra phản hồi, văn bản sẽ được dịch từ ngôn ngữ của máy chủ LUIS sang ngôn ngữ của người dùng.

1. Trong phương thức này, thêm mã để tạo phần thân JSON chứa văn bản cần dịch và các ngôn ngữ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Bên dưới đoạn này, thêm mã sau để gửi phần thân đến ứng dụng hàm không máy chủ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Tiếp theo, thêm mã để nhận phản hồi:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Cuối cùng, thêm mã để đóng kết nối và trả về văn bản đã dịch:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tác vụ - dịch lời nói được nhận dạng và các phản hồi

1. Mở tệp `main.cpp` .

1. Thêm chỉ thị include ở đầu tệp cho `TextTranslator` tệp tiêu đề của lớp:

    ```cpp
    #include "text_translator.h"
    ```

1. Câu được nói khi đặt hoặc hết thời gian hẹn giờ cần được dịch. Để thực hiện việc này, thêm dòng sau làm dòng đầu tiên của hàm `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Thao tác này sẽ dịch văn bản sang ngôn ngữ của người dùng.

1. Trong hàm `processAudio` , văn bản được lấy từ âm thanh đã ghi bằng lệnh gọi `String text = speechToText.convertSpeechToText();` . Sau lệnh gọi này, hãy dịch văn bản:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Thao tác này sẽ dịch văn bản từ ngôn ngữ của người dùng sang ngôn ngữ được dùng trên máy chủ.

1. Biên dịch mã này, tải mã lên Wio Terminal và kiểm tra bằng serial monitor. Khi thấy `Ready` trong serial monitor, nhấn nút C (nút ở bên trái, gần công tắc nguồn nhất), rồi nói. Đảm bảo ứng dụng functions của bạn đang chạy và yêu cầu đặt hẹn giờ bằng ngôn ngữ của người dùng, bằng cách tự nói ngôn ngữ đó hoặc dùng ứng dụng dịch.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Chương trình hẹn giờ đa ngôn ngữ của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->