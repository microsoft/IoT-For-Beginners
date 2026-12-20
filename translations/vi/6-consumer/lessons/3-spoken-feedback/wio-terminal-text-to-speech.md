# Chuyển văn bản thành giọng nói - Wio Terminal

Trong phần này của bài học, bạn sẽ chuyển văn bản thành giọng nói để cung cấp phản hồi bằng lời.

## Chuyển văn bản thành giọng nói

SDK dịch vụ giọng nói mà bạn đã dùng trong bài học trước để chuyển giọng nói thành văn bản cũng có thể được dùng để chuyển văn bản trở lại thành giọng nói.

## Lấy danh sách giọng nói

Khi yêu cầu tạo giọng nói, bạn cần chỉ định giọng sẽ dùng, vì giọng nói có thể được tạo bằng nhiều giọng khác nhau. Mỗi ngôn ngữ hỗ trợ một loạt giọng nói khác nhau; bạn có thể lấy danh sách các giọng được hỗ trợ cho từng ngôn ngữ từ SDK dịch vụ giọng nói. Những hạn chế của vi điều khiển bắt đầu trở thành vấn đề ở đây - lệnh gọi để lấy danh sách giọng nói được dịch vụ chuyển văn bản thành giọng nói hỗ trợ trả về một tài liệu JSON có kích thước hơn 77KB, quá lớn để Wio Terminal xử lý. Tại thời điểm viết bài, danh sách đầy đủ có 215 giọng nói, mỗi giọng được định nghĩa bằng một tài liệu JSON như sau:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

JSON này dành cho giọng nói **Aria** có nhiều kiểu giọng khác nhau. Khi chuyển văn bản thành giọng nói, tất cả những gì cần thiết là tên ngắn, `en-US-AriaNeural`.

Thay vì tải xuống và giải mã toàn bộ danh sách này trên vi điều khiển, bạn sẽ cần viết thêm một ít mã không máy chủ để lấy danh sách giọng nói cho ngôn ngữ bạn đang dùng, rồi gọi mã này từ Wio Terminal. Sau đó, mã của bạn có thể chọn một giọng nói phù hợp trong danh sách, chẳng hạn như giọng đầu tiên tìm thấy.

### Tác vụ - tạo hàm không máy chủ để lấy danh sách giọng nói

1. Mở `smart-timer-trigger` dự án trong VS Code và mở terminal, đảm bảo môi trường ảo đã được kích hoạt. Nếu chưa, hãy đóng rồi tạo lại terminal.

1. Mở tệp `local.settings.json` và thêm cài đặt cho khóa API giọng nói và vị trí:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Thay `<key>` bằng khóa API của tài nguyên dịch vụ giọng nói của bạn. Thay `<location>` bằng vị trí bạn đã dùng khi tạo tài nguyên dịch vụ giọng nói.

1. Thêm một HTTP trigger mới vào ứng dụng này với tên `get-voices` bằng lệnh sau trong terminal VS Code, tại thư mục gốc của dự án ứng dụng functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Lệnh này sẽ tạo một HTTP trigger có tên `get-voices`.

1. Thay nội dung của tệp `__init__.py` trong thư mục `get-voices` bằng nội dung sau:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Mã này gửi một yêu cầu HTTP đến điểm cuối để lấy danh sách giọng nói. Danh sách giọng nói này là một khối JSON lớn, chứa giọng nói cho tất cả ngôn ngữ, vì vậy các giọng nói dành cho ngôn ngữ được truyền trong phần thân yêu cầu sẽ được lọc ra, sau đó tên ngắn được trích xuất và trả về dưới dạng danh sách JSON. Tên ngắn là giá trị cần thiết để chuyển văn bản thành giọng nói, vì vậy chỉ giá trị này được trả về.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Chạy ứng dụng function cục bộ. Sau đó, bạn có thể gọi ứng dụng bằng công cụ như curl theo cách tương tự như khi kiểm thử HTTP trigger `text-to-timer` . Hãy nhớ truyền ngôn ngữ dưới dạng phần thân JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Thay `<language>` bằng ngôn ngữ của bạn, chẳng hạn như `en-GB`, hoặc `zh-CN`.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tác vụ - lấy giọng nói từ Wio Terminal

