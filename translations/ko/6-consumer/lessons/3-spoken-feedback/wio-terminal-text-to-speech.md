# 텍스트 음성 변환 - Wio Terminal

이 단원에서는 텍스트를 음성으로 변환하여 음성 피드백을 제공합니다.

## 텍스트 음성 변환

지난 단원에서 음성을 텍스트로 변환하는 데 사용한 음성 서비스 SDK를 사용하면 텍스트를 다시 음성으로 변환할 수 있습니다.

## 음성 목록 가져오기

음성을 요청할 때는 사용할 음성을 지정해야 합니다. 다양한 음성을 사용해 음성을 생성할 수 있기 때문입니다. 각 언어는 여러 음성을 지원하며, 음성 서비스 SDK에서 각 언어의 지원 음성 목록을 가져올 수 있습니다. 여기서 마이크로컨트롤러의 한계가 문제가 됩니다. 텍스트 음성 변환 서비스에서 지원하는 음성 목록을 가져오라는 호출은 크기가 77KB가 넘는 JSON 문서이며, Wio Terminal에서 처리하기에는 너무 큽니다. 이 글을 작성하는 시점에 전체 목록에는 215개의 음성이 있으며, 각 음성은 다음과 같은 JSON 문서로 정의됩니다.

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

이 JSON은 **Aria** 음성에 해당하며, 여러 음성 스타일이 있습니다. 텍스트를 음성으로 변환할 때 필요한 것은 짧은 이름인 `en-US-AriaNeural`.

이 전체 목록을 마이크로컨트롤러에 다운로드하고 디코딩하는 대신, 사용 중인 언어의 음성 목록을 가져오는 서버리스 코드를 추가로 작성하고 Wio Terminal에서 이를 호출해야 합니다. 그런 다음 코드에서 목록에 있는 적절한 음성을 선택할 수 있습니다. 예를 들어, 찾은 첫 번째 음성을 선택할 수 있습니다.

### 작업 - 음성 목록을 가져오는 서버리스 함수 만들기

1. 다음을 엽니다 `smart-timer-trigger` VS Code에서 프로젝트를 열고, 가상 환경이 활성화되어 있는지 확인하면서 터미널을 엽니다. 활성화되어 있지 않다면 터미널을 종료한 다음 다시 만드세요.

1. 다음을 엽니다 `local.settings.json` 파일에 음성 API 키와 위치 설정을 추가합니다:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    다음을 바꿉니다 `<key>` 음성 서비스 리소스의 API 키로 바꿉니다. 다음을 바꿉니다 `<location>` 음성 서비스 리소스를 만들 때 사용한 위치로 바꿉니다.

1. 이 앱에 다음 이름의 새 HTTP 트리거를 추가합니다 `get-voices` 함수 앱 프로젝트의 루트 폴더에서 VS Code 터미널을 열고 다음 명령을 실행합니다:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    이렇게 하면 다음 이름의 HTTP 트리거가 만들어집니다 `get-voices`.

1. 다음 파일의 내용을 바꿉니다 `__init__.py` 다음 폴더에 있는 `get-voices` 파일에 다음 내용을 넣습니다:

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

    이 코드는 엔드포인트에 HTTP 요청을 보내 음성을 가져옵니다. 음성 목록은 모든 언어의 음성이 포함된 큰 JSON 블록이므로, 요청 본문에 전달된 언어의 음성만 필터링한 다음 짧은 이름을 추출하여 JSON 목록으로 반환합니다. 짧은 이름은 텍스트를 음성으로 변환하는 데 필요한 값이므로 이 값만 반환됩니다.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. 함수 앱을 로컬에서 실행합니다. 그런 다음 curl과 같은 도구를 사용하여 테스트할 수 있습니다. 테스트 방법은 `text-to-timer` HTTP 트리거와 같습니다. 언어를 JSON 본문으로 전달해야 합니다:

    ```json
    {
        "language":"<language>"
    }
    ```

    다음을 바꿉니다 `<language>` 사용할 언어로 바꿉니다. 예를 들면 `en-GB`또는 `zh-CN`.

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 폴더.

### 작업 - Wio Terminal에서 음성 가져오기

