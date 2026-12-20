# 文字轉語音 - Wio Terminal

在本課程中，你會將文字轉換為語音，以提供語音回饋。

## 文字轉語音

你在上一課用來將語音轉換為文字的語音服務 SDK，亦可用來將文字轉換回語音。

## 取得語音清單

要求語音時，你需要提供要使用的語音，因為語音可以用多種不同的聲線產生。每種語言都支援多種不同的語音，而你可以透過語音服務 SDK 取得每種語言所支援的語音清單。微控制器的限制在這裡便會帶來影響：呼叫文字轉語音服務以取得支援的語音清單時，會傳回一份超過 77KB 的 JSON 文件，對 Wio Terminal 來說太大，無法處理。在撰寫本文時，完整清單包含 215 種語音，每種語音都以類似以下的 JSON 文件定義：

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

這份 JSON 是 **Aria** 語音的資料，它有多種語音風格。將文字轉換為語音時，只需要使用短名稱 `en-US-AriaNeural`.

你不應在微控制器上下載並解碼整份清單，而是需要編寫更多無伺服器程式碼，取得你所用語言的語音清單，並從 Wio Terminal 呼叫這段程式碼。然後，你的程式碼便可從清單中選取合適的語音，例如找到的第一種語音。

### 工作 - 建立無伺服器函式以取得語音清單

1. 開啟你的 `smart-timer-trigger` 專案，並在 VS Code 中開啟終端機，確保虛擬環境已啟用。如果沒有，請關閉並重新建立終端機。

1. 開啟 `local.settings.json` 檔案，並加入語音 API 金鑰和位置的設定：

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    將 `<key>` 替換為語音服務資源的 API 金鑰。將 `<location>` 替換為你建立語音服務資源時使用的位置。

1. 為此應用程式新增名為 `get-voices` 的 HTTP 觸發程序，並在 VS Code 終端機中，於函式應用程式專案的根資料夾執行以下命令：

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    這會建立名為 `get-voices`.

1. 的 HTTP 觸發程序。將 `__init__.py` 資料夾中的 `get-voices` 檔案內容替換為以下內容：

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    這段程式碼會向端點發出 HTTP 要求以取得語音。語音清單是一大段包含所有語言語音的 JSON，因此程式碼會篩選出要求本文中指定語言的語音，然後擷取短名稱並以 JSON 清單形式傳回。短名稱是將文字轉換為語音所需的值，因此只會傳回這個值。

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. 在本機執行函式應用程式。然後，你可以像測試 `text-to-timer` HTTP 觸發程序一樣，使用 curl 等工具呼叫它。請確保以 JSON 本文傳入你的語言：

    ```json
    {
        "language":"<language>"
    }
    ```

    將 `<language>` 替換為你的語言，例如 `en-GB`，或 `zh-CN`.

> 💁 你可以在 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 資料夾中找到這段程式碼。

### 工作 - 從 Wio Terminal 取得語音

1. 如果尚未開啟，請在 VS Code 中開啟 `smart-timer` 專案。

1. 開啟 `config.h` 標頭檔，並加入函式應用程式的 URL：

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    將 `<URL>` 替換為函式應用程式中 `get-voices` HTTP 觸發程序的 URL。這會與 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，不過函式名稱會是 `get-voices` 而不是 `text-to-timer`.

1. 在 `src` 資料夾中建立名為 `text_to_speech.h`的新檔案。這個檔案會用來定義一個將文字轉換為語音的類別。

1. 在新 `text_to_speech.h` 檔案的頂部加入以下 include 指示詞：

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. 在下方加入以下程式碼，以宣告 `TextToSpeech` 類別，以及一個可在應用程式其餘部分使用的實例：

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. 若要呼叫函式應用程式，你需要宣告一個 WiFi 用戶端。在類別的 `private` 部分加入以下內容：

    ```cpp
    WiFiClient _client;
    ```

1. 在 `private` 部分中，加入一個用來儲存所選語音的欄位：

    ```cpp
    String _voice;
    ```

1. 在 `public` 部分中，加入一個 `init` 函式，用來取得第一種語音：

    ```cpp
    void init()
    {
    }
    ```

1. 若要取得語音，需要將包含語言的 JSON 文件傳送至函式應用程式。在 `init` 函式中加入以下程式碼以建立這份 JSON 文件：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. 接着建立一個 `HTTPClient`，然後用它將 JSON 文件以 POST 方式傳送至函式應用程式，以取得語音：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 在下方加入程式碼以檢查回應代碼；如果是 200 (成功)，便擷取語音清單，並從清單中取得第一種語音：

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. 完成後，結束 HTTP 用戶端連線：

    ```cpp
    httpClient.end();
    ```

1. 開啟 `main.cpp` 檔案，並在頂部加入以下 include 指示詞，以引入這個新標頭檔：

    ```cpp
    #include "text_to_speech.h"
    ```

1. 在 `setup` 函式中，呼叫 `speechToText.init();`之後，加入以下程式碼以初始化 `TextToSpeech` 類別：

    ```cpp
    textToSpeech.init();
    ```

1. 建置這段程式碼，將它上載至 Wio Terminal，然後透過序列監視器測試。請確保函式應用程式正在執行。

    你會看到函式應用程式傳回的可用語音清單，以及所選取的語音。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## 將文字轉換為語音

選好要使用的語音後，便可用它將文字轉換為語音。將語音轉換為文字時，同樣會受到語音方面的記憶體限制，因此你需要先將語音寫入 SD 卡，再透過 ReSpeaker 播放。

> 💁 在這個專案較早的課程中，你曾使用快閃記憶體儲存從麥克風擷取的語音。本課程使用 SD 卡，因為使用 Seeed 音訊程式庫從卡中播放音訊較為容易。

另外還有一項限制需要考慮，就是語音服務提供的音訊資料，以及 Wio Terminal 支援的格式。與完整電腦不同，微控制器的音訊程式庫支援的音訊格式可能非常有限。例如，可透過 ReSpeaker 播放聲音的 Seeed Arduino Audio 程式庫，只支援 44.1KHz 取樣率的音訊。Azure 語音服務可以提供多種格式的音訊，但都不使用這個取樣率，只提供 8KHz、16KHz、24KHz 和 48KHz。這表示音訊需要重新取樣至 44.1KHz，而這需要的資源超出 Wio Terminal 的能力，尤其是記憶體。

需要處理這類資料時，通常最好使用無伺服器程式碼，尤其是資料透過網絡呼叫取得時。Wio Terminal 可以呼叫無伺服器函式，傳入要轉換的文字，而無伺服器函式則可呼叫語音服務將文字轉換為語音，並將音訊重新取樣至所需的取樣率。然後，它可以傳回符合 Wio Terminal 需求的音訊，讓音訊儲存至 SD 卡並透過 ReSpeaker 播放。

### 工作 - 建立無伺服器函式以將文字轉換為語音

1. 開啟你的 `smart-timer-trigger` 專案，並在 VS Code 中開啟終端機，確保虛擬環境已啟用。如果沒有，請關閉並重新建立終端機。

1. 為此應用程式新增名為 `text-to-speech` 的 HTTP 觸發程序，並在 VS Code 終端機中，於函式應用程式專案的根資料夾執行以下命令：

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    這會建立名為 `text-to-speech`.

1. 的 HTTP 觸發程序。 [librosa](https://librosa.org) Pip 套件提供重新取樣音訊的函式，因此請在 `requirements.txt` 檔案中加入這個套件：

    ```sh
    librosa
    ```

    加入套件後，請在 VS Code 終端機中執行以下命令以安裝 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ 如果你使用 Linux（包括 Raspberry Pi OS），可能需要安裝 `libsndfile` 並執行以下命令：
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. 若要將文字轉換為語音，你不能直接使用語音 API 金鑰，而需要先要求存取權杖，並使用 API 金鑰驗證存取權杖要求。開啟 `__init__.py` 資料夾中的 `text-to-speech` 檔案，並將當中的所有程式碼替換為以下內容：

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    這段程式碼會定義從設定讀取的位置和語音金鑰常數，然後定義 `get_access_token` 函式，以取得語音服務的存取權杖。

1. 在這段程式碼下方加入以下內容：

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    這段程式碼定義了將文字轉換為語音的 HTTP 觸發程序。它會從要求所設定的 JSON 本文中擷取要轉換的文字、語言和語音，建立用來要求語音的 SSML，然後呼叫相關的 REST API，並使用存取權杖進行驗證。這個 REST API 呼叫會傳回以 16 位元、48KHz、單聲道 WAV 檔案編碼的音訊，其格式由 `playback_format`的值定義，並會傳送至 REST API 呼叫。

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. 在本機執行函式應用程式，或將它部署至雲端。然後，你可以像測試 `text-to-timer` HTTP 觸發程序一樣，使用 curl 等工具呼叫它。請確保以 JSON 本文傳入語言、語音和文字：

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    將 `<language>` 替換為你的語言，例如 `en-GB`，或 `zh-CN`。將 `<voice>` 替換為你想使用的語音。將 `<text>` 替換為你想轉換為語音的文字。你可以將輸出儲存至檔案，並使用任何可播放 WAV 檔案的音訊播放器播放。

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    這會將音訊儲存至 `hello.wav` 目前的資料夾中。

> 💁 你可以在 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 資料夾中找到這段程式碼。

### 工作 - 從 Wio Terminal 取得語音

1. 如果尚未開啟，請在 VS Code 中開啟 `smart-timer` 專案。

1. 開啟 `config.h` 標頭檔，並加入函式應用程式的 URL：

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    將 `<URL>` 替換為函式應用程式中 `text-to-speech` HTTP 觸發程序的 URL。這會與 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，不過函式名稱會是 `text-to-speech` 而不是 `text-to-timer`.

1. 開啟 `text_to_speech.h` 標頭檔，並在 `public` 部分中加入以下方法 `TextToSpeech` 類別：

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. 在 `convertTextToSpeech` 方法中加入以下程式碼，以建立要傳送至函式應用程式的 JSON：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    這會將語言、語音和文字寫入 JSON 文件，然後將它序列化為字串。

1. 在下方加入以下程式碼以呼叫函式應用程式：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    這會建立一個 HTTPClient，然後使用 JSON 文件向文字轉語音 HTTP 觸發程序發出 POST 要求。

1. 如果呼叫成功，便可將函式應用程式呼叫傳回的原始二進制資料串流寫入 SD 卡上的檔案。加入以下程式碼以執行此操作：

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    這段程式碼會檢查回應；如果是 200 (成功)，便會將二進制資料串流寫入 SD 卡根目錄中名為 `SPEECH.WAV`.

1. 的方法結尾處，請關閉 HTTP 連線：

    ```cpp
    httpClient.end();
    ```

1. 現在可以將要讀出的文字轉換成音訊。在 `main.cpp` 檔案中，將以下一行加到 `say` 函式的末尾，以將要讀出的文字轉換成音訊：

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### 工作 — 從 Wio Terminal 播放音訊

<strong>即將推出</strong>

## 將你的函式應用程式部署至雲端

在本機執行函式應用程式的原因，是因為 `librosa` Linux 上的 Pip 套件依賴一個預設未安裝的程式庫，必須先安裝這個程式庫，函式應用程式才能執行。函式應用程式採用無伺服器架構 — 你無法管理任何伺服器，因此也無法預先安裝這個程式庫。

另一個做法是使用 Docker 容器部署函式應用程式。每當雲端需要啟動函式應用程式的新執行個體時，就會部署這個容器 (例如需求超出可用資源時，或函式應用程式閒置一段時間後被關閉時).

你可以在以下位置找到設定函式應用程式並透過 Docker 部署的指示： [Microsoft Docs 上的「使用自訂容器在 Linux 上建立函式」文件](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

部署完成後，你可以修改 Wio Terminal 程式碼以存取此函式：

1. 將 Azure Functions 憑證加入 `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. 將所有引入 `<WiFiClient.h>` 改為 `<WiFiClientSecure.h>`.

1. 將所有 `WiFiClient` 欄位改為 `WiFiClientSecure`.

1. 在每個包含 `WiFiClientSecure` 欄位的類別中，加入建構函式，並在該建構函式中設定憑證：

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->