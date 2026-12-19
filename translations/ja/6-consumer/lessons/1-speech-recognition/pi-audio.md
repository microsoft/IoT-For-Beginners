# 音声をキャプチャする - Raspberry Pi

このレッスンでは、Raspberry Piで音声をキャプチャするコードを書きます。音声のキャプチャはボタンで制御します。

## ハードウェア

音声のキャプチャを制御するためのボタンが必要です。

使用するのはGroveボタンです。これは信号をオンまたはオフにするデジタルセンサーです。ボタンが押されたときにHigh信号を、押されていないときにLow信号を送るように設定できます。または、押されたときにLow信号を、押されていないときにHigh信号を送るようにも設定できます。

マイクとしてReSpeaker 2-Mics Pi HATを使用する場合は、このHATにはボタンがすでに取り付けられているため、ボタンを接続する必要はありません。次のセクションに進んでください。

### ボタンを接続する

ボタンはGrove Base Hatに接続できます。

#### タスク - ボタンを接続する

![Groveボタン](../../../../../translated_images/ja/grove-button.a70cfbb809a85636.webp)

1. Groveケーブルの一端をボタンモジュールのソケットに差し込みます。向きは一方向にしか合いません。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一端を、次のラベルが付いたデジタルソケットに接続します **D5** Piに取り付けたGrove Base Hat上のソケットです。このソケットは、GPIOピンの隣のソケット列の左から2番目です。

![ソケットD5に接続されたGroveボタン](../../../../../translated_images/ja/pi-button.c7a1a4f55943341c.webp)

## 音声をキャプチャする

Pythonコードを使ってマイクから音声をキャプチャできます。

### タスク - 音声をキャプチャする

1. Piの電源を入れ、起動するまで待ちます。

1. Pi上で直接、またはRemote SSH拡張機能を使って接続し、VS Codeを起動します。

1. PyAudio Pipパッケージには、音声を録音および再生するための関数があります。このパッケージは、最初にインストールする必要があるいくつかの音声ライブラリに依存しています。ターミナルで次のコマンドを実行してインストールします。

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pipパッケージをインストールします。

    ```sh
    pip3 install pyaudio
    ```

1. という名前の新しいフォルダーを作成し `smart-timer` という名前のファイルをこのフォルダーに追加します。 `app.py` 。

1. このファイルの先頭に、次のインポートを追加します。

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    これにより、 `pyaudio` モジュール、WAVファイルを扱うための標準Pythonモジュール、および `grove.factory` モジュールがインポートされ、 `Factory` を使ってボタンクラスを作成します。

1. その下に、Groveボタンを作成するコードを追加します。

    ReSpeaker 2-Mics Pi HATを使用している場合は、次のコードを使います。

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    これは、ポート **D17**, にボタンを作成します。これはReSpeaker 2-Mics Pi HATのボタンが接続されているポートです。このボタンは、押されたときにLow信号を送るように設定されています。

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    これは、ポート **D5** にボタンを作成します。このボタンは、押されたときにHigh信号を送るように設定されています。

1. その下に、音声を扱うためのPyAudioクラスのインスタンスを作成します。

    ```python
    audio = pyaudio.PyAudio()
    ```

1. マイクとスピーカーのハードウェアカード番号を宣言します。これは、このレッスンの前半で `arecord -l` および `aplay -l` を実行して確認したカード番号です。

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    を `<microphone card number>` マイクのカード番号に置き換えます。

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. その下に、音声のキャプチャと再生に使用するサンプルレートを宣言します。使用するハードウェアによっては、この値を変更する必要があります。

    ```python
    rate = 48000 #48KHz
    ```

    後でこのコードを実行したときにサンプルレートのエラーが発生した場合は、この値を `44100` または `16000`に変更します。値が大きいほど、音質が良くなります。

1. という名前の新しい関数を作成します `capture_audio`。この関数は、マイクから音声をキャプチャするために呼び出されます。

    ```python
    def capture_audio():
    ```

1. この関数の中に、音声をキャプチャするための次のコードを追加します。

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

    このコードはPyAudioオブジェクトを使って音声入力ストリームを開きます。このストリームはマイクから16KHzで音声をキャプチャし、4096バイトのバッファーに取り込みます。

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. この関数の末尾に次のコードを追加します。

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

    このコードはバイナリバッファーを作成し、キャプチャした音声をすべて [WAVファイル](https://wikipedia.org/wiki/WAV)として書き込みます。これは非圧縮音声をファイルに書き込む標準的な方法です。その後、このバッファーが返されます。

1. 次の `play_audio` 関数を追加して、音声バッファーを再生します。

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

    この関数は別の音声ストリームを開きます。今度は出力用で、音声を再生します。入力ストリームと同じ設定を使用します。その後、バッファーをWAVファイルとして開き、4096バイトずつ出力ストリームに書き込んで音声を再生します。最後にストリームを閉じます。

1. 次のコードを `capture_audio` 関数の下に追加して、ボタンが押されるまでループさせます。ボタンが押されると、音声がキャプチャされ、その後再生されます。

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. コードを実行します。ボタンを押して、マイクに向かって話します。話し終えたらボタンを離すと、録音を聞くことができます。

    PyAudioインスタンスの作成時にALSAエラーが表示されることがあります。これは、Piに接続していないオーディオデバイスの設定が原因です。これらのエラーは無視してかまいません。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    次のエラーが表示された場合は、

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    を `rate` 44100または16000に変更します。

> このコードは [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) フォルダーにあります。

😀 音声録音プログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->