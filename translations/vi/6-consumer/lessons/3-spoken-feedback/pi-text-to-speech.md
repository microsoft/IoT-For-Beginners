# Chuyển văn bản thành giọng nói - Raspberry Pi

Trong phần này của bài học, bạn sẽ viết mã để chuyển văn bản thành giọng nói bằng dịch vụ speech.

## Chuyển văn bản thành giọng nói bằng dịch vụ speech

Có thể gửi văn bản đến dịch vụ speech bằng REST API để nhận tệp âm thanh có thể phát trên thiết bị IoT của bạn. Khi yêu cầu tạo giọng nói, bạn cần chỉ định giọng sẽ sử dụng vì có thể tạo lời nói bằng nhiều giọng khác nhau.

Mỗi ngôn ngữ hỗ trợ nhiều giọng khác nhau, và bạn có thể gửi yêu cầu REST đến dịch vụ speech để lấy danh sách các giọng được hỗ trợ cho từng ngôn ngữ.

### Bài tập - lấy một giọng

1. Mở `smart-timer` dự án trong VS Code.

1. Thêm đoạn mã sau phía trên hàm `say` để yêu cầu danh sách giọng cho một ngôn ngữ:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Đoạn mã này định nghĩa một hàm có tên là `get_voice` sử dụng dịch vụ speech để lấy danh sách các giọng. Sau đó, hàm tìm giọng đầu tiên khớp với ngôn ngữ đang được sử dụng.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Bài tập - chuyển văn bản thành giọng nói

1. Bên dưới phần này, hãy định nghĩa một hằng số cho định dạng âm thanh sẽ được lấy từ các dịch vụ speech. Khi yêu cầu âm thanh, bạn có thể chọn trong nhiều định dạng khác nhau.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Định dạng bạn có thể sử dụng phụ thuộc vào phần cứng. Nếu gặp `Invalid sample rate` lỗi khi phát âm thanh, hãy đổi sang một giá trị khác. Bạn có thể tìm danh sách các giá trị được hỗ trợ trong [tài liệu REST API về chuyển văn bản thành giọng nói trên Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Bạn sẽ cần sử dụng định dạng `riff` audio, và các giá trị nên thử là `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` và `riff-48khz-16bit-mono-pcm`.

1. Bên dưới phần này, hãy khai báo một hàm có tên là `get_speech` để chuyển văn bản thành giọng nói bằng REST API của dịch vụ speech:

    ```python
    def get_speech(text):
    ```

1. Trong hàm `get_speech` , hãy định nghĩa URL cần gọi và các tiêu đề cần gửi:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Đoạn này đặt các tiêu đề để sử dụng mã thông báo truy cập được tạo, đặt nội dung thành SSML và xác định định dạng âm thanh cần thiết.

1. Bên dưới phần này, hãy định nghĩa SSML để gửi đến REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    SSML này đặt ngôn ngữ và giọng cần sử dụng, cùng với văn bản cần chuyển đổi.

1. Cuối cùng, thêm mã vào hàm này để gửi yêu cầu REST và trả về dữ liệu âm thanh nhị phân:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Bài tập - phát âm thanh

1. Bên dưới hàm `get_speech` , hãy định nghĩa một hàm mới để phát âm thanh được trả về từ lời gọi REST API:

    ```python
    def play_speech(speech):
    ```

1. Đối tượng `speech` được truyền cho hàm này sẽ là dữ liệu âm thanh nhị phân được trả về từ REST API. Dùng đoạn mã sau để mở dữ liệu này dưới dạng tệp wave và truyền cho PyAudio để phát âm thanh:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Đoạn mã này sử dụng một luồng PyAudio, giống như khi thu âm. Điểm khác biệt ở đây là luồng được thiết lập làm luồng đầu ra, và dữ liệu được đọc từ dữ liệu âm thanh rồi đưa vào luồng.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Thay thế nội dung của hàm `say` bằng đoạn mã sau:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Đoạn mã này chuyển văn bản thành dữ liệu âm thanh nhị phân rồi phát âm thanh.

1. Chạy ứng dụng và đảm bảo ứng dụng hàm cũng đang chạy. Đặt một vài bộ hẹn giờ, bạn sẽ nghe thấy lời phản hồi cho biết bộ hẹn giờ đã được đặt, sau đó là một lời phản hồi khác khi bộ hẹn giờ kết thúc.

    Nếu gặp lỗi `Invalid sample rate` , hãy thay đổi `playback_format` như mô tả ở trên.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Chương trình hẹn giờ của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->