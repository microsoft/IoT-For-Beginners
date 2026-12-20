# Dịch lời nói - Virtual IoT Device

Trong phần này của bài học, bạn sẽ viết mã để dịch lời nói khi chuyển thành văn bản bằng dịch vụ Speech, sau đó dịch văn bản bằng dịch vụ Translator trước khi tạo phản hồi bằng giọng nói.

## Dùng dịch vụ Speech để dịch lời nói

Dịch vụ Speech có thể nhận lời nói và không chỉ chuyển thành văn bản bằng cùng ngôn ngữ mà còn dịch kết quả sang các ngôn ngữ khác.

### Nhiệm vụ - dùng dịch vụ Speech để dịch lời nói

1. Mở `smart-timer` dự án trong VS Code và đảm bảo môi trường ảo đã được tải trong terminal.

1. Thêm các câu lệnh import sau bên dưới những câu lệnh import hiện có:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Thao tác này nhập các lớp được dùng để dịch lời nói và một thư viện `requests` sẽ được dùng để gọi dịch vụ Translator ở phần sau của bài học này.

1. Bộ hẹn giờ thông minh của bạn sẽ có 2 ngôn ngữ được thiết lập - ngôn ngữ của máy chủ đã được dùng để huấn luyện LUIS (ngôn ngữ này cũng được dùng để tạo các thông báo sẽ đọc cho người dùng nghe), và ngôn ngữ người dùng nói. Cập nhật `language` biến thành ngôn ngữ mà người dùng sẽ nói, rồi thêm một biến mới có tên `server_language` cho ngôn ngữ được dùng để huấn luyện LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Thay `<user language>` bằng tên locale của ngôn ngữ bạn sẽ nói, chẳng hạn như `fr-FR` đối với tiếng Pháp hoặc `zn-HK` đối với tiếng Quảng Đông.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/vi/bing-translate.348aa796d6efe2a9.webp)

1. Thay thế các khai báo `recognizer_config` và `recognizer` bằng nội dung sau:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Thao tác này tạo cấu hình dịch để nhận dạng lời nói bằng ngôn ngữ của người dùng, đồng thời tạo bản dịch sang ngôn ngữ của người dùng và máy chủ. Sau đó, cấu hình này được dùng để tạo bộ nhận dạng dịch - một bộ nhận dạng lời nói có thể dịch kết quả nhận dạng lời nói sang nhiều ngôn ngữ.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Cập nhật `recognized` hàm, thay thế toàn bộ nội dung của hàm bằng nội dung sau:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Mã này kiểm tra xem sự kiện nhận dạng có được kích hoạt do lời nói đã được dịch hay không (sự kiện này có thể được kích hoạt vào những thời điểm khác, chẳng hạn như khi lời nói được nhận dạng nhưng không được dịch). Nếu lời nói đã được dịch, mã sẽ tìm bản dịch trong từ điển `args.result.translations` khớp với ngôn ngữ của máy chủ.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Chạy mã này để kiểm tra bản dịch. Đảm bảo ứng dụng hàm của bạn đang chạy, rồi yêu cầu đặt hẹn giờ bằng ngôn ngữ của người dùng, bằng cách tự nói ngôn ngữ đó hoặc dùng ứng dụng dịch.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Dịch văn bản bằng dịch vụ Translator

Dịch vụ Speech không hỗ trợ dịch văn bản ngược lại thành lời nói. Thay vào đó, bạn có thể dùng dịch vụ Translator để dịch văn bản. Dịch vụ này có REST API mà bạn có thể dùng để dịch văn bản.

### Nhiệm vụ - dùng tài nguyên Translator để dịch văn bản

1. Thêm khóa API của Translator bên dưới `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Thay thế `<key>` bằng khóa API của tài nguyên dịch vụ Translator của bạn.

1. Phía trên `say` hàm, định nghĩa một hàm `translate_text` để dịch văn bản từ ngôn ngữ của máy chủ sang ngôn ngữ của người dùng:

    ```python
    def translate_text(text):
    ```

1. Bên trong hàm này, xác định URL và các tiêu đề cho lệnh gọi REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL của API này không phụ thuộc vào vị trí; thay vào đó, vị trí được truyền vào dưới dạng tiêu đề. Khóa API được sử dụng trực tiếp, vì vậy không giống như dịch vụ Speech, bạn không cần lấy mã thông báo truy cập từ API cấp mã thông báo.

1. Bên dưới phần này, xác định các tham số và nội dung cho lệnh gọi:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Phần `params` xác định các tham số cần truyền vào lệnh gọi API, gồm ngôn ngữ nguồn và ngôn ngữ đích. Lệnh gọi này sẽ dịch văn bản bằng ngôn ngữ `from` sang ngôn ngữ `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Gọi REST API và lấy phản hồi:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Phản hồi nhận được là một mảng JSON có một mục chứa các bản dịch. Mục này có một mảng gồm các bản dịch cho tất cả mục được truyền trong phần nội dung.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Trả về thuộc tính `test` từ bản dịch đầu tiên của mục đầu tiên trong mảng:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Cập nhật hàm `say` để dịch văn bản cần đọc trước khi tạo SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Mã này cũng in phiên bản gốc và bản dịch của văn bản ra bảng điều khiển.

1. Chạy mã của bạn. Đảm bảo ứng dụng hàm đang chạy, rồi yêu cầu đặt hẹn giờ bằng ngôn ngữ của người dùng, bằng cách tự nói ngôn ngữ đó hoặc dùng ứng dụng dịch.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Do cách diễn đạt khác nhau giữa các ngôn ngữ, bản dịch bạn nhận được có thể hơi khác so với các ví dụ bạn đã cung cấp cho LUIS. Nếu vậy, hãy thêm nhiều ví dụ hơn vào LUIS, huấn luyện lại rồi phát hành lại mô hình.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [mã/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Chương trình hẹn giờ đa ngôn ngữ của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->