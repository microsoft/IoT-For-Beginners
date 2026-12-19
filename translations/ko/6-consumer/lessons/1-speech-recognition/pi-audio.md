# 오디오 캡처 - Raspberry Pi

이 단원에서는 Raspberry Pi에서 오디오를 캡처하는 코드를 작성합니다. 오디오 캡처는 버튼으로 제어합니다.

## 하드웨어

오디오 캡처를 제어하려면 Raspberry Pi에 버튼이 필요합니다.

사용할 버튼은 Grove 버튼입니다. 이 버튼은 신호를 켜거나 끄는 디지털 센서입니다. 버튼을 누르면 높은 신호를 보내고 누르지 않을 때는 낮은 신호를 보내도록 설정하거나, 누르면 낮은 신호를 보내고 누르지 않을 때는 높은 신호를 보내도록 설정할 수 있습니다.

마이크로 ReSpeaker 2-Mics Pi HAT을 사용하는 경우, 이 HAT에 버튼이 이미 장착되어 있으므로 버튼을 연결할 필요가 없습니다. 다음 섹션으로 넘어가세요.

### 버튼 연결하기

버튼은 Grove 베이스 HAT에 연결할 수 있습니다.

#### 작업 - 버튼 연결하기

![Grove 버튼](../../../../../translated_images/ko/grove-button.a70cfbb809a85636.webp)

1. Grove 케이블의 한쪽 끝을 버튼 모듈의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Raspberry Pi의 전원을 끈 상태에서 Grove 케이블의 다른 쪽 끝을 다음과 같이 표시된 디지털 소켓에 연결합니다. **D5** Pi에 연결된 Grove Base HAT의 소켓입니다. GPIO 핀 옆에 있는 소켓 행에서 왼쪽으로 두 번째 소켓입니다.

![D5 소켓에 연결된 Grove 버튼](../../../../../translated_images/ko/pi-button.c7a1a4f55943341c.webp)

## 오디오 캡처

Python 코드를 사용하여 마이크에서 오디오를 캡처할 수 있습니다.

### 작업 - 오디오 캡처하기

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다.

1. Pi에서 직접 VS Code를 실행하거나 Remote SSH 확장을 통해 연결합니다.

1. PyAudio Pip 패키지에는 오디오를 녹음하고 재생하는 함수가 있습니다. 이 패키지를 사용하려면 먼저 일부 오디오 라이브러리를 설치해야 합니다. 터미널에서 다음 명령을 실행하여 설치합니다.

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip 패키지를 설치합니다.

    ```sh
    pip3 install pyaudio
    ```

1. 라는 새 폴더를 만들고 `smart-timer` 라는 파일을 추가합니다. `app.py` 이 폴더에.

1. 이 파일 맨 위에 다음 import 문을 추가합니다.

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    다음 항목을 가져옵니다. `pyaudio` 모듈, wave 파일을 처리하는 몇 가지 표준 Python 모듈, 그리고 `grove.factory` 모듈에서 `Factory` 버튼 클래스를 만들기 위해 가져옵니다.

1. 그 아래에 Grove 버튼을 만드는 코드를 추가합니다.

    ReSpeaker 2-Mics Pi HAT을 사용하는 경우 다음 코드를 사용합니다.

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    포트에 버튼을 만듭니다. **D17**, ReSpeaker 2-Mics Pi HAT의 버튼이 연결된 포트입니다. 이 버튼은 누르면 낮은 신호를 보내도록 설정되어 있습니다.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    포트에 버튼을 만듭니다. **D5** 이 버튼은 누르면 높은 신호를 보내도록 설정되어 있습니다.

1. 그 아래에 오디오를 처리할 PyAudio 클래스의 인스턴스를 만듭니다.

    ```python
    audio = pyaudio.PyAudio()
    ```

1. 마이크와 스피커의 하드웨어 카드 번호를 선언합니다. 이 번호는 다음 명령을 실행하여 확인한 번호입니다. `arecord -l` 그리고 `aplay -l` 이 단원 앞부분에서.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    다음을 마이크 카드 번호로 바꿉니다. `<microphone card number>` 마이크 카드 번호로 바꿉니다.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. 그 아래에 오디오 캡처와 재생에 사용할 샘플 레이트를 선언합니다. 사용하는 하드웨어에 따라 이 값을 변경해야 할 수도 있습니다.

    ```python
    rate = 48000 #48KHz
    ```

    나중에 이 코드를 실행할 때 샘플 레이트 오류가 발생하면 이 값을 `44100` 또는 `16000`로 변경합니다. 값이 높을수록 음질이 더 좋아집니다.

1. 라는 새 함수를 만듭니다. `capture_audio`이 함수는 마이크에서 오디오를 캡처하기 위해 호출됩니다.

    ```python
    def capture_audio():
    ```

1. 이 함수 안에 오디오를 캡처하는 다음 코드를 추가합니다.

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

    이 코드는 PyAudio 객체를 사용하여 오디오 입력 스트림을 엽니다. 이 스트림은 마이크에서 16KHz로 오디오를 캡처하고, 캡처한 데이터를 4096바이트 크기의 버퍼에 저장합니다.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. 이 함수의 끝에 다음 코드를 추가합니다.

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

    이 코드는 바이너리 버퍼를 만들고 캡처한 모든 오디오를 다음 형식으로 기록합니다. [WAV 파일](https://wikipedia.org/wiki/WAV)로 저장합니다. 이는 비압축 오디오를 파일에 기록하는 표준 방식입니다. 그런 다음 이 버퍼를 반환합니다.

1. 다음 `play_audio` 함수를 추가하여 오디오 버퍼를 재생합니다.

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

    이 함수는 이번에는 오디오를 재생하기 위한 출력용으로 또 다른 오디오 스트림을 엽니다. 입력 스트림과 같은 설정을 사용합니다. 그런 다음 버퍼를 wave 파일로 열고 오디오를 재생하면서 4096바이트 청크 단위로 출력 스트림에 씁니다. 마지막으로 스트림을 닫습니다.

1. 다음 코드 아래에 `capture_audio` 버튼을 누를 때까지 반복하는 함수를 추가합니다. 버튼을 누르면 오디오를 캡처한 다음 재생합니다.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. 코드를 실행합니다. 버튼을 누르고 마이크에 대고 말합니다. 끝나면 버튼에서 손을 떼면 녹음한 내용을 들을 수 있습니다.

    PyAudio 인스턴스를 만들 때 ALSA 오류가 발생할 수 있습니다. 이는 Pi에 연결되지 않은 오디오 장치에 대한 설정 때문에 발생합니다. 이러한 오류는 무시해도 됩니다.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    다음 오류가 발생하면:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    다음을 `rate` 44100 또는 16000으로 변경합니다.

> 💁 다음 위치에서 이 코드를 찾을 수 있습니다. [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) 폴더.

😀 오디오 녹음 프로그램이 성공적으로 작동했습니다!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->