# Pagsasalita tungo sa teksto - Virtual IoT device

Sa bahaging ito ng aralin, magsusulat ka ng code para i-convert sa teksto ang pagsasalitang nakukuha ng mikropono mo gamit ang speech service.

## I-convert ang pagsasalita sa teksto

Sa Windows, Linux, at macOS, maaaring gamitin ang Speech Services Python SDK para makinig sa mikropono mo at i-convert sa teksto ang anumang pagsasalitang matukoy nito. Patuloy itong makikinig, tutukuyin ang mga antas ng audio at ipapadala ang pagsasalita para i-convert sa teksto kapag bumaba ang antas ng audio, gaya ng sa dulo ng isang bahagi ng pagsasalita.

### Gawain - i-convert ang pagsasalita sa teksto

1. Gumawa ng bagong Python app sa computer mo sa isang folder na tinatawag na `smart-timer` na may iisang file na tinatawag na `app.py` at isang Python virtual environment.

1. I-install ang Pip package para sa Speech Services. Tiyaking ini-install mo ito mula sa terminal na aktibo ang virtual environment.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Kung makuha mo ang sumusunod na error:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Kakailanganin mong i-update ang Pip. Gawin ito gamit ang sumusunod na command, saka subukang i-install muli ang package
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Idagdag ang mga sumusunod na import sa `app.py` file:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Nag-i-import ito ng ilang class na ginagamit para makilala ang pagsasalita.

1. Idagdag ang sumusunod na code para magdeklara ng ilang configuration:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Palitan ang `<key>` ng API key para sa speech service mo. Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang resource ng speech service.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Idagdag ang sumusunod na code para gumawa ng speech recognizer:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Tumatakbo sa background thread ang speech recognizer, nakikinig sa audio at kino-convert sa teksto ang anumang pagsasalitang naroon. Makukuha mo ang teksto gamit ang callback function—isang function na ikaw ang magde-define at ipapasa sa recognizer. Sa tuwing may matutukoy na pagsasalita, tatawagin ang callback. Idagdag ang sumusunod na code para magdeklara ng callback at ipasa ito sa recognizer, pati na rin magdeklara ng function para iproseso ang teksto at isulat ito sa console:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Magsisimula lang makinig ang recognizer kapag tahasan mo itong sinimulan. Idagdag ang sumusunod na code para simulan ang pagkilala. Tumatakbo ito sa background, kaya kakailanganin din ng application mo ng walang-hanggang loop na natutulog para patuloy na tumakbo ang application.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Patakbuhin ang app na ito. Magsalita sa mikropono mo at ilalabas sa console ang audio na na-convert sa teksto.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Subukan ang iba't ibang uri ng pangungusap, pati na ang mga pangungusap na may mga salitang magkapareho ang tunog pero magkaiba ang kahulugan. Halimbawa, kung nagsasalita ka sa Ingles, sabihin ang 'I want to buy two bananas and an apple too', at pansinin kung paano nito pinipili ang wastong to, two at too batay sa konteksto ng salita, hindi lang sa tunog nito.

> 💁 Makikita mo ang code na ito sa [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) na folder.

😀 Matagumpay ang programa mo para sa speech to text!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->