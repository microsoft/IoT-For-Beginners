# 語音轉文字 - Raspberry Pi

在本課程的這個部分中，您將撰寫程式碼，使用語音服務將擷取的音訊中的語音轉換為文字。

## 將音訊傳送至語音服務

您可以使用 REST API 將音訊傳送至語音服務。若要使用語音服務，您必須先要求存取權杖，然後使用該權杖存取 REST API。這些存取權杖會在 10 分鐘後過期，因此您的程式碼應定期要求新的權杖，以確保權杖隨時保持最新。

### 工作 - 取得存取權杖

1. 開啟 `smart-timer` Pi 上的專案。

1. 移除 `play_audio` 函式。這已不再需要，因為您不希望智慧計時器將您說的話重複播放給您聽。

1. 在 `app.py` 檔案頂端加入下列匯入陳述式：

    ```python
    import requests
    ```

1. 在 `while True` 迴圈上方加入下列程式碼，宣告語音服務的一些設定：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    將 `<key>` 替換為語音服務資源的 API 金鑰。將 `<location>` 替換為建立語音服務資源時使用的位置。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. 在下方加入下列函式，以取得存取權杖：

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    這會呼叫權杖簽發端點，並將 API 金鑰作為標頭傳入。此呼叫會傳回存取權杖，可用來呼叫語音服務。

1. 在下方宣告一個函式，使用 REST API 將擷取的音訊中的語音轉換為文字：

    ```python
    def convert_speech_to_text(buffer):
    ```

1. 在此函式中，設定 REST API URL 和標頭：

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

    這會使用語音服務資源的位置建立 URL，接著在標頭中填入來自 `get_access_token` 函式的存取權杖，以及擷取音訊時使用的取樣率。最後，它會定義一些要與 URL 一同傳送的參數，其中包含音訊所使用的語言。

1. 在下方加入下列程式碼，呼叫 REST API 並取得文字：

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    這會呼叫 URL，並解碼回應中的 JSON 值。回應中的 `RecognitionStatus` 值會指出呼叫是否成功將語音擷取為文字；如果 `Success` 則函式會傳回文字，否則會傳回空字串。

1. 在 `while True:` 迴圈上方定義一個函式，用來處理語音轉文字服務傳回的文字。目前此函式只會將文字列印到主控台。

    ```python
    def process_text(text):
        print(text)
    ```

1. 最後，將對 `play_audio` 的呼叫替換為在 `while True` 迴圈中對 `convert_speech_to_text` 函式的呼叫，並將文字傳遞給 `process_text` 函式：

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. 執行程式碼。按下按鈕並對著麥克風說話。說完後放開按鈕，音訊就會轉換為文字並列印到主控台。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    試試不同類型的句子，以及字詞發音相同但意思不同的句子。例如，如果您使用英文，請說「I want to buy two bananas and an apple too」，並注意它會根據字詞的上下文，而不只是發音，正確使用 to、two 和 too。

> 💁 您可以在 [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) 資料夾中找到這段程式碼。

😀 您的語音轉文字程式執行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->