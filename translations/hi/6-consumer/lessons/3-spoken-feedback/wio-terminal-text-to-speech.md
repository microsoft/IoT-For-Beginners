# टेक्स्ट से स्पीच - Wio Terminal

इस पाठ के इस भाग में, आप बोलकर प्रतिक्रिया देने के लिए टेक्स्ट को स्पीच में बदलेंगे।

## टेक्स्ट से स्पीच

पिछले पाठ में आपने स्पीच को टेक्स्ट में बदलने के लिए जिस स्पीच सर्विसेज़ SDK का उपयोग किया था, उसका उपयोग टेक्स्ट को वापस स्पीच में बदलने के लिए भी किया जा सकता है।

## वॉइस की सूची प्राप्त करें

स्पीच का अनुरोध करते समय, आपको उपयोग की जाने वाली वॉइस देनी होती है, क्योंकि स्पीच कई अलग-अलग वॉइस का उपयोग करके बनाई जा सकती है। हर भाषा कई तरह की वॉइस को सपोर्ट करती है, और आप स्पीच सर्विसेज़ SDK से हर भाषा के लिए समर्थित वॉइस की सूची प्राप्त कर सकते हैं। यहाँ माइक्रोकंट्रोलर की सीमाएँ सामने आती हैं—टेक्स्ट से स्पीच सेवाओं द्वारा समर्थित वॉइस की सूची प्राप्त करने के लिए किया गया अनुरोध 77KB से बड़ा JSON दस्तावेज़ लौटाता है, जो Wio Terminal द्वारा प्रोसेस करने के लिए बहुत बड़ा है। यह लिखे जाने के समय, पूरी सूची में 215 वॉइस हैं, जिनमें से हर एक को नीचे दिए गए JSON दस्तावेज़ जैसा परिभाषित किया गया है:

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

यह JSON **Aria** वॉइस के लिए है, जिसमें कई वॉइस शैलियाँ हैं। टेक्स्ट को स्पीच में बदलते समय केवल शॉर्टनेम की ज़रूरत होती है, `en-US-AriaNeural`.

इस पूरी सूची को अपने माइक्रोकंट्रोलर पर डाउनलोड और डिकोड करने के बजाय, आपको जिस भाषा का उपयोग करना है उसके लिए वॉइस की सूची प्राप्त करने हेतु कुछ और सर्वरलेस कोड लिखना होगा और इसे अपने Wio Terminal से कॉल करना होगा। फिर आपका कोड सूची से उपयुक्त वॉइस चुन सकता है, जैसे कि सूची में उसे मिलने वाली पहली वॉइस।

### कार्य - वॉइस की सूची प्राप्त करने के लिए सर्वरलेस फ़ंक्शन बनाएँ

1. अपना `smart-timer-trigger` प्रोजेक्ट VS Code में खोलें, और टर्मिनल खोलते समय सुनिश्चित करें कि वर्चुअल एनवायरनमेंट सक्रिय है। यदि ऐसा नहीं है, तो टर्मिनल बंद करके नया बनाएँ।

1. खोलें `local.settings.json` फ़ाइल और स्पीच API कुंजी तथा स्थान के लिए सेटिंग जोड़ें:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    बदलें `<key>` को अपनी स्पीच सर्विस रिसोर्स की API कुंजी से बदलें। बदलें `<location>` उस स्थान से जिसका उपयोग आपने स्पीच सर्विस रिसोर्स बनाते समय किया था।

1. इस ऐप में नाम का एक नया HTTP ट्रिगर जोड़ें `get-voices` इसके लिए, फ़ंक्शंस ऐप प्रोजेक्ट के रूट फ़ोल्डर में VS Code टर्मिनल से यह कमांड चलाएँ:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    इससे नाम का HTTP ट्रिगर बनेगा `get-voices`.

1. की सामग्री बदलें `__init__.py` फ़ाइल को `get-voices` फ़ोल्डर में नीचे दी गई सामग्री से बदलें:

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

    यह कोड वॉइस प्राप्त करने के लिए एंडपॉइंट को HTTP अनुरोध भेजता है। वॉइस की इस सूची में सभी भाषाओं की वॉइस वाला JSON का एक बड़ा ब्लॉक है, इसलिए अनुरोध के मुख्य भाग में दी गई भाषा की वॉइस को छाँटकर शॉर्टनेम निकाला जाता है और JSON सूची के रूप में लौटाया जाता है। टेक्स्ट को स्पीच में बदलने के लिए शॉर्टनेम की ही ज़रूरत होती है, इसलिए केवल यही मान लौटाया जाता है।

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. अपना फ़ंक्शन ऐप स्थानीय रूप से चलाएँ। इसके बाद, उसी तरह curl जैसे टूल का उपयोग करके इसे कॉल कर सकते हैं, जैसे आपने अपने `text-to-timer` HTTP ट्रिगर का परीक्षण किया था। JSON बॉडी में अपनी भाषा देना सुनिश्चित करें:

    ```json
    {
        "language":"<language>"
    }
    ```

    बदलें `<language>` अपनी भाषा से, जैसे `en-GB`, या `zh-CN`.

> 💁 आप यह कोड [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) फ़ोल्डर में पा सकते हैं।

### कार्य - अपने Wio Terminal से वॉइस प्राप्त करें

1. खोलें `smart-timer` प्रोजेक्ट को VS Code में, अगर वह पहले से खुला न हो।

1. खोलें `config.h` हेडर फ़ाइल और अपने फ़ंक्शन ऐप का URL जोड़ें:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    बदलें `<URL>` को इसके URL से `get-voices` अपने फ़ंक्शन ऐप पर HTTP ट्रिगर। यह वही होगा जो मान `TEXT_TO_TIMER_FUNCTION_URL`के लिए है, बस फ़ंक्शन का नाम `get-voices` की जगह `text-to-timer`.

1. में एक नई फ़ाइल बनाएँ `src` फ़ोल्डर, जिसका नाम रखें `text_to_speech.h`। इसका उपयोग टेक्स्ट को स्पीच में बदलने वाली क्लास परिभाषित करने के लिए किया जाएगा।

1. नई फ़ाइल के शीर्ष पर निम्नलिखित include निर्देश जोड़ें `text_to_speech.h` फ़ाइल:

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

1. इसके नीचे निम्नलिखित कोड जोड़कर यह घोषित करें `TextToSpeech` क्लास के साथ-साथ उसका एक इंस्टेंस, जिसका उपयोग बाकी एप्लिकेशन में किया जा सकता है:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. अपने फ़ंक्शंस ऐप को कॉल करने के लिए, आपको WiFi क्लाइंट घोषित करना होगा। निम्नलिखित को इसमें जोड़ें `private` क्लास का सेक्शन:

    ```cpp
    WiFiClient _client;
    ```

1. में `private` सेक्शन में, चुनी गई वॉइस के लिए एक फ़ील्ड जोड़ें:

    ```cpp
    String _voice;
    ```

1. में `public` सेक्शन में, एक `init` फ़ंक्शन जोड़ें, जो पहली वॉइस प्राप्त करेगा:

    ```cpp
    void init()
    {
    }
    ```

1. वॉइस प्राप्त करने के लिए, भाषा वाला JSON दस्तावेज़ फ़ंक्शन ऐप को भेजना होगा। यह JSON दस्तावेज़ बनाने के लिए निम्नलिखित कोड इसमें जोड़ें `init` फ़ंक्शन:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. इसके बाद एक बनाएँ `HTTPClient`, फिर इसका उपयोग JSON दस्तावेज़ पोस्ट करके वॉइस प्राप्त करने के लिए फ़ंक्शंस ऐप को कॉल करने में करें:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. इसके नीचे, प्रतिक्रिया कोड जाँचने का कोड जोड़ें; और अगर यह 200 है (सफलता), तो वॉइस की सूची निकालें और उसमें से पहली वॉइस प्राप्त करें:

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

1. इसके बाद, HTTP क्लाइंट कनेक्शन बंद करें:

    ```cpp
    httpClient.end();
    ```

1. खोलें `main.cpp` फ़ाइल और इस नई हेडर फ़ाइल को शामिल करने के लिए सबसे ऊपर निम्नलिखित include निर्देश जोड़ें:

    ```cpp
    #include "text_to_speech.h"
    ```

1. में `setup` फ़ंक्शन, कॉल के नीचे `speechToText.init();`, निम्नलिखित को जोड़कर इसे आरंभ करें `TextToSpeech` क्लास:

    ```cpp
    textToSpeech.init();
    ```

1. इस कोड को बिल्ड करें, इसे अपने Wio Terminal पर अपलोड करें और सीरियल मॉनिटर के माध्यम से इसका परीक्षण करें। सुनिश्चित करें कि आपका फ़ंक्शन ऐप चल रहा हो।

    आपको फ़ंक्शन ऐप से उपलब्ध वॉइस की सूची और चुनी गई वॉइस दिखाई देगी।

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

## टेक्स्ट को स्पीच में बदलें

उपयोग करने के लिए वॉइस मिल जाने पर, उसका उपयोग टेक्स्ट को स्पीच में बदलने के लिए किया जा सकता है। स्पीच को टेक्स्ट में बदलते समय भी वॉइस जैसी ही मेमोरी सीमाएँ लागू होती हैं, इसलिए स्पीच को SD कार्ड पर लिखना होगा, ताकि उसे बाद में ReSpeaker के ज़रिए चलाया जा सके।

> 💁 इस प्रोजेक्ट के पिछले पाठों में आपने माइक्रोफ़ोन से रिकॉर्ड की गई स्पीच को स्टोर करने के लिए फ़्लैश मेमोरी का उपयोग किया था। इस पाठ में SD कार्ड का उपयोग किया जाता है, क्योंकि Seeed ऑडियो लाइब्रेरी का उपयोग करके इससे ऑडियो चलाना आसान है।

एक और सीमा पर भी विचार करना होगा: स्पीच सर्विस से मिलने वाला ऑडियो डेटा और Wio Terminal द्वारा समर्थित फ़ॉर्मैट। सामान्य कंप्यूटरों के विपरीत, माइक्रोकंट्रोलर के लिए ऑडियो लाइब्रेरी में समर्थित ऑडियो फ़ॉर्मैट बहुत सीमित हो सकते हैं। उदाहरण के लिए, ReSpeaker पर ध्वनि चलाने वाली Seeed Arduino Audio लाइब्रेरी केवल 44.1KHz सैंपल रेट वाले ऑडियो को सपोर्ट करती है। Azure स्पीच सर्विसेज़ कई फ़ॉर्मैट में ऑडियो दे सकती हैं, लेकिन उनमें से कोई भी इस सैंपल रेट का उपयोग नहीं करता; वे केवल 8KHz, 16KHz, 24KHz और 48KHz देती हैं। इसका मतलब है कि ऑडियो को 44.1KHz पर फिर से सैंपल करना होगा, जिसके लिए Wio Terminal के पास उपलब्ध संसाधनों से ज़्यादा संसाधन चाहिए होंगे, खासकर मेमोरी।

इस तरह के डेटा में बदलाव करने की ज़रूरत हो, तो अक्सर सर्वरलेस कोड का उपयोग करना बेहतर होता है, खासकर तब जब डेटा वेब कॉल के ज़रिए मिला हो। Wio Terminal सर्वरलेस फ़ंक्शन को कॉल करके बदलने के लिए टेक्स्ट भेज सकता है, और सर्वरलेस फ़ंक्शन टेक्स्ट को स्पीच में बदलने के लिए स्पीच सर्विस को कॉल करने के साथ-साथ ऑडियो को आवश्यक सैंपल रेट पर फिर से सैंपल भी कर सकता है। इसके बाद यह ऑडियो को उस रूप में लौटा सकता है, जिसमें Wio Terminal उसे SD कार्ड पर स्टोर करके ReSpeaker के ज़रिए चला सके।

### कार्य - टेक्स्ट को स्पीच में बदलने के लिए सर्वरलेस फ़ंक्शन बनाएँ

1. अपना `smart-timer-trigger` प्रोजेक्ट VS Code में खोलें, और टर्मिनल खोलते समय सुनिश्चित करें कि वर्चुअल एनवायरनमेंट सक्रिय है। यदि ऐसा नहीं है, तो टर्मिनल बंद करके नया बनाएँ।

1. इस ऐप में नाम का एक नया HTTP ट्रिगर जोड़ें `text-to-speech` इसके लिए, फ़ंक्शंस ऐप प्रोजेक्ट के रूट फ़ोल्डर में VS Code टर्मिनल से यह कमांड चलाएँ:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    इससे नाम का HTTP ट्रिगर बनेगा `text-to-speech`.

1. पैकेज [librosa](https://librosa.org) में ऑडियो को फिर से सैंपल करने के फ़ंक्शन हैं, इसलिए इसे इसमें जोड़ें `requirements.txt` फ़ाइल:

    ```sh
    librosa
    ```

    इसे जोड़ने के बाद, VS Code टर्मिनल से निम्नलिखित कमांड चलाकर Pip पैकेज इंस्टॉल करें:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ यदि आप Raspberry Pi OS सहित Linux का उपयोग कर रहे हैं, तो आपको इसे इंस्टॉल करना पड़ सकता है `libsndfile` इस कमांड से:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. टेक्स्ट को स्पीच में बदलने के लिए, आप सीधे स्पीच API कुंजी का उपयोग नहीं कर सकते; इसके बजाय, आपको एक्सेस टोकन का अनुरोध करना होगा। इस अनुरोध को प्रमाणित करने के लिए API कुंजी का उपयोग करें। खोलें `__init__.py` से फ़ाइल `text-to-speech` फ़ोल्डर और उसमें मौजूद पूरा कोड नीचे दिए गए कोड से बदलें:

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

    यह स्थान और स्पीच कुंजी के लिए कॉन्स्टेंट परिभाषित करता है, जिन्हें सेटिंग से पढ़ा जाएगा। इसके बाद यह परिभाषित करता है `get_access_token` फ़ंक्शन, जो स्पीच सर्विस के लिए एक्सेस टोकन प्राप्त करेगा।

1. इस कोड के नीचे, निम्नलिखित जोड़ें:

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

    यह HTTP ट्रिगर परिभाषित करता है, जो टेक्स्ट को स्पीच में बदलता है। यह अनुरोध में सेट की गई JSON बॉडी से बदलने के लिए टेक्स्ट, भाषा और वॉइस निकालता है, स्पीच का अनुरोध करने के लिए SSML बनाता है, फिर एक्सेस टोकन का उपयोग करके प्रमाणित करते हुए संबंधित REST API को कॉल करता है। यह REST API कॉल ऑडियो को 16-बिट, 48KHz मोनो WAV फ़ाइल के रूप में एन्कोड करके लौटाता है, जिसे मान द्वारा परिभाषित किया गया है `playback_format`, और जिसे REST API कॉल को भेजा जाता है।

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. अपना फ़ंक्शन ऐप स्थानीय रूप से चलाएँ या उसे क्लाउड पर डिप्लॉय करें। इसके बाद, उसी तरह curl जैसे टूल का उपयोग करके इसे कॉल कर सकते हैं, जैसे आपने अपने `text-to-timer` HTTP ट्रिगर का परीक्षण किया था। JSON बॉडी में भाषा, वॉइस और टेक्स्ट देना सुनिश्चित करें:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    बदलें `<language>` अपनी भाषा से, जैसे `en-GB`, या `zh-CN`। बदलें `<voice>` उस वॉइस से जिसका आप उपयोग करना चाहते हैं। बदलें `<text>` उस टेक्स्ट से जिसे आप स्पीच में बदलना चाहते हैं। आप आउटपुट को किसी फ़ाइल में सेव कर सकते हैं और उसे WAV फ़ाइलें चलाने वाले किसी भी ऑडियो प्लेयर में चला सकते हैं।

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

    इससे ऑडियो यहाँ सेव होगा `hello.wav` वर्तमान डायरेक्टरी में।

> 💁 आप यह कोड [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) फ़ोल्डर में पा सकते हैं।

### कार्य - अपने Wio Terminal से स्पीच प्राप्त करें

1. खोलें `smart-timer` प्रोजेक्ट को VS Code में, अगर वह पहले से खुला न हो।

1. खोलें `config.h` हेडर फ़ाइल और अपने फ़ंक्शन ऐप का URL जोड़ें:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    बदलें `<URL>` को इसके URL से `text-to-speech` अपने फ़ंक्शन ऐप पर HTTP ट्रिगर। यह वही होगा जो मान `TEXT_TO_TIMER_FUNCTION_URL`के लिए है, बस फ़ंक्शन का नाम `text-to-speech` की जगह `text-to-timer`.

1. खोलें `text_to_speech.h` हेडर फ़ाइल और निम्नलिखित मेथड को इसमें जोड़ें `public` के सेक्शन में `TextToSpeech` क्लास:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. में `convertTextToSpeech` मेथड, फ़ंक्शन ऐप को भेजने के लिए JSON बनाने वाला निम्नलिखित कोड जोड़ें:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    यह भाषा, वॉइस और टेक्स्ट को JSON दस्तावेज़ में लिखता है, फिर उसे सीरियलाइज़ करके स्ट्रिंग में बदलता है।

1. इसके नीचे, फ़ंक्शन ऐप को कॉल करने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    यह एक HTTPClient बनाता है, फिर JSON दस्तावेज़ का उपयोग करके टेक्स्ट से स्पीच वाले HTTP ट्रिगर पर POST अनुरोध भेजता है।

1. यदि कॉल सफल होती है, तो फ़ंक्शन ऐप कॉल से लौटाए गए रॉ बाइनरी डेटा को SD कार्ड की फ़ाइल में स्ट्रीम किया जा सकता है। ऐसा करने के लिए निम्नलिखित कोड जोड़ें:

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

    यह कोड प्रतिक्रिया जाँचता है, और अगर यह 200 है (सफलता), तो बाइनरी डेटा SD कार्ड के रूट में नाम की फ़ाइल में स्ट्रीम किया जाता है `SPEECH.WAV`.

1. इस मेथड के अंत में, HTTP कनेक्शन बंद करें:

    ```cpp
    httpClient.end();
    ```

1. जिस पाठ को बोलकर सुनाया जाना है, उसे अब ऑडियो में बदला जा सकता है। इस `main.cpp` फ़ाइल में, निम्न पंक्ति को `say` फ़ंक्शन के अंत में जोड़ें, जो बोले जाने वाले पाठ को ऑडियो में बदलता है:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### कार्य - अपने Wio Terminal से ऑडियो चलाएँ

**जल्द आ रहा है**

## अपने फ़ंक्शन्स ऐप को क्लाउड पर तैनात करना

फ़ंक्शन्स ऐप को स्थानीय रूप से चलाने का कारण यह है कि `librosa` लिनक्स पर Pip पैकेज एक ऐसी लाइब्रेरी पर निर्भर करता है जो डिफ़ॉल्ट रूप से इंस्टॉल नहीं होती, और फ़ंक्शन ऐप चलने से पहले इसे इंस्टॉल करना आवश्यक है। फ़ंक्शन ऐप सर्वरलेस होते हैं—ऐसे कोई सर्वर नहीं होते जिन्हें आप स्वयं प्रबंधित कर सकें, इसलिए इस लाइब्रेरी को पहले से इंस्टॉल करने का कोई तरीका नहीं है।

इसके बजाय, अपने फ़ंक्शन्स ऐप को Docker कंटेनर का उपयोग करके तैनात करें। जब भी आपके फ़ंक्शन ऐप का नया इंस्टेंस शुरू करना आवश्यक होता है, तो क्लाउड इस कंटेनर को तैनात करता है (उदाहरण के लिए, जब मांग उपलब्ध संसाधनों से अधिक हो जाती है, या जब फ़ंक्शन ऐप का कुछ समय तक उपयोग नहीं किया गया हो और उसे बंद कर दिया जाता है).

फ़ंक्शन्स ऐप सेट अप करने और Docker के ज़रिए उसे तैनात करने के निर्देश आपको यहाँ मिलेंगे: [Microsoft Docs पर Linux में कस्टम कंटेनर का उपयोग करके फ़ंक्शन बनाने का दस्तावेज़](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

इसे तैनात करने के बाद, इस फ़ंक्शन तक पहुँचने के लिए आप अपने Wio Terminal के कोड में बदलाव कर सकते हैं:

1. Azure Functions प्रमाणपत्र को इसमें जोड़ें `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. इसके सभी include कथनों को बदलकर `<WiFiClient.h>` करें `<WiFiClientSecure.h>`.

1. सभी `WiFiClient` फ़ील्ड को बदलकर `WiFiClientSecure`.

1. हर उस क्लास में जिसमें एक `WiFiClientSecure` फ़ील्ड हो, एक कंस्ट्रक्टर जोड़ें और उस कंस्ट्रक्टर में प्रमाणपत्र सेट करें:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->