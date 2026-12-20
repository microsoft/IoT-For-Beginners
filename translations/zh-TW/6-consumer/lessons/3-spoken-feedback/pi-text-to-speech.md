# 文字轉語音 - Raspberry Pi

在本課程的這個部分，您將撰寫程式碼，使用語音服務將文字轉換為語音。

## 使用語音服務將文字轉換為語音

您可以透過 REST API 將文字傳送至語音服務，以取得可在 IoT 裝置上播放的音訊檔案。要求語音時，您需要指定要使用的語音，因為語音可以透過多種不同的語音產生。

每種語言都支援多種不同的語音，您可以向語音服務發出 REST 要求，取得各語言支援的語音清單。

### 工作 - 取得語音

1. 在 VS Code 中開啟 `smart-timer` 專案。

1. 在下列項目的上方加入下列程式碼： `say` 函式，以要求取得某個語言的語音清單：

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

    這段程式碼定義了一個名為 `get_voice` 的函式，使用語音服務取得語音清單。接著，它會找出第一個符合目前使用語言的語音。

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### 工作 - 將文字轉換為語音

1. 在下方定義一個常數，指定要從語音服務擷取的音訊格式。要求音訊時，可以選擇多種不同的格式。

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    可使用的格式取決於您的硬體。如果播放音訊時出現 `Invalid sample rate` 錯誤，請將此值變更為其他值。您可以在下列文件中找到支援值的清單： [Microsoft Docs 上的文字轉語音 REST API 文件](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)。您需要使用 `riff` 格式的音訊，可嘗試的值包括 `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` 和 `riff-48khz-16bit-mono-pcm`.

1. 在下方宣告一個名為 `get_speech` 的函式，使用語音服務 REST API 將文字轉換為語音：

    ```python
    def get_speech(text):
    ```

1. 在 `get_speech` 函式中，定義要呼叫的 URL 和要傳送的標頭：

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    這會設定要使用的標頭：使用產生的存取權杖、將內容類型設為 SSML，並定義所需的音訊格式。

1. 在下方定義要傳送至 REST API 的 SSML：

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    此 SSML 會設定要使用的語言和語音，以及要轉換的文字。

1. 最後，在此函式中加入程式碼，發出 REST 要求並傳回二進位音訊資料：

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### 工作 - 播放音訊

1. 在 `get_speech` 函式下方定義一個新函式，用來播放 REST API 呼叫傳回的音訊：

    ```python
    def play_speech(speech):
    ```

1. 傳遞給此函式的 `speech` 會是 REST API 傳回的二進位音訊資料。使用下列程式碼將其開啟為 wave 檔案，並傳遞給 PyAudio 以播放音訊：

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

    這段程式碼使用 PyAudio 串流，與擷取音訊時相同。不同之處在於，這裡的串流設為輸出串流，並從音訊資料讀取資料後傳送至串流。

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. 將 `say` 函式的內容替換為以下內容：

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    這段程式碼會將文字轉換為二進位音訊資料，並播放音訊。

1. 執行應用程式，並確認函式應用程式也正在執行。設定幾個計時器，您會聽到語音回覆，告知計時器已設定；計時器結束時，則會再聽到另一段語音回覆。

    如果出現 `Invalid sample rate` 錯誤，請依照上述說明變更 `playback_format` 。

> 💁 您可以在 [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) 資料夾中找到這段程式碼。

😀 您的計時器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->