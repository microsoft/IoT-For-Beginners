# Speech-to-text - Raspberry Pi

Sa bahaging ito ng aralin, magsusulat ka ng code para gawing text ang pagsasalita sa nakuhang audio gamit ang speech service.

## Ipadala ang audio sa speech service

Maaaring ipadala ang audio sa speech service gamit ang REST API. Para magamit ang speech service, kailangan mo munang humiling ng access token, at pagkatapos ay gamitin ang token na iyon para ma-access ang REST API. Mag-e-expire ang mga access token na ito pagkalipas ng 10 minuto, kaya dapat regular na humiling ng mga token ang code mo para matiyak na palaging napapanahon ang mga ito.

### Gawain - kumuha ng access token

1. Buksan ang `smart-timer` proyekto sa Pi mo.

1. Alisin ang `play_audio` function. Hindi na ito kailangan dahil ayaw mong ulit-ulitin sa iyo ng smart timer ang sinabi mo.

1. Idagdag ang sumusunod na import sa itaas ng `app.py` file:

    ```python
    import requests
    ```

1. Idagdag ang sumusunod na code sa itaas ng `while True` loop para magtakda ng ilang setting para sa speech service:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Palitan ang `<key>` ng API key para sa resource ng speech service mo. Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang resource ng speech service.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Sa ibaba nito, idagdag ang sumusunod na function para kumuha ng access token:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Tumatawag ito sa isang endpoint na nagbibigay ng token at ipinapasa rito ang API key bilang header. Nagbabalik ang tawag na ito ng access token na magagamit para tumawag sa mga speech service.

1. Sa ibaba nito, magdeklara ng function para gawing text ang pagsasalita sa nakuhang audio gamit ang REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Sa loob ng function na ito, i-set up ang URL at mga header ng REST API:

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

    Bumubuo ito ng URL gamit ang lokasyon ng resource ng speech service. Pagkatapos, inilalagay nito sa mga header ang access token mula sa `get_access_token` function, pati na rin ang sample rate na ginamit sa pagkuha ng audio. Panghuli, nagtatakda ito ng ilang parameter na ipapasa kasama ng URL at naglalaman ng wikang ginamit sa audio.

1. Sa ibaba nito, idagdag ang sumusunod na code para tumawag sa REST API at kunin ang ibinalik na text:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Tinatawag nito ang URL at dine-decode ang JSON value na kasama sa tugon. Ipinapahiwatig ng `RecognitionStatus` value sa tugon kung matagumpay na nakuha ng tawag ang pagsasalita at ginawa itong text; kung `Success` ito, ibinabalik ang text mula sa function, kung hindi naman ay ibinabalik ang isang walang-lamang string.

1. Sa itaas ng `while True:` loop, magtakda ng function para iproseso ang text na ibinalik ng speech-to-text service. Sa ngayon, ipi-print lang ng function na ito ang text sa console.

    ```python
    def process_text(text):
        print(text)
    ```

1. Panghuli, palitan ang tawag sa `play_audio` sa `while True` loop ng tawag sa `convert_speech_to_text` function, at ipasa ang text sa `process_text` function:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Patakbuhin ang code. Pindutin ang button at magsalita sa mikropono. Bitawan ang button kapag tapos ka na; gagawing text ang audio at ipi-print ito sa console.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Subukan ang iba't ibang uri ng mga pangungusap, pati na ang mga pangungusap na may mga salitang magkapareho ang tunog ngunit magkaiba ang kahulugan. Halimbawa, kung Ingles ang sinasalita mo, sabihin ang 'I want to buy two bananas and an apple too', at pansinin kung paano nito pinipili ang wastong to, two, at too batay sa konteksto ng salita, hindi lang sa tunog nito.

> 💁 Makikita mo ang code na ito sa [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) na folder.

😀 Matagumpay ang speech-to-text program mo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->