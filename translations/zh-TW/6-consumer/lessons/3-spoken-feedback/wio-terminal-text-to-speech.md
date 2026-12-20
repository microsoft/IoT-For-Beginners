# 文字轉語音 - Wio Terminal

在本課程中，您將把文字轉換成語音，提供語音回饋。

## 文字轉語音

您在上一課中用來將語音轉換成文字的語音服務 SDK，也可以用來將文字轉換回語音。

## 取得語音清單

要求產生語音時，您需要指定要使用的語音，因為語音可以使用多種不同的聲音產生。每種語言都支援多種不同的語音，您可以從語音服務 SDK 取得各語言支援的語音清單。這時就會遇到微控制器的限制——取得文字轉語音服務支援語音清單的呼叫會傳回一份超過 77KB 的 JSON 文件，對 Wio Terminal 來說太大，無法處理。撰寫本文時，完整清單包含 215 種語音，每種語音都以類似以下的 JSON 文件定義：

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

這份 JSON 是 **Aria** 語音的資料，該語音有多種語音風格。將文字轉換成語音時，只需要使用簡稱， `en-US-AriaNeural`.

您不必在微控制器上下載並解碼整份清單，而是需要撰寫更多無伺服器程式碼，以取得您所使用語言的語音清單，並從 Wio Terminal 呼叫這段程式碼。接著，您的程式碼就能從清單中選擇適當的語音，例如找到的第一種語音。

### 工作 - 建立無伺服器函式以取得語音清單

1. 開啟您的 `smart-timer-trigger` VS Code 中的專案，並開啟終端機，確認虛擬環境已啟用。如果尚未啟用，請關閉並重新建立終端機。

1. 開啟 `local.settings.json` 檔案，並新增語音 API 金鑰和位置的設定：

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    將 `<key>` 替換成語音服務資源的 API 金鑰。將 `<location>` 替換成您建立語音服務資源時使用的位置。

1. 在此應用程式中新增名為 `get-voices` 的 HTTP 觸發程序，請在 VS Code 終端機中，從函式應用程式專案的根資料夾執行以下命令：

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    這會建立名為 `get-voices`.

1. 的 `__init__.py` 資料夾中的 `get-voices` 檔案，並將其內容替換成以下內容：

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

    這段程式碼會向端點傳送 HTTP 要求以取得語音。語音清單是一大段包含所有語言語音的 JSON，因此會篩選出要求本文中所傳入語言的語音，再擷取簡稱並以 JSON 清單傳回。簡稱是將文字轉換成語音所需的值，因此只會傳回這個值。

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. 在本機執行函式應用程式。接著，您可以使用 curl 等工具，以測試 `text-to-timer` HTTP 觸發程序時相同的方式呼叫此函式。請務必以 JSON 本文傳入語言：

    ```json
    {
        "language":"<language>"
    }
    ```

    將 `<language>` 替換成您的語言，例如 `en-GB`，或 `zh-CN`.

> 💁 您可以在 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 資料夾中找到這段程式碼。

### 工作 - 從 Wio Terminal 取得語音

1. 如果尚未開啟，請在 VS Code 中開啟 `smart-timer` 專案。

1. 開啟 `config.h` 標頭檔，並新增函式應用程式的 URL：

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    將 `<URL>` 替換成您函式應用程式中 `get-voices` HTTP 觸發程序的 URL。這會與 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，但函式名稱是 `get-voices` 而不是 `text-to-timer`.

1. 在 `src` 資料夾中建立名為 `text_to_speech.h`的新檔案。這個檔案將用來定義一個將文字轉換成語音的類別。

1. 在新 `text_to_speech.h` 檔案的頂端新增以下 include 指示詞：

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

1. 在此下方新增以下程式碼，以宣告 `TextToSpeech` 類別，以及可在應用程式其他部分使用的執行個體：

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. 若要呼叫函式應用程式，您需要宣告 WiFi 用戶端。將以下內容新增至類別的 `private` 區段：

    ```cpp
    WiFiClient _client;
    ```

1. 在 `private` 區段中，新增一個欄位來存放所選語音：

    ```cpp
    String _voice;
    ```

1. 在 `public` 區段中，新增一個 `init` 函式，以取得第一種語音：

    ```cpp
    void init()
    {
    }
    ```

1. 若要取得語音，必須將包含語言的 JSON 文件傳送至函式應用程式。將以下程式碼新增至 `init` 函式，以建立此 JSON 文件：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. 接著建立一個 `HTTPClient`，然後使用它將 JSON 文件以 POST 方式傳送至函式應用程式，以取得語音：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 在下方新增程式碼以檢查回應代碼；如果是 200 (（成功）)，就擷取語音清單，並取得清單中的第一種語音：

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

1. 之後，結束 HTTP 用戶端連線：

    ```cpp
    httpClient.end();
    ```

1. 開啟 `main.cpp` 檔案，並在頂端新增以下 include 指示詞，以包含這個新的標頭檔：

    ```cpp
    #include "text_to_speech.h"
    ```

1. 在 `setup` 函式中，位於呼叫 `speechToText.init();`之後，新增以下內容以初始化 `TextToSpeech` 類別：

    ```cpp
    textToSpeech.init();
    ```

1. 建置這段程式碼，將其上傳至 Wio Terminal，並透過序列監控視窗進行測試。請確認函式應用程式正在執行。

    您會看到函式應用程式傳回的可用語音清單，以及所選的語音。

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

## 將文字轉換成語音

選好要使用的語音後，就可以用它將文字轉換成語音。將語音轉換成文字時，也會遇到與語音相同的記憶體限制，因此您需要將語音寫入 SD 卡，準備透過 ReSpeaker 播放。

> 💁 在本專案較早的課程中，您曾使用快閃記憶體儲存從麥克風擷取的語音。本課程使用 SD 卡，因為透過 Seeed 音訊程式庫從 SD 卡播放音訊更容易。

還有另一項限制需要考量：語音服務提供的音訊資料，以及 Wio Terminal 支援的格式。與一般電腦不同，微控制器的音訊程式庫支援的音訊格式可能非常有限。例如，可透過 ReSpeaker 播放音效的 Seeed Arduino Audio 程式庫只支援 44.1KHz 取樣率的音訊。Azure 語音服務可提供多種格式的音訊，但其中沒有任何格式使用這種取樣率；它只提供 8KHz、16KHz、24KHz 和 48KHz。這表示音訊必須重新取樣為 44.1KHz，而這需要比 Wio Terminal 所具備更多的資源，尤其是記憶體。

需要進行這類資料處理時，通常最好使用無伺服器程式碼，尤其是資料是透過網路呼叫取得的情況。Wio Terminal 可以呼叫無伺服器函式，傳入要轉換的文字；無伺服器函式則可以呼叫語音服務將文字轉換成語音，並將音訊重新取樣為所需的取樣率。接著，它可以傳回 Wio Terminal 所需格式的音訊，讓音訊能儲存到 SD 卡並透過 ReSpeaker 播放。

### 工作 - 建立無伺服器函式以將文字轉換成語音

1. 開啟您的 `smart-timer-trigger` VS Code 中的專案，並開啟終端機，確認虛擬環境已啟用。如果尚未啟用，請關閉並重新建立終端機。

1. 在此應用程式中新增名為 `text-to-speech` 的 HTTP 觸發程序，請在 VS Code 終端機中，從函式應用程式專案的根資料夾執行以下命令：

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    這會建立名為 `text-to-speech`.

1. 的 HTTP 觸發程序 [librosa](https://librosa.org) Pip 套件具有重新取樣音訊的函式，因此請將它新增至 `requirements.txt` 檔案：

    ```sh
    librosa
    ```

    新增完成後，請在 VS Code 終端機中使用以下命令安裝 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ 如果您使用 Linux（包括 Raspberry Pi OS），可能需要安裝 `libsndfile` ，請使用以下命令：
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. 若要將文字轉換成語音，您不能直接使用語音 API 金鑰，而是需要要求存取權杖，並使用 API 金鑰驗證存取權杖要求。開啟 `__init__.py` 資料夾中的 `text-to-speech` 檔案，並將其中所有程式碼替換成以下內容：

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

    這段程式碼定義了從設定中讀取的位置和語音金鑰常數，接著定義 `get_access_token` 函式，用來取得語音服務的存取權杖。

1. 在這段程式碼下方新增以下內容：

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

    這段程式碼定義了將文字轉換成語音的 HTTP 觸發程序。它會從要求所設定的 JSON 本文中擷取要轉換的文字、語言和語音，建立用來要求語音的 SSML，然後使用存取權杖進行驗證並呼叫相應的 REST API。這個 REST API 呼叫會傳回以 16 位元、48KHz 單聲道 WAV 檔案編碼的音訊，其格式由 `playback_format`的值定義，並傳送至 REST API 呼叫。

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. 在本機執行函式應用程式，或將它部署至雲端。接著，您可以使用 curl 等工具，以測試 `text-to-timer` HTTP 觸發程序時相同的方式呼叫此函式。請務必以 JSON 本文傳入語言、語音和文字：

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    將 `<language>` 替換成您的語言，例如 `en-GB`，或 `zh-CN`。將 `<voice>` 替換成您要使用的語音。將 `<text>` 替換成您要轉換成語音的文字。您可以將輸出儲存至檔案，並使用任何能播放 WAV 檔案的音訊播放器播放。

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

    這會將音訊儲存至 `hello.wav` 目前目錄中的檔案。

> 💁 您可以在 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 資料夾中找到這段程式碼。

### 工作 - 從 Wio Terminal 取得語音

1. 如果尚未開啟，請在 VS Code 中開啟 `smart-timer` 專案。

1. 開啟 `config.h` 標頭檔，並新增函式應用程式的 URL：

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    將 `<URL>` 替換成您函式應用程式中 `text-to-speech` HTTP 觸發程序的 URL。這會與 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，但函式名稱是 `text-to-speech` 而不是 `text-to-timer`.

1. 開啟 `text_to_speech.h` 標頭檔，並將以下方法新增至 `public` 區段中的 `TextToSpeech` 類別：

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. 在 `convertTextToSpeech` 方法中新增以下程式碼，以建立要傳送至函式應用程式的 JSON：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    這段程式碼會將語言、語音和文字寫入 JSON 文件，然後將其序列化為字串。

1. 在這段程式碼下方新增以下內容，以呼叫函式應用程式：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    這會建立一個 HTTPClient，然後使用 JSON 文件向文字轉語音 HTTP 觸發程序發出 POST 要求。

1. 如果呼叫成功，就可以將函式應用程式呼叫所傳回的原始二進位資料串流至 SD 卡上的檔案。新增以下程式碼來完成此操作：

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

    這段程式碼會檢查回應；如果是 200 (（成功）)，就會將二進位資料串流至 SD 卡根目錄中名為 `SPEECH.WAV`.

1. 的方法結尾處，請關閉 HTTP 連線：

    ```cpp
    httpClient.end();
    ```

1. 現在可以將要朗讀的文字轉換成音訊。在 `main.cpp` 檔案中，將以下程式碼行加到 `say` 函式的結尾，以將要朗讀的文字轉換成音訊：

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### 任務 - 從 Wio Terminal 播放音訊

<strong>即將推出</strong>

## 將函式應用程式部署至雲端

在本機執行函式應用程式的原因是， `librosa` Linux 上的 Pip 套件依賴一個預設未安裝的程式庫，因此必須先安裝，函式應用程式才能執行。函式應用程式是無伺服器的，沒有可供您管理的伺服器，因此無法預先安裝這個程式庫。

因此，您應改用 Docker 容器部署函式應用程式。每當雲端需要啟動函式應用程式的新執行個體時，就會部署此容器 (例如，需求超出可用資源時，或是函式應用程式閒置一段時間而關閉時).

您可以在以下文件中找到設定函式應用程式並透過 Docker 部署的操作說明： [在 Linux 上使用自訂容器建立函式（Microsoft Docs 文件）](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

部署完成後，您可以修改 Wio Terminal 程式碼以存取此函式：

1. 將 Azure Functions 憑證新增至 `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. 將所有 `<WiFiClient.h>` 的 include 改為 `<WiFiClientSecure.h>`.

1. 將所有 `WiFiClient` 欄位改為 `WiFiClientSecure`.

1. 在每個具有 `WiFiClientSecure` 欄位的類別中，新增建構函式，並在該建構函式中設定憑證：

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->