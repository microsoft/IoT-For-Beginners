# 文字轉語音 - 虛擬 IoT 裝置

在本課程的這個部分，你將撰寫程式碼，使用語音服務將文字轉換為語音。

## 將文字轉換為語音

你在上一課使用的語音服務 SDK 可將語音轉換為文字，也可以用來將文字轉換回語音。要求產生語音時，你需要提供要使用的語音，因為語音可以使用各種不同的聲音產生。

每種語言都支援多種不同的語音，你可以從語音服務 SDK 取得各語言支援語音的清單。

### 工作 - 將文字轉換為語音

1. 在 VS Code 中開啟 `smart-timer` 專案，並確認終端機中已載入虛擬環境。

1. 匯入 `SpeechSynthesizer` （位於 `azure.cognitiveservices.speech` 套件中的）項目，並將它加入現有的匯入項目：

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. 在 `say` 函式上方，建立一個要與語音合成器搭配使用的語音設定：

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    這會使用辨識器所使用的相同 API 金鑰、位置和語言。

1. 在此下方，加入以下程式碼以取得語音並將其設為語音設定：

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    這會擷取所有可用語音的清單，然後找出第一個符合目前使用語言的語音。

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. 更新 `say` 函式的內容，為回應產生 SSML：

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. 在此下方，停止語音辨識、朗讀 SSML，然後重新開始辨識：

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    朗讀文字時會停止辨識，以避免系統偵測到計時器啟動的公告、將其傳送至 LUIS，並可能將其解讀為設定新計時器的要求。

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. 執行應用程式，並確認函式應用程式也正在執行。設定幾個計時器，你會聽到語音回應，告知計時器已設定；計時器結束時，則會再聽到另一則語音回應。

> 💁 你可以在 [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的計時器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->