1. Mở `smart-timer` dự án trong VS Code nếu dự án chưa được mở.

1. Mở tệp `config.h` header và thêm URL cho ứng dụng function của bạn:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Thay `<URL>` bằng URL của HTTP trigger `get-voices` trong ứng dụng function của bạn. Giá trị này sẽ giống với giá trị của `TEXT_TO_TIMER_FUNCTION_URL`, ngoại trừ tên hàm là `get-voices` thay vì `text-to-timer`.

1. Tạo một tệp mới trong thư mục `src` có tên là `text_to_speech.h`. Tệp này sẽ được dùng để định nghĩa lớp chuyển văn bản thành giọng nói.

1. Thêm các chỉ thị include sau vào đầu tệp `text_to_speech.h` mới:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Thêm đoạn mã sau bên dưới để khai báo lớp `TextToSpeech` , cùng với một đối tượng có thể dùng trong phần còn lại của ứng dụng:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Để gọi ứng dụng functions, bạn cần khai báo một WiFi client. Thêm nội dung sau vào phần `private` của lớp:

    ```cpp
    WiFiClient _client;
    ```

1. Trong phần `private` , thêm một trường cho giọng nói được chọn:

    ```cpp
    String _voice;
    ```

1. Trong phần `public` , thêm một hàm `init` để lấy giọng nói đầu tiên:

    ```cpp
    void init()
    {
    }
    ```

1. Để lấy danh sách giọng nói, cần gửi một tài liệu JSON chứa ngôn ngữ đến ứng dụng function. Thêm đoạn mã sau vào hàm `init` để tạo tài liệu JSON này:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Tiếp theo, tạo một `HTTPClient`, sau đó dùng nó để gọi ứng dụng functions và lấy danh sách giọng nói bằng cách gửi tài liệu JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Bên dưới đoạn này, thêm mã để kiểm tra mã phản hồi và nếu mã là 200 (thành công), hãy trích xuất danh sách giọng nói và lấy giọng đầu tiên trong danh sách:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Sau đó, kết thúc kết nối HTTP client:

    ```cpp
    httpClient.end();
    ```

