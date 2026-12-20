# Chuyển văn bản thành giọng nói - Thiết bị IoT ảo

Trong phần này của bài học, bạn sẽ viết mã để chuyển văn bản thành giọng nói bằng dịch vụ giọng nói.

## Chuyển văn bản thành giọng nói

SDK dịch vụ giọng nói mà bạn đã dùng trong bài học trước để chuyển giọng nói thành văn bản cũng có thể được dùng để chuyển văn bản thành giọng nói. Khi yêu cầu tạo giọng nói, bạn cần chỉ định giọng đọc cần dùng vì giọng nói có thể được tạo bằng nhiều giọng đọc khác nhau.

Mỗi ngôn ngữ hỗ trợ nhiều giọng đọc khác nhau, và bạn có thể lấy danh sách các giọng đọc được hỗ trợ cho từng ngôn ngữ từ SDK dịch vụ giọng nói.

### Bài tập - chuyển văn bản thành giọng nói

1. Mở `smart-timer` dự án trong VS Code và đảm bảo môi trường ảo đã được tải trong terminal.

1. Nhập `SpeechSynthesizer` từ gói `azure.cognitiveservices.speech` bằng cách thêm nó vào các câu lệnh nhập hiện có:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Phía trên `say` hàm, hãy tạo cấu hình giọng nói để dùng với bộ tổng hợp giọng nói:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Cấu hình này sử dụng cùng khóa API, vị trí và ngôn ngữ đã được dùng cho bộ nhận dạng.

1. Bên dưới phần này, thêm đoạn mã sau để lấy một giọng đọc và đặt giọng đó trong cấu hình giọng nói:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Đoạn mã này lấy danh sách tất cả giọng đọc hiện có, sau đó tìm giọng đọc đầu tiên khớp với ngôn ngữ đang được sử dụng.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Cập nhật nội dung của `say` hàm để tạo SSML cho phản hồi:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Bên dưới phần này, hãy dừng nhận dạng giọng nói, đọc SSML thành tiếng, rồi bắt đầu nhận dạng lại:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Quá trình nhận dạng sẽ dừng trong khi văn bản được đọc thành tiếng để tránh việc thông báo bắt đầu bộ hẹn giờ bị phát hiện, gửi đến LUIS và có thể bị diễn giải là yêu cầu đặt một bộ hẹn giờ mới.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Chạy ứng dụng và đảm bảo ứng dụng hàm cũng đang chạy. Đặt một vài bộ hẹn giờ, bạn sẽ nghe thấy phản hồi bằng giọng nói thông báo rằng bộ hẹn giờ đã được đặt, rồi một phản hồi bằng giọng nói khác khi bộ hẹn giờ kết thúc.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Chương trình hẹn giờ của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->