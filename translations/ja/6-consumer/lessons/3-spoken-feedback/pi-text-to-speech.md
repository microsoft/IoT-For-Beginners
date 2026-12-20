# テキスト読み上げ - Raspberry Pi

このレッスンでは、音声サービスを使ってテキストを音声に変換するコードを作成します。

## 音声サービスを使ってテキストを音声に変換する

テキストを音声ファイルとして取得するには、REST API を使って音声サービスに送信し、IoT デバイスで再生できます。音声をリクエストする際には、さまざまな声で音声を生成できるため、使用する音声を指定する必要があります。

各言語ではさまざまな音声がサポートされています。また、音声サービスに REST リクエストを送信して、各言語でサポートされている音声の一覧を取得できます。

### タスク - 音声を取得する

1. 次の `smart-timer` プロジェクトを VS Code で開きます。

1. 次のコードを `say` 関数の上に追加して、言語の音声一覧をリクエストします。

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

    このコードでは、 `get_voice` という関数を定義しています。この関数は音声サービスを使って音声の一覧を取得し、使用中の言語に一致する最初の音声を見つけます。

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### タスク - テキストを音声に変換する

1. この下に、音声サービスから取得する音声形式の定数を定義します。音声をリクエストするときには、さまざまな形式を指定できます。

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    使用できる形式はハードウェアによって異なります。 `Invalid sample rate` 音声を再生するときにエラーが発生した場合は、別の値に変更してください。サポートされている値の一覧は、 [Microsoft Docs の Text to speech REST API ドキュメント](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)で確認できます。 `riff` audio 形式を使用する必要があり、試す値は `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` と `riff-48khz-16bit-mono-pcm`.

1. この下に、 `get_speech` という関数を宣言します。この関数は、音声サービスの REST API を使ってテキストを音声に変換します。

    ```python
    def get_speech(text):
    ```

1. 関数内で、呼び出す URL と渡すヘッダーを定義します。 `get_speech` ：

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    この設定では、生成したアクセストークンを使うようにヘッダーを設定し、コンテンツを SSML に指定して、必要な音声形式を定義しています。

1. この下に、REST API に送信する SSML を定義します。

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    この SSML では、言語と使用する音声に加えて、変換するテキストを設定します。

1. 最後に、この関数に REST リクエストを実行してバイナリ音声データを返すコードを追加します。

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### タスク - 音声を再生する

1. 関数の下に、 `get_speech` REST API 呼び出しから返された音声を再生する新しい関数を定義します。

    ```python
    def play_speech(speech):
    ```

1. この関数に渡される `speech` は、REST API から返されたバイナリ音声データです。次のコードを使って WAV ファイルとして開き、PyAudio に渡して音声を再生します。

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

    このコードでは、音声のキャプチャと同じく PyAudio ストリームを使用します。ここではストリームが出力ストリームとして設定されており、音声データを読み込んでストリームに送る点が異なります。

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. 関数の内容を次のように `say` 置き換えます。

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    このコードはテキストをバイナリ音声データに変換し、その音声を再生します。

1. アプリを実行し、関数アプリも実行されていることを確認します。タイマーをいくつか設定すると、タイマーが設定されたことを伝える音声が聞こえ、タイマーの終了時にも別の音声が聞こえます。

    エラーが発生した場合は、 `Invalid sample rate` 上記の説明に従って、 `playback_format` を変更してください。

> このコードは [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) フォルダーにあります。

😀 タイマープログラムは成功しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->