1. Mở tệp `main.cpp` và thêm chỉ thị include sau ở đầu tệp để đưa tệp header mới này vào:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Trong hàm `setup` , bên dưới lệnh gọi đến `speechToText.init();`, thêm nội dung sau để khởi tạo lớp `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Biên dịch mã này, tải lên Wio Terminal và kiểm tra qua màn hình nối tiếp. Đảm bảo ứng dụng function đang chạy.

    Bạn sẽ thấy danh sách giọng nói hiện có được trả về từ ứng dụng function, cùng với giọng nói đã chọn.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Chuyển văn bản thành giọng nói

Sau khi có giọng nói để sử dụng, bạn có thể dùng nó để chuyển văn bản thành giọng nói. Các giới hạn bộ nhớ tương tự như với danh sách giọng nói cũng áp dụng khi chuyển văn bản thành giọng nói, vì vậy bạn sẽ cần ghi âm thanh vào thẻ SD để sẵn sàng phát qua ReSpeaker.

> 💁 Trong các bài học trước của dự án này, bạn đã dùng bộ nhớ flash để lưu giọng nói thu từ micrô. Bài học này dùng thẻ SD vì phát âm thanh từ thẻ dễ dàng hơn bằng các thư viện âm thanh Seeed.

Cũng cần cân nhắc một hạn chế khác: dữ liệu âm thanh mà dịch vụ giọng nói cung cấp và các định dạng mà Wio Terminal hỗ trợ. Không giống máy tính thông thường, thư viện âm thanh dành cho vi điều khiển có thể bị hạn chế đáng kể về các định dạng âm thanh được hỗ trợ. Ví dụ, thư viện Seeed Arduino Audio có thể phát âm thanh qua ReSpeaker chỉ hỗ trợ tốc độ lấy mẫu 44.1KHz. Dịch vụ giọng nói Azure có thể cung cấp âm thanh ở nhiều định dạng, nhưng không định dạng nào sử dụng tốc độ lấy mẫu này; chúng chỉ cung cấp 8KHz, 16KHz, 24KHz và 48KHz. Điều này có nghĩa là âm thanh cần được lấy mẫu lại về 44.1KHz, một việc đòi hỏi nhiều tài nguyên hơn mức Wio Terminal có, đặc biệt là bộ nhớ.

Khi cần xử lý dữ liệu theo cách này, thường nên dùng mã không máy chủ, nhất là khi dữ liệu được lấy qua một lệnh gọi web. Wio Terminal có thể gọi một hàm không máy chủ và truyền vào văn bản cần chuyển đổi; hàm không máy chủ vừa có thể gọi dịch vụ giọng nói để chuyển văn bản thành giọng nói, vừa lấy mẫu lại âm thanh về tốc độ lấy mẫu cần thiết. Sau đó, hàm có thể trả về âm thanh theo định dạng mà Wio Terminal cần để lưu vào thẻ SD và phát qua ReSpeaker.

### Tác vụ - tạo hàm không máy chủ để chuyển văn bản thành giọng nói

1. Mở `smart-timer-trigger` dự án trong VS Code và mở terminal, đảm bảo môi trường ảo đã được kích hoạt. Nếu chưa, hãy đóng rồi tạo lại terminal.

1. Thêm một HTTP trigger mới vào ứng dụng này với tên `text-to-speech` bằng lệnh sau trong terminal VS Code, tại thư mục gốc của dự án ứng dụng functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Lệnh này sẽ tạo một HTTP trigger có tên `text-to-speech`.

1. Gói [librosa](https://librosa.org) Pip có các hàm để lấy mẫu lại âm thanh, vì vậy hãy thêm gói này vào tệp `requirements.txt` :

    ```sh
    librosa
    ```

    Sau khi thêm xong, hãy cài đặt các gói Pip bằng lệnh sau trong terminal VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Nếu đang dùng Linux, bao gồm cả Raspberry Pi OS, bạn có thể cần cài đặt `libsndfile` bằng lệnh sau:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Để chuyển văn bản thành giọng nói, bạn không thể dùng trực tiếp khóa API giọng nói; thay vào đó, bạn cần yêu cầu mã thông báo truy cập và dùng khóa API để xác thực yêu cầu mã thông báo truy cập. Mở tệp `__init__.py` trong thư mục `text-to-speech` và thay toàn bộ mã trong đó bằng nội dung sau:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Đoạn mã này định nghĩa các hằng số cho vị trí và khóa giọng nói, được đọc từ phần cài đặt. Sau đó, đoạn mã định nghĩa hàm `get_access_token` để lấy mã thông báo truy cập cho dịch vụ giọng nói.

1. Bên dưới đoạn mã này, thêm nội dung sau:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Đoạn mã này định nghĩa HTTP trigger chuyển văn bản thành giọng nói. Mã trích xuất văn bản cần chuyển đổi, ngôn ngữ và giọng nói từ phần thân JSON của yêu cầu, tạo SSML để yêu cầu tạo giọng nói, sau đó gọi REST API thích hợp và xác thực bằng mã thông báo truy cập. Lệnh gọi REST API này trả về âm thanh được mã hóa dưới dạng tệp WAV mono 16-bit, 48KHz, được xác định bởi giá trị `playback_format`, giá trị này được gửi trong lệnh gọi REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Chạy ứng dụng function cục bộ hoặc triển khai ứng dụng lên đám mây. Sau đó, bạn có thể gọi ứng dụng bằng công cụ như curl theo cách tương tự như khi kiểm thử HTTP trigger `text-to-timer` . Hãy nhớ truyền ngôn ngữ, giọng nói và văn bản dưới dạng phần thân JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Thay `<language>` bằng ngôn ngữ của bạn, chẳng hạn như `en-GB`, hoặc `zh-CN`. Thay `<voice>` bằng giọng nói bạn muốn dùng. Thay `<text>` bằng văn bản bạn muốn chuyển thành giọng nói. Bạn có thể lưu đầu ra vào tệp và phát bằng bất kỳ trình phát âm thanh nào có thể phát tệp WAV.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Lệnh này sẽ lưu âm thanh vào `hello.wav` trong thư mục hiện tại.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tác vụ - lấy giọng nói từ Wio Terminal

1. Mở `smart-timer` dự án trong VS Code nếu dự án chưa được mở.

1. Mở tệp `config.h` header và thêm URL cho ứng dụng function của bạn:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Thay `<URL>` bằng URL của HTTP trigger `text-to-speech` trong ứng dụng function của bạn. Giá trị này sẽ giống với giá trị của `TEXT_TO_TIMER_FUNCTION_URL`, ngoại trừ tên hàm là `text-to-speech` thay vì `text-to-timer`.

1. Mở tệp `text_to_speech.h` header và thêm phương thức sau vào phần `public` của lớp `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Trong phương thức `convertTextToSpeech` , thêm đoạn mã sau để tạo JSON gửi đến ứng dụng function:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Đoạn mã này ghi ngôn ngữ, giọng nói và văn bản vào tài liệu JSON, sau đó tuần tự hóa tài liệu thành chuỗi.

