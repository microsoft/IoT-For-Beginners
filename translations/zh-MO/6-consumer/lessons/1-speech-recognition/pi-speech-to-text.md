# 語音轉文字 - Raspberry Pi

在本課程的這部分，你會編寫程式碼，使用語音服務將擷取到的音訊中的語音轉換為文字。

## 將音訊傳送至語音服務

可以使用 REST API 將音訊傳送至語音服務。要使用語音服務，你首先需要申請存取權杖，然後使用該權杖存取 REST API。這些存取權杖會在 10 分鐘後失效，因此你的程式碼應定期申請新權杖，以確保權杖一直是最新的。

### 任務 - 取得存取權杖

1. 開啟 `smart-timer` 專案（位於你的 Pi 上）。

1. 移除 `play_audio` 函數。這個函數已不再需要，因為你不希望智能計時器重複播放你說過的內容。

1. 在 `app.py` 檔案的頂部加入以下 import：

    ```python
    import requests
    ```

1. 在 `while True` 迴圈上方加入以下程式碼，宣告語音服務的部分設定：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    將 `<key>` 替換為語音服務資源的 API 金鑰。將 `<location>` 替換為你建立語音服務資源時使用的位置。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. 在此下方加入以下函數，以取得存取權杖：

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    此函數會呼叫權杖發行端點，並將 API 金鑰作為標頭傳送。此呼叫會傳回存取權杖，可用於呼叫語音服務。

1. 在此下方宣告一個函數，使用 REST API 將擷取到的音訊中的語音轉換為文字：

    ```python
    def convert_speech_to_text(buffer):
    ```

1. 在此函數內設定 REST API URL 和標頭：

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

    此程式碼會使用語音服務資源的位置建立 URL，然後在標頭中填入來自 `get_access_token` 函數的存取權杖，以及用於擷取音訊的取樣率。最後，它會定義一些要與 URL 一併傳送的參數，其中包含音訊所用的語言。

1. 在此下方加入以下程式碼，呼叫 REST API 並取得傳回的文字：

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    此程式碼會呼叫 URL，並解碼回應中傳回的 JSON 值。回應中的 `RecognitionStatus` 值表示呼叫是否成功將語音轉換為文字；如果 `Success` ，函數便會傳回文字，否則會傳回空字串。

1. 在 `while True:` 迴圈上方，定義一個函數來處理語音轉文字服務傳回的文字。這個函數目前只會將文字列印到主控台。

    ```python
    def process_text(text):
        print(text)
    ```

1. 最後，將對 `play_audio` 的呼叫，在 `while True` 迴圈中替換為對 `convert_speech_to_text` 函數的呼叫，並將文字傳遞給 `process_text` 函數：

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. 執行程式碼。按下按鈕並對着麥克風說話。說完後放開按鈕，音訊便會轉換為文字並列印到主控台。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    嘗試說出不同類型的句子，也試試包含發音相同但意思不同的詞語的句子。例如，如果你使用英語，請說「I want to buy two bananas and an apple too」，並留意程式如何根據詞語的上下文，而不只是發音，正確使用 to、two 和 too。

> 💁 你可以在 [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) 資料夾中找到此程式碼。

😀 你的語音轉文字程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->