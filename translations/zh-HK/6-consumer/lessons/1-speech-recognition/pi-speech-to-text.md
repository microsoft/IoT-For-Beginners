# 語音轉文字 - Raspberry Pi

在本課程的這個部分，你將編寫程式碼，使用語音服務將擷取的音訊中的語音轉換為文字。

## 將音訊傳送至語音服務

你可以使用 REST API 將音訊傳送至語音服務。要使用語音服務，你首先需要要求取得存取權杖，然後使用該權杖存取 REST API。這些存取權杖會在 10 分鐘後過期，因此你的程式碼應定期要求取得新權杖，確保權杖一直是最新的。

### 任務 - 取得存取權杖

1. 開啟 `smart-timer` 你 Pi 上的專案。

1. 移除 `play_audio` 函式。這已不再需要，因為你不希望智慧計時器重複播放你所說的內容。

1. 在 `app.py` 檔案頂部加入以下匯入項目：

    ```python
    import requests
    ```

1. 在 `while True` 迴圈上方加入以下程式碼，宣告語音服務的一些設定：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    將 `<key>` 替換為語音服務資源的 API 金鑰。將 `<location>` 替換為你建立語音服務資源時使用的位置。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. 在此下方，加入以下函式以取得存取權杖：

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    這會呼叫發出權杖的端點，並將 API 金鑰作為標頭傳遞。此呼叫會傳回可用來呼叫語音服務的存取權杖。

1. 在此下方，宣告一個函式，使用 REST API 將擷取的音訊中的語音轉換為文字：

    ```python
    def convert_speech_to_text(buffer):
    ```

1. 在此函式內，設定 REST API URL 和標頭：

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

    這會使用語音服務資源的位置建構 URL。然後會在標頭中填入來自 `get_access_token` 函式的存取權杖，以及用於擷取音訊的取樣率。最後，它會定義一些要隨 URL 傳遞的參數，其中包含音訊中的語言。

1. 在此下方，加入以下程式碼以呼叫 REST API 並取得文字：

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    這會呼叫 URL，並解碼回應中傳回的 JSON 值。回應中的 `RecognitionStatus` 值表示呼叫是否成功將語音轉換為文字，而如果此值是 `Success` ，函式便會傳回文字，否則會傳回空字串。

1. 在 `while True:` 迴圈上方，定義一個函式來處理語音轉文字服務傳回的文字。此函式目前只會將文字列印到主控台。

    ```python
    def process_text(text):
        print(text)
    ```

1. 最後，將對 `play_audio` 在 `while True` 迴圈中的呼叫，替換為對 `convert_speech_to_text` 函式的呼叫，並將文字傳遞至 `process_text` 函式：

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. 執行程式碼。按下按鈕並對着咪高峰說話。完成後放開按鈕，音訊便會轉換為文字並列印到主控台。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    試試不同類型的句子，也試試包含發音相同但意思不同的字詞的句子。例如，如果你以英語交談，請說「I want to buy two bananas and an apple too」，並留意系統如何根據字詞的上下文，而不只是發音，選用正確的 to、two 和 too。

> 💁 你可以在 [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) 資料夾中找到此程式碼。

😀 你的語音轉文字程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->