1. Bên dưới đoạn này, thêm mã sau để gọi ứng dụng function:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Đoạn mã này tạo một HTTPClient, sau đó gửi yêu cầu POST bằng tài liệu JSON đến HTTP trigger chuyển văn bản thành giọng nói.

1. Nếu lệnh gọi thành công, dữ liệu nhị phân thô được trả về từ ứng dụng function có thể được truyền vào tệp trên thẻ SD. Thêm đoạn mã sau để thực hiện việc này:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Đoạn mã này kiểm tra phản hồi và nếu mã là 200 (thành công), dữ liệu nhị phân sẽ được truyền vào một tệp ở thư mục gốc của thẻ SD có tên là `SPEECH.WAV`.

1. Ở cuối phương thức này, hãy đóng kết nối HTTP:

    ```cpp
    httpClient.end();
    ```

1. Văn bản cần đọc giờ đây có thể được chuyển thành âm thanh. Trong `main.cpp` tệp, hãy thêm dòng sau vào cuối hàm `say` để chuyển văn bản cần đọc thành âm thanh:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Nhiệm vụ - phát âm thanh từ Wio Terminal

**Sắp ra mắt**

## Triển khai ứng dụng Functions của bạn lên đám mây

Lý do chạy ứng dụng Functions cục bộ là vì `librosa` gói Pip trên Linux phụ thuộc vào một thư viện không được cài đặt theo mặc định và cần được cài đặt trước khi ứng dụng Functions có thể chạy. Ứng dụng Functions là ứng dụng không máy chủ - bạn không thể tự quản lý máy chủ nào, vì vậy không có cách nào để cài đặt trước thư viện này.

Thay vào đó, cách thực hiện là triển khai ứng dụng Functions của bạn bằng một vùng chứa Docker. Đám mây sẽ triển khai vùng chứa này bất cứ khi nào cần khởi chạy một phiên bản mới của ứng dụng Functions (chẳng hạn như khi nhu cầu vượt quá tài nguyên hiện có, hoặc khi ứng dụng Functions không được sử dụng trong một thời gian và bị tắt).

Bạn có thể tìm thấy hướng dẫn thiết lập ứng dụng Functions và triển khai qua Docker trong tài liệu [tạo hàm trên Linux bằng vùng chứa tùy chỉnh trên Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Sau khi triển khai xong, bạn có thể chuyển mã Wio Terminal của mình để truy cập hàm này:

1. Thêm chứng chỉ Azure Functions vào `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Thay tất cả các câu lệnh include của `<WiFiClient.h>` thành `<WiFiClientSecure.h>`.

1. Thay đổi tất cả `WiFiClient` trường thành `WiFiClientSecure`.

1. Trong mọi lớp có `WiFiClientSecure` trường, hãy thêm hàm khởi tạo và thiết lập chứng chỉ trong hàm khởi tạo đó:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->