1. 다음을 엽니다 `smart-timer` VS Code에서 아직 열려 있지 않다면 프로젝트를 엽니다.

1. 다음을 엽니다 `config.h` 헤더 파일에 함수 앱의 URL을 추가합니다:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    다음을 바꿉니다 `<URL>` 함수 앱의 `get-voices` HTTP 트리거 URL로 바꿉니다. 이 URL은 다음 값과 같지만 `TEXT_TO_TIMER_FUNCTION_URL`함수 이름이 다음으로 되어 있습니다 `get-voices` 대신 `text-to-timer`.

1. 다음 폴더에 새 파일을 만듭니다 `src` 이름을 지정합니다 `text_to_speech.h`. 이 파일은 텍스트를 음성으로 변환하는 클래스를 정의하는 데 사용됩니다.

1. 새 `text_to_speech.h` 파일의 맨 위에 다음 include 지시문을 추가합니다:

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

1. 아래에 다음 코드를 추가하여 `TextToSpeech` 클래스와 앱의 나머지 부분에서 사용할 인스턴스를 선언합니다:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. 함수 앱을 호출하려면 WiFi 클라이언트를 선언해야 합니다. 다음 내용을 `private` 클래스의 섹션에 추가합니다:

    ```cpp
    WiFiClient _client;
    ```

1. 섹션에서 `private` 선택한 음성을 저장할 필드를 추가합니다:

    ```cpp
    String _voice;
    ```

1. 섹션에 `public` 다음을 추가합니다 `init` 첫 번째 음성을 가져오는 함수:

    ```cpp
    void init()
    {
    }
    ```

1. 음성을 가져오려면 언어가 포함된 JSON 문서를 함수 앱에 보내야 합니다. 다음 코드를 `init` 함수에 추가하여 이 JSON 문서를 만듭니다:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. 그다음 다음을 만듭니다 `HTTPClient`, 그런 다음 이를 사용하여 JSON 문서를 게시하고 함수 앱을 호출해 음성을 가져옵니다:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 아래에 응답 코드가 200인지 확인하는 코드를 추가하고, 200이면 (성공), 음성 목록을 추출하고 목록에서 첫 번째 음성을 가져옵니다:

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

1. 그런 다음 HTTP 클라이언트 연결을 종료합니다:

    ```cpp
    httpClient.end();
    ```

1. 다음을 엽니다 `main.cpp` 파일 맨 위에 다음 include 지시문을 추가하여 새 헤더 파일을 포함합니다:

    ```cpp
    #include "text_to_speech.h"
    ```

1. 에서 `setup` 함수에서, 다음 호출 아래에 `speechToText.init();`, 다음 내용을 추가하여 `TextToSpeech` 클래스를 초기화합니다:

    ```cpp
    textToSpeech.init();
    ```

1. 이 코드를 빌드하여 Wio Terminal에 업로드한 다음 직렬 모니터를 통해 테스트합니다. 함수 앱이 실행 중인지 확인하세요.

    함수 앱에서 반환된 사용 가능한 음성 목록과 선택한 음성을 확인할 수 있습니다.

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

## 텍스트를 음성으로 변환

사용할 음성을 정했다면 이를 사용해 텍스트를 음성으로 변환할 수 있습니다. 음성에서 텍스트로 변환할 때와 마찬가지로 메모리 제한이 있으므로, ReSpeaker로 재생할 수 있도록 음성을 SD 카드에 저장해야 합니다.

> 💁 이 프로젝트의 이전 단원에서는 마이크로 녹음한 음성을 저장하기 위해 플래시 메모리를 사용했습니다. 이 단원에서는 Seeed 오디오 라이브러리를 사용해 SD 카드의 오디오를 더 쉽게 재생할 수 있으므로 SD 카드를 사용합니다.

고려해야 할 또 다른 한계는 음성 서비스에서 제공하는 오디오 데이터와 Wio Terminal이 지원하는 형식입니다. 일반 컴퓨터와 달리 마이크로컨트롤러용 오디오 라이브러리는 지원하는 오디오 형식이 매우 제한적일 수 있습니다. 예를 들어 ReSpeaker로 사운드를 재생할 수 있는 Seeed Arduino Audio 라이브러리는 44.1KHz 샘플 속도의 오디오만 지원합니다. Azure 음성 서비스는 여러 형식의 오디오를 제공할 수 있지만, 그중 어떤 것도 이 샘플 속도를 사용하지 않습니다. 8KHz, 16KHz, 24KHz, 48KHz만 제공합니다. 따라서 오디오를 44.1KHz로 다시 샘플링해야 하는데, 특히 메모리 측면에서 Wio Terminal이 가진 것보다 더 많은 리소스가 필요합니다.

이처럼 데이터를 조작해야 할 때는 서버리스 코드를 사용하는 것이 더 나은 경우가 많습니다. 특히 데이터가 웹 호출을 통해 제공되는 경우에는 더욱 그렇습니다. Wio Terminal은 변환할 텍스트를 전달하여 서버리스 함수를 호출할 수 있으며, 서버리스 함수는 음성 서비스를 호출해 텍스트를 음성으로 변환하고 오디오를 필요한 샘플 속도로 다시 샘플링할 수도 있습니다. 그런 다음 Wio Terminal이 SD 카드에 저장하고 ReSpeaker로 재생하는 데 필요한 형식으로 오디오를 반환할 수 있습니다.

### 작업 - 텍스트를 음성으로 변환하는 서버리스 함수 만들기

1. 다음을 엽니다 `smart-timer-trigger` VS Code에서 프로젝트를 열고, 가상 환경이 활성화되어 있는지 확인하면서 터미널을 엽니다. 활성화되어 있지 않다면 터미널을 종료한 다음 다시 만드세요.

1. 이 앱에 다음 이름의 새 HTTP 트리거를 추가합니다 `text-to-speech` 함수 앱 프로젝트의 루트 폴더에서 VS Code 터미널을 열고 다음 명령을 실행합니다:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    이렇게 하면 다음 이름의 HTTP 트리거가 만들어집니다 `text-to-speech`.

1. 다음 [librosa](https://librosa.org) Pip 패키지에는 오디오를 다시 샘플링하는 함수가 있으므로 다음을 `requirements.txt` 파일에 추가합니다:

    ```sh
    librosa
    ```

    이 내용을 추가한 다음 VS Code 터미널에서 다음 명령을 실행하여 Pip 패키지를 설치합니다:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS를 포함한 Linux를 사용하는 경우 다음을 설치해야 할 수 있습니다 `libsndfile` 다음 명령을 사용합니다:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. 텍스트를 음성으로 변환할 때는 음성 API 키를 직접 사용할 수 없습니다. 대신 API 키를 사용해 액세스 토큰 요청을 인증하고 액세스 토큰을 요청해야 합니다. 다음 파일을 엽니다 `__init__.py` 폴더의 `text-to-speech` 파일에서 코드를 모두 바꾸고 다음 내용을 넣습니다:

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

    이 코드는 설정에서 읽어 올 위치와 음성 키의 상수를 정의합니다. 그런 다음 음성 서비스의 액세스 토큰을 가져오는 `get_access_token` 함수를 정의합니다.

1. 이 코드 아래에 다음 내용을 추가합니다:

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

    이 코드는 텍스트를 음성으로 변환하는 HTTP 트리거를 정의합니다. 요청에 설정된 JSON 본문에서 변환할 텍스트, 언어, 음성을 추출하고, 음성을 요청할 SSML을 작성한 다음 액세스 토큰으로 인증하여 해당 REST API를 호출합니다. 이 REST API 호출은 값으로 지정된 16비트, 48KHz 모노 WAV 파일 형식으로 인코딩된 오디오를 반환합니다 `playback_format`. 이 값은 REST API 호출에 전송됩니다.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. 함수 앱을 로컬에서 실행하거나 클라우드에 배포합니다. 그런 다음 curl과 같은 도구를 사용하여 테스트할 수 있습니다. 테스트 방법은 `text-to-timer` HTTP 트리거와 같습니다. 언어, 음성, 텍스트를 JSON 본문으로 전달해야 합니다:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    다음을 바꿉니다 `<language>` 사용할 언어로 바꿉니다. 예를 들면 `en-GB`또는 `zh-CN`. 다음을 바꿉니다 `<voice>` 사용할 음성으로 바꿉니다. 다음을 바꿉니다 `<text>` 음성으로 변환할 텍스트로 바꿉니다. 출력을 파일에 저장하고 WAV 파일을 재생할 수 있는 오디오 플레이어로 재생할 수 있습니다.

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

    이렇게 하면 오디오가 다음 위치에 저장됩니다 `hello.wav` 현재 디렉터리에.

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 폴더.

### 작업 - Wio Terminal에서 음성 가져오기

1. 다음을 엽니다 `smart-timer` VS Code에서 아직 열려 있지 않다면 프로젝트를 엽니다.

1. 다음을 엽니다 `config.h` 헤더 파일에 함수 앱의 URL을 추가합니다:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    다음을 바꿉니다 `<URL>` 함수 앱의 `text-to-speech` HTTP 트리거 URL로 바꿉니다. 이 URL은 다음 값과 같지만 `TEXT_TO_TIMER_FUNCTION_URL`함수 이름이 다음으로 되어 있습니다 `text-to-speech` 대신 `text-to-timer`.

1. 다음을 엽니다 `text_to_speech.h` 헤더 파일에 다음 메서드를 추가합니다 `public` 다음의 섹션에 `TextToSpeech` 클래스:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. 다음의 `convertTextToSpeech` 메서드에 다음 코드를 추가하여 함수 앱에 보낼 JSON을 만듭니다:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    이 코드는 언어, 음성, 텍스트를 JSON 문서에 기록한 다음 문자열로 직렬화합니다.

1. 이 아래에 다음 코드를 추가하여 함수 앱을 호출합니다:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    이 코드는 HTTPClient를 만들고, JSON 문서를 사용해 텍스트 음성 변환 HTTP 트리거에 POST 요청을 보냅니다.

1. 호출이 성공하면 함수 앱 호출에서 반환된 원시 바이너리 데이터를 SD 카드의 파일로 스트리밍할 수 있습니다. 다음 코드를 추가하여 이를 수행합니다:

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

    이 코드는 응답을 확인하고, 응답이 200이면 (성공), 바이너리 데이터를 SD 카드 루트에 있는 다음 이름의 파일로 스트리밍합니다 `SPEECH.WAV`.

1. 이 메서드의 끝에서 HTTP 연결을 닫습니다:

    ```cpp
    httpClient.end();
    ```

1. 이제 말할 텍스트를 오디오로 변환할 수 있습니다. `main.cpp` 파일의 끝에 다음 줄을 추가하여 `say` 말할 텍스트를 오디오로 변환하는 함수를 작성합니다:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### 작업 - Wio Terminal에서 오디오 재생

**곧 제공 예정**

## 함수 앱을 클라우드에 배포하기

함수 앱을 로컬에서 실행하는 이유는 `librosa` Linux의 Pip 패키지가 기본적으로 설치되어 있지 않은 라이브러리에 종속되어 있어, 함수 앱을 실행하기 전에 해당 라이브러리를 설치해야 하기 때문입니다. 함수 앱은 서버리스이므로 직접 관리할 수 있는 서버가 없으며, 따라서 이 라이브러리를 미리 설치할 방법이 없습니다.

대신 Docker 컨테이너를 사용하여 함수 앱을 배포할 수 있습니다. 이 컨테이너는 함수 앱의 새 인스턴스를 시작해야 할 때마다 클라우드에서 배포됩니다 (예를 들어 요청량이 사용 가능한 리소스를 초과하거나, 함수 앱을 한동안 사용하지 않아 종료된 경우가 이에 해당합니다).

Docker를 통해 함수 앱을 설정하고 배포하는 방법은 [Microsoft Docs의 사용자 지정 컨테이너를 사용하여 Linux에서 함수 만들기 문서](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

배포가 완료되면 Wio Terminal 코드를 수정하여 이 함수에 액세스할 수 있습니다:

1. Azure Functions 인증서를 `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. 모든 `<WiFiClient.h>` 에서 로 변경합니다 `<WiFiClientSecure.h>`.

1. 모든 `WiFiClient` 필드를 로 변경합니다 `WiFiClientSecure`.

1. 모든 클래스에서 `WiFiClientSecure` 필드가 있는 경우, 생성자를 추가하고 해당 생성자에서 인증서를 설정합니다:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->