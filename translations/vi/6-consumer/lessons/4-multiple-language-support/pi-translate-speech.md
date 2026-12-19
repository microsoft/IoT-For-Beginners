# Dịch lời nói - Raspberry Pi

Trong phần này của bài học, bạn sẽ viết mã để dịch văn bản bằng dịch vụ dịch thuật.

## Chuyển văn bản thành lời nói bằng dịch vụ dịch thuật

REST API của dịch vụ giọng nói không hỗ trợ dịch trực tiếp. Thay vào đó, bạn có thể dùng dịch vụ Translator để dịch văn bản được tạo bởi dịch vụ chuyển lời nói thành văn bản và văn bản của phản hồi được nói ra. Dịch vụ này có REST API mà bạn có thể dùng để dịch văn bản.

### Nhiệm vụ - dùng tài nguyên Translator để dịch văn bản

1. Bộ hẹn giờ thông minh của bạn sẽ được thiết lập với 2 ngôn ngữ - ngôn ngữ của máy chủ đã được dùng để huấn luyện LUIS (ngôn ngữ này cũng được dùng để tạo các thông điệp nói với người dùng), và ngôn ngữ mà người dùng nói. Cập nhật `language` biến thành ngôn ngữ mà người dùng sẽ nói, rồi thêm một biến mới có tên `server_language` cho ngôn ngữ được dùng để huấn luyện LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Thay thế `<user language>` bằng tên miền địa phương của ngôn ngữ bạn sẽ nói, ví dụ `fr-FR` cho tiếng Pháp, hoặc `zn-HK` cho tiếng Quảng Đông.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/vi/bing-translate.348aa796d6efe2a9.webp)

1. Thêm khóa API của Translator bên dưới `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Thay thế `<key>` bằng khóa API của tài nguyên dịch vụ Translator của bạn.

1. Phía trên `say` hàm, hãy định nghĩa một `translate_text` hàm để dịch văn bản từ ngôn ngữ máy chủ sang ngôn ngữ người dùng:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Ngôn ngữ nguồn và ngôn ngữ đích được truyền vào hàm này - ứng dụng của bạn cần chuyển từ ngôn ngữ người dùng sang ngôn ngữ máy chủ khi nhận dạng lời nói, và từ ngôn ngữ máy chủ sang ngôn ngữ người dùng khi đưa ra phản hồi bằng lời nói.

1. Bên trong hàm này, hãy định nghĩa URL và các tiêu đề cho lệnh gọi REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL của API này không phụ thuộc vào vị trí; thay vào đó, vị trí được truyền vào dưới dạng tiêu đề. Khóa API được dùng trực tiếp, vì vậy không giống như dịch vụ giọng nói, bạn không cần lấy mã thông báo truy cập từ API cấp mã thông báo.

1. Bên dưới phần này, hãy định nghĩa các tham số và nội dung cho lệnh gọi:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Phần `params` định nghĩa các tham số cần truyền cho lệnh gọi API, bao gồm ngôn ngữ nguồn và ngôn ngữ đích. Lệnh gọi này sẽ dịch văn bản trong ngôn ngữ `from` sang ngôn ngữ `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Gọi REST API và nhận phản hồi:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Phản hồi nhận được là một mảng JSON, với một mục chứa các bản dịch. Mục này có một mảng chứa bản dịch của tất cả các mục được truyền trong nội dung.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Trả về thuộc tính `test` từ bản dịch đầu tiên của mục đầu tiên trong mảng:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Cập nhật `while True` vòng lặp để dịch văn bản từ lệnh gọi sang `convert_speech_to_text` từ ngôn ngữ người dùng sang ngôn ngữ máy chủ:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Đoạn mã này cũng in phiên bản gốc và phiên bản đã dịch của văn bản ra bảng điều khiển.

1. Cập nhật `say` hàm để dịch văn bản cần nói từ ngôn ngữ máy chủ sang ngôn ngữ người dùng:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Đoạn mã này cũng in phiên bản gốc và phiên bản đã dịch của văn bản ra bảng điều khiển.

1. Chạy mã của bạn. Đảm bảo ứng dụng hàm đang chạy, rồi yêu cầu đặt hẹn giờ bằng ngôn ngữ người dùng, bằng cách tự nói ngôn ngữ đó hoặc dùng ứng dụng dịch thuật.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Do có nhiều cách diễn đạt khác nhau giữa các ngôn ngữ, bản dịch bạn nhận được có thể hơi khác so với các ví dụ bạn đã cung cấp cho LUIS. Nếu vậy, hãy thêm ví dụ vào LUIS, huấn luyện lại rồi phát hành lại mô hình.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Chương trình hẹn giờ đa ngôn ngữ của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->