# Chuyển giọng nói thành văn bản - Raspberry Pi

Trong phần này của bài học, bạn sẽ viết mã để chuyển lời nói trong âm thanh đã ghi thành văn bản bằng dịch vụ giọng nói.

## Gửi âm thanh đến dịch vụ giọng nói

Có thể gửi âm thanh đến dịch vụ giọng nói bằng API REST. Để sử dụng dịch vụ giọng nói, trước tiên bạn cần yêu cầu mã thông báo truy cập, sau đó dùng mã thông báo đó để truy cập API REST. Các mã thông báo truy cập này hết hạn sau 10 phút, vì vậy mã của bạn nên yêu cầu mã thông báo định kỳ để đảm bảo chúng luôn được cập nhật.

### Nhiệm vụ - lấy mã thông báo truy cập

1. Mở `smart-timer` dự án trên Pi của bạn.

1. Xóa hàm `play_audio` . Hàm này không còn cần thiết vì bạn không muốn bộ hẹn giờ thông minh đọc lại những gì bạn đã nói.

1. Thêm lệnh nhập sau vào đầu tệp `app.py` :

    ```python
    import requests
    ```

1. Thêm mã sau phía trên vòng lặp `while True` để khai báo một số thiết lập cho dịch vụ giọng nói:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Thay `<key>` bằng khóa API của tài nguyên dịch vụ giọng nói của bạn. Thay `<location>` bằng vị trí bạn đã dùng khi tạo tài nguyên dịch vụ giọng nói.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Bên dưới phần này, thêm hàm sau để lấy mã thông báo truy cập:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Hàm này gọi một điểm cuối cấp mã thông báo và truyền khóa API dưới dạng tiêu đề. Lệnh gọi này trả về mã thông báo truy cập có thể dùng để gọi các dịch vụ giọng nói.

1. Bên dưới phần này, khai báo một hàm để chuyển lời nói trong âm thanh đã ghi thành văn bản bằng API REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Bên trong hàm này, thiết lập URL và tiêu đề của API REST:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Đoạn mã này tạo URL bằng vị trí của tài nguyên dịch vụ giọng nói. Sau đó, nó điền vào các tiêu đề mã thông báo truy cập từ hàm `get_access_token` , cũng như tốc độ lấy mẫu dùng để ghi âm. Cuối cùng, đoạn mã xác định một số tham số được truyền cùng URL, trong đó có ngôn ngữ được nói trong âm thanh.

1. Bên dưới phần này, thêm mã sau để gọi API REST và nhận lại văn bản:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Đoạn mã này gọi URL và giải mã giá trị JSON có trong phản hồi. Giá trị `RecognitionStatus` trong phản hồi cho biết liệu lệnh gọi có thể trích xuất thành công lời nói thành văn bản hay không, và nếu giá trị này là `Success` thì văn bản được trả về từ hàm; nếu không, một chuỗi rỗng sẽ được trả về.

1. Phía trên vòng lặp `while True:` , định nghĩa một hàm để xử lý văn bản được trả về từ dịch vụ chuyển giọng nói thành văn bản. Hiện tại, hàm này chỉ in văn bản ra bảng điều khiển.

    ```python
    def process_text(text):
        print(text)
    ```

1. Cuối cùng, thay lệnh gọi đến `play_audio` trong vòng lặp `while True` bằng lệnh gọi đến hàm `convert_speech_to_text` , truyền văn bản cho hàm `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Chạy mã. Nhấn nút và nói vào micrô. Thả nút khi nói xong, âm thanh sẽ được chuyển thành văn bản và in ra bảng điều khiển.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Thử nhiều kiểu câu khác nhau, cùng với những câu có các từ nghe giống nhau nhưng mang ý nghĩa khác nhau. Ví dụ, nếu bạn nói tiếng Anh, hãy nói 'I want to buy two bananas and an apple too' và để ý cách hệ thống dùng đúng các từ to, two và too dựa trên ngữ cảnh chứ không chỉ dựa vào âm thanh của chúng.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Chương trình chuyển giọng nói thành văn bản của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->