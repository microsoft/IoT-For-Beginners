# Text to speech - Wio Terminal

For this part of the lesson, you go convert text to speech to give spoken feedback.

## Text to speech

The speech services SDK wey you use for the last lesson to convert speech to text fit also convert text back to speech.

## Get list of voices

When you dey request speech, you need to provide the voice wey you wan use, because dem fit generate speech with plenty different voices. Each language get different voices, and you fit get the list of voices wey each language support from the speech services SDK. The limitations of microcontrollers show for here - the call to get the list of voices wey the text to speech services support na JSON document wey pass 77KB, e too big for Wio Terminal to process. As at the time wey dem write this, the full list get 215 voices, and dem define each one with JSON document like this:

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

This JSON na for the **Aria** voice, wey get plenty voice styles. The only thing wey you need when you dey convert text to speech na the shortname, `en-US-AriaNeural`.

Instead of downloading and decoding this whole list for your microcontroller, you go need write some more serverless code to collect the list of voices for the language wey you dey use, then call am from your Wio Terminal. Your code fit then choose correct voice from the list, like the first one wey e find.

### Task - create serverless function to get list of voices

1. Open your `smart-timer-trigger` project for VS Code, then open the terminal and make sure say the virtual environment don activate. If e never activate, close the terminal and create am again.

1. Open the `local.settings.json` file and add settings for the speech API key and location:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Replace `<key>` with the API key for your speech service resource. Replace `<location>` with the location wey you use when you create the speech service resource.

1. Add new HTTP trigger to this app wey dem call `get-voices` with this command from inside the VS Code terminal for the root folder of the functions app project:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    This one go create HTTP trigger wey dem call `get-voices`.

1. Replace the contents of the `__init__.py` file wey dey inside the `get-voices` folder with this:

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

    This code dey make HTTP request to the endpoint to get the voices. This voices list na big JSON block wey get voices for all languages, so e go filter out the voices for the language wey dem pass inside the request body, then extract the shortname and return am as JSON list. The shortname na the value wey you need to convert text to speech, so na only this value dem go return.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Run your function app for your computer. You fit then call am with tool like curl the same way wey you test your `text-to-timer` HTTP trigger. Make sure say you pass your language as JSON body:

    ```json
    {
        "language":"<language>"
    }
    ```

    Replace `<language>` with your language, like `en-GB`, or `zh-CN`.

> 💁 You fit find this code for the [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder.

### Task - collect the voice from your Wio Terminal

1. Open the `smart-timer` project for VS Code if e never open already.

1. Open the `config.h` header file and add the URL for your function app:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Replace `<URL>` with the URL for the `get-voices` HTTP trigger for your function app. E go be the same as the value for `TEXT_TO_TIMER_FUNCTION_URL`, but the function name go be `get-voices` instead of `text-to-timer`.

1. Create new file inside the `src` folder and call am `text_to_speech.h`. You go use am to define class wey go convert text to speech.

1. Add these include directives for the top of the new `text_to_speech.h` file:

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

1. Add this code underneath to declare the `TextToSpeech` class, together with one instance wey the rest of the application fit use:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. To call your functions app, you need to declare WiFi client. Add this to the `private` section of the class:

    ```cpp
    WiFiClient _client;
    ```

1. For the `private` section, add field for the voice wey dem select:

    ```cpp
    String _voice;
    ```

1. For the `public` section, add one `init` function wey go get the first voice:

    ```cpp
    void init()
    {
    }
    ```

1. To get the voices, you need to send JSON document wey get the language to the function app. Add this code to the `init` function to create this JSON document:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Next, create an `HTTPClient`, then use am to call the functions app to get the voices by posting the JSON document:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Under this, add code to check the response code, and if e na 200 (success), then extract the list of voices and get the first one from the list:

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

1. After this, end the HTTP client connection:

    ```cpp
    httpClient.end();
    ```

1. Open the `main.cpp` file, then add this include directive for the top to include this new header file:

    ```cpp
    #include "text_to_speech.h"
    ```

1. For the `setup` function, underneath the call to `speechToText.init();`, add this to initialize the `TextToSpeech` class:

    ```cpp
    textToSpeech.init();
    ```

1. Build this code, upload am to your Wio Terminal, then test am through the serial monitor. Make sure say your function app dey run.

    You go see the list of voices wey dey available come back from the function app, together with the voice wey dem select.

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

## Convert text to speech

Once you get voice wey you wan use, you fit use am to convert text to speech. The same memory limitations wey affect voices still apply when you dey convert speech to text, so you go need write the speech to SD card, ready to play am through the ReSpeaker.

> 💁 For earlier lessons for this project, you use flash memory to store speech wey microphone capture. This lesson dey use SD card because e dey easier to play audio from am with the Seeed audio libraries.

Another limitation wey you need consider na the audio data wey the speech service get available, and the formats wey Wio Terminal support. Unlike full computers, audio libraries for microcontrollers fit support only few audio formats. For example, the Seeed Arduino Audio library wey fit play sound through the ReSpeaker only support audio with 44.1KHz sample rate. Azure speech services fit provide audio for different formats, but none of dem use this sample rate; na only 8KHz, 16KHz, 24KHz and 48KHz dem provide. This mean say dem need re-sample the audio to 44.1KHz, but Wio Terminal no get enough resources for that, especially memory.

When you need to change data like this, e dey better to use serverless code, especially if the data come through web call. Wio Terminal fit call serverless function and pass the text wey e need convert. The serverless function fit call the speech service to convert text to speech, and also re-sample the audio to the sample rate wey dem need. E fit then return the audio for the format wey Wio Terminal need, so e fit store am for SD card and play am through the ReSpeaker.

### Task - create serverless function to convert text to speech

1. Open your `smart-timer-trigger` project for VS Code, then open the terminal and make sure say the virtual environment don activate. If e never activate, close the terminal and create am again.

1. Add new HTTP trigger to this app wey dem call `text-to-speech` with this command from inside the VS Code terminal for the root folder of the functions app project:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    This one go create HTTP trigger wey dem call `text-to-speech`.

1. The [librosa](https://librosa.org) Pip package get functions to re-sample audio, so add am to the `requirements.txt` file:

    ```sh
    librosa
    ```

    After you add am, install the Pip packages with this command from the VS Code terminal:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ If you dey use Linux, including Raspberry Pi OS, you fit need install `libsndfile` with this command:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. To convert text to speech, you no fit use the speech API key directly. Instead, you need request access token, and use the API key to authenticate the access token request. Open the `__init__.py` file from the `text-to-speech` folder and replace all the code inside with this:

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

    This one dey define constants for the location and speech key wey e go read from the settings. E then dey define the `get_access_token` function wey go collect access token for the speech service.

1. Add this underneath this code:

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

    This one dey define the HTTP trigger wey dey convert text to speech. E dey get the text wey dem need convert, the language and the voice from the JSON body wey dem set for the request, build some SSML to request the speech, then call the correct REST API and authenticate with the access token. This REST API call dey return the audio encoded as 16-bit, 48KHz mono WAV file, wey the value of `playback_format`dey define, and dem send am to the REST API call.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Run your function app for your computer, or deploy am to cloud. You fit then call am with tool like curl the same way wey you test your `text-to-timer` HTTP trigger. Make sure say you pass the language, voice and text as the JSON body:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Replace `<language>` with your language, like `en-GB`, or `zh-CN`. Replace `<voice>` with the voice wey you wan use. Replace `<text>` with the text wey you wan convert to speech. You fit save the output to file and play am with any audio player wey fit play WAV files.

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

    This one go save the audio to `hello.wav` for the current directory.

> 💁 You fit find this code for the [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) folder.

### Task - collect the speech from your Wio Terminal

1. Open the `smart-timer` project for VS Code if e never open already.

1. Open the `config.h` header file and add the URL for your function app:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Replace `<URL>` with the URL for the `text-to-speech` HTTP trigger for your function app. E go be the same as the value for `TEXT_TO_TIMER_FUNCTION_URL`, but the function name go be `text-to-speech` instead of `text-to-timer`.

1. Open the `text_to_speech.h` header file, then add this method to the `public` section of the `TextToSpeech` class:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. For the `convertTextToSpeech` method, add this code to create the JSON wey you go send to the function app:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    This one dey write the language, voice and text to the JSON document, then serialize am to string.

1. Under this, add this code to call the function app:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    This one dey create HTTPClient, then make POST request with the JSON document to the text to speech HTTP trigger.

1. If the call work, you fit stream the raw binary data wey the function app call return to file for the SD card. Add this code to do am:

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

    This code dey check the response, and if e na 200 (success), e go stream the binary data to file for the root of the SD Card wey dem call `SPEECH.WAV`.

1. For the end of this method, close the HTTP connection:

    ```cpp
    httpClient.end();
    ```

1. Di text wey dem go talk fit now turn to audio. Inside di `main.cpp` file, add dis line for di end of di `say` function wey go convert di text wey dem wan talk to audio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Task - make Wio Terminal play audio

**E dey come soon**

## Deploy your functions app to cloud

Di reason why dem dey run di functions app for local na bikos di `librosa` Pip package for Linux depend on one library wey no dey installed by default, and dem need install am before di function app fit run. Function apps dey serverless - no servers dey wey you fit manage by yourself, so you no fit install dis library ahead of time.

Instead, you fit do dis by deploying your functions app with Docker container. Di cloud dey deploy dis container anytime e need to start new instance of your function app (like when demand pass di resources wey dey available, or if dem never use di function app for some time and e don shut down).

You fit find di instructions to set up function app and deploy am through Docker for di [documentation about how to create function on Linux with custom container for Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Once dem don deploy am, you fit change your Wio Terminal code make e access dis function:

1. Add di Azure Functions certificate to `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Change all includes of `<WiFiClient.h>` to `<WiFiClientSecure.h>`.

1. Change all `WiFiClient` fields to `WiFiClientSecure`.

1. For every class wey get one `WiFiClientSecure` field, add constructor and set di certificate inside dat constructor:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->