# Chuyển giọng nói thành văn bản - Thiết bị IoT ảo

Trong phần này của bài học, bạn sẽ viết mã để chuyển giọng nói thu từ micrô của mình thành văn bản bằng dịch vụ giọng nói.

## Chuyển giọng nói thành văn bản

Trên Windows, Linux và macOS, bạn có thể dùng SDK Python của dịch vụ giọng nói để nghe micrô và chuyển mọi lời nói được phát hiện thành văn bản. SDK sẽ liên tục lắng nghe, phát hiện mức âm thanh và gửi giọng nói đi chuyển thành văn bản khi mức âm thanh giảm xuống, chẳng hạn như khi kết thúc một câu nói.

### Tác vụ - chuyển giọng nói thành văn bản

1. Tạo một ứng dụng Python mới trên máy tính của bạn trong thư mục có tên `smart-timer` với một tệp duy nhất có tên `app.py` và một môi trường ảo Python.

1. Cài đặt gói Pip cho dịch vụ giọng nói. Hãy đảm bảo bạn cài đặt gói này từ một cửa sổ dòng lệnh khi môi trường ảo đã được kích hoạt.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Nếu bạn gặp lỗi sau:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Bạn cần cập nhật Pip. Hãy chạy lệnh sau, rồi thử cài đặt lại gói
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Thêm các câu lệnh import sau vào `app.py` tệp:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Lệnh này nhập một số lớp dùng để nhận dạng giọng nói.

1. Thêm mã sau để khai báo một số cấu hình:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Thay `<key>` bằng khóa API của dịch vụ giọng nói. Thay `<location>` bằng vị trí bạn đã dùng khi tạo tài nguyên dịch vụ giọng nói.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Thêm mã sau để tạo bộ nhận dạng giọng nói:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Bộ nhận dạng giọng nói chạy trên một luồng nền, lắng nghe âm thanh và chuyển mọi lời nói trong đó thành văn bản. Bạn có thể lấy văn bản bằng một hàm callback — một hàm do bạn định nghĩa và truyền cho bộ nhận dạng. Mỗi khi phát hiện giọng nói, hàm callback sẽ được gọi. Thêm mã sau để định nghĩa hàm callback và truyền hàm này cho bộ nhận dạng, đồng thời định nghĩa một hàm xử lý văn bản bằng cách ghi văn bản ra bảng điều khiển:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Bộ nhận dạng chỉ bắt đầu lắng nghe khi bạn chủ động khởi động nó. Thêm mã sau để bắt đầu quá trình nhận dạng. Quá trình này chạy ở chế độ nền, vì vậy ứng dụng của bạn cũng cần một vòng lặp vô hạn có thời gian chờ để giữ cho ứng dụng tiếp tục chạy.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Chạy ứng dụng này. Hãy nói vào micrô của bạn; âm thanh được chuyển thành văn bản sẽ được xuất ra bảng điều khiển.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Hãy thử nhiều kiểu câu khác nhau, bao gồm những câu có các từ phát âm giống nhau nhưng mang nghĩa khác nhau. Ví dụ: nếu bạn nói tiếng Anh, hãy nói 'I want to buy two bananas and an apple too' và để ý cách ứng dụng chọn đúng từ to, two và too dựa trên ngữ cảnh chứ không chỉ dựa vào âm thanh của từ.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Chương trình chuyển giọng nói thành văn bản của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->