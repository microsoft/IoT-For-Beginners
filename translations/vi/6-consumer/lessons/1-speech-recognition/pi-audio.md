# Thu âm thanh - Raspberry Pi

Trong phần này của bài học, bạn sẽ viết mã để thu âm thanh trên Raspberry Pi. Việc thu âm sẽ được điều khiển bằng một nút bấm.

## Phần cứng

Raspberry Pi cần một nút bấm để điều khiển việc thu âm.

Nút bấm bạn sẽ sử dụng là nút Grove. Đây là một cảm biến kỹ thuật số bật hoặc tắt tín hiệu. Có thể cấu hình các nút này để gửi tín hiệu mức cao khi được nhấn và mức thấp khi không được nhấn, hoặc gửi mức thấp khi được nhấn và mức cao khi không được nhấn.

Nếu bạn đang sử dụng ReSpeaker 2-Mics Pi HAT làm micrô, bạn không cần kết nối nút bấm vì HAT này đã được tích hợp sẵn một nút. Hãy chuyển sang phần tiếp theo.

### Kết nối nút bấm

Có thể kết nối nút bấm với Grove base hat.

#### Nhiệm vụ - kết nối nút bấm

![Một nút Grove](../../../../../translated_images/vi/grove-button.a70cfbb809a85636.webp)

1. Cắm một đầu cáp Grove vào ổ cắm trên mô-đun nút bấm. Cáp chỉ cắm vừa theo một chiều.

1. Khi Raspberry Pi đã tắt nguồn, hãy kết nối đầu còn lại của cáp Grove với ổ cắm kỹ thuật số có nhãn **D5** trên Grove Base hat được gắn vào Pi. Đây là ổ cắm thứ hai từ bên trái, trên hàng ổ cắm cạnh các chân GPIO.

![Nút Grove được kết nối với ổ cắm D5](../../../../../translated_images/vi/pi-button.c7a1a4f55943341c.webp)

## Thu âm thanh

Bạn có thể thu âm thanh từ micrô bằng mã Python.

### Nhiệm vụ - thu âm thanh

1. Bật nguồn Pi và chờ khởi động

1. Khởi chạy VS Code trực tiếp trên Pi hoặc kết nối thông qua tiện ích mở rộng Remote SSH.

1. Gói PyAudio Pip có các hàm để ghi và phát lại âm thanh. Gói này phụ thuộc vào một số thư viện âm thanh cần được cài đặt trước. Chạy các lệnh sau trong terminal để cài đặt chúng:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Cài đặt gói PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Tạo một thư mục mới có tên `smart-timer` và thêm một tệp có tên `app.py` vào thư mục này.

1. Thêm các câu lệnh import sau vào đầu tệp này:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Lệnh này import mô-đun `pyaudio` , một số mô-đun Python tiêu chuẩn để xử lý tệp wave và mô-đun `grove.factory` để import một `Factory` nhằm tạo một lớp nút bấm.

1. Bên dưới phần này, thêm mã để tạo một nút Grove.

    Nếu đang sử dụng ReSpeaker 2-Mics Pi HAT, hãy dùng đoạn mã sau:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Lệnh này tạo một nút bấm trên cổng **D17**, , cổng mà nút bấm trên ReSpeaker 2-Mics Pi HAT được kết nối. Nút bấm này được thiết lập để gửi tín hiệu mức thấp khi được nhấn.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Lệnh này tạo một nút bấm trên cổng **D5** được thiết lập để gửi tín hiệu mức cao khi được nhấn.

1. Bên dưới phần này, tạo một đối tượng của lớp PyAudio để xử lý âm thanh:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Khai báo số thẻ phần cứng cho micrô và loa. Đây sẽ là số thẻ bạn tìm được khi chạy `arecord -l` và `aplay -l` trước đó trong bài học này.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Thay `<microphone card number>` bằng số thẻ của micrô.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Bên dưới phần này, khai báo tốc độ lấy mẫu dùng để thu và phát âm thanh. Có thể bạn cần thay đổi giá trị này tùy thuộc vào phần cứng đang sử dụng.

    ```python
    rate = 48000 #48KHz
    ```

    Nếu sau này gặp lỗi tốc độ lấy mẫu khi chạy mã này, hãy đổi giá trị này thành `44100` hoặc `16000`. Giá trị càng cao thì chất lượng âm thanh càng tốt.

1. Bên dưới phần này, tạo một hàm mới có tên `capture_audio`. Hàm này sẽ được gọi để thu âm thanh từ micrô:

    ```python
    def capture_audio():
    ```

1. Bên trong hàm này, thêm đoạn mã sau để thu âm thanh:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    Mã này mở một luồng đầu vào âm thanh bằng đối tượng PyAudio. Luồng này sẽ thu âm thanh từ micrô ở tần số 16KHz, với dữ liệu được thu vào các bộ đệm có kích thước 4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Thêm đoạn mã sau vào cuối hàm này:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    Mã này tạo một bộ đệm nhị phân và ghi toàn bộ âm thanh đã thu vào đó dưới dạng tệp [WAV](https://wikipedia.org/wiki/WAV). Đây là cách tiêu chuẩn để ghi âm thanh không nén vào tệp. Sau đó, bộ đệm này được trả về.

1. Thêm hàm `play_audio` sau đây để phát lại bộ đệm âm thanh:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    Hàm này mở một luồng âm thanh khác, lần này là luồng đầu ra để phát âm thanh. Hàm sử dụng các thiết lập giống như luồng đầu vào. Sau đó, bộ đệm được mở dưới dạng tệp wave và ghi vào luồng đầu ra thành các khối 4096 byte để phát âm thanh. Cuối cùng, luồng được đóng lại.

1. Thêm đoạn mã sau bên dưới hàm `capture_audio` để lặp cho đến khi nút được nhấn. Khi nút được nhấn, âm thanh sẽ được thu rồi phát lại.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Chạy mã. Nhấn nút và nói vào micrô. Thả nút khi bạn nói xong, rồi bạn sẽ nghe thấy bản ghi âm.

    Có thể bạn sẽ gặp một số lỗi ALSA khi tạo đối tượng PyAudio. Nguyên nhân là do cấu hình trên Pi cho các thiết bị âm thanh mà bạn không có. Bạn có thể bỏ qua những lỗi này.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Nếu gặp lỗi sau:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    thì hãy đổi `rate` thành 44100 hoặc 16000.

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Chương trình ghi âm của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->