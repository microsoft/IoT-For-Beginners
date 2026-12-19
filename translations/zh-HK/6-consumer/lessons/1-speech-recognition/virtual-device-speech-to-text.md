# 語音轉文字 - 虛擬 IoT 裝置

在本課程的這部分，你會編寫程式碼，使用語音服務將麥克風收錄的語音轉換成文字。

## 將語音轉換成文字

在 Windows、Linux 和 macOS 上，可以使用語音服務 Python SDK 聆聽麥克風，並將偵測到的語音轉換成文字。它會持續聆聽、偵測音訊音量，並在音量下降時（例如一段語音結束時）傳送語音進行文字轉換。

### 工作 - 將語音轉換成文字

1. 在電腦上建立新的 Python 應用程式，並放在名為 `smart-timer` 的資料夾中，內含一個名為 `app.py` 的單一檔案和 Python 虛擬環境。

1. 安裝語音服務的 Pip 套件。請確保你是在已啟用虛擬環境的終端機中安裝套件。

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ 如果你遇到以下錯誤：
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > 你需要更新 Pip。使用以下命令更新，然後再次嘗試安裝套件
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 將以下匯入項目加入 `app.py` 檔案：

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    這會匯入一些用來識別語音的類別。

1. 加入以下程式碼以宣告一些設定：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    將 `<key>` 替換為語音服務的 API 金鑰。將 `<location>` 替換為你建立語音服務資源時所用的位置。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. 加入以下程式碼以建立語音辨識器：

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. 語音辨識器會在背景執行緒中運作，聆聽音訊並將其中的語音轉換成文字。你可以透過回呼函式取得文字；這個函式由你定義，並傳遞給辨識器。每次偵測到語音時，都會呼叫回呼函式。加入以下程式碼以定義回呼函式並將它傳遞給辨識器，同時定義一個處理文字並將其輸出至主控台的函式：

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. 只有在你明確啟動語音辨識器後，它才會開始聆聽。加入以下程式碼以啟動辨識。這項工作會在背景執行，因此你的應用程式也需要一個會休眠的無限迴圈，讓應用程式持續執行。

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. 執行此應用程式。對着麥克風說話，轉換成文字的音訊就會輸出到主控台。

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    嘗試不同類型的句子，也試試包含讀音相同但意思不同的字詞的句子。例如，如果你用英語說話，可以說 'I want to buy two bananas and an apple too'，並留意系統如何根據字詞的語境，而不只是讀音，正確使用 to、two 和 too。

> 💁 你可以在以下位置找到這段程式碼： [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) 資料夾。

😀 你的語音轉文字程式成功運作了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->