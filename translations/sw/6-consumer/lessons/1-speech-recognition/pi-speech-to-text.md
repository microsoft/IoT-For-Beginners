# Hotuba kuwa maandishi - Raspberry Pi

Katika sehemu hii ya somo, utaandika msimbo wa kubadilisha hotuba katika sauti iliyorekodiwa kuwa maandishi kwa kutumia huduma ya hotuba.

## Tuma sauti kwenye huduma ya hotuba

Sauti inaweza kutumwa kwenye huduma ya hotuba kwa kutumia REST API. Ili kutumia huduma ya hotuba, kwanza unahitaji kuomba tokeni ya ufikiaji, kisha utumie tokeni hiyo kufikia REST API. Tokeni hizi za ufikiaji huisha muda wake baada ya dakika 10, kwa hivyo msimbo wako unapaswa kuziomba mara kwa mara ili kuhakikisha kuwa zinasasishwa kila wakati.

### Kazi - pata tokeni ya ufikiaji

1. Fungua `smart-timer` mradi kwenye Pi yako.

1. Ondoa `play_audio` function. Hii haihitajiki tena kwa kuwa hutaki kipima muda mahiri kirudie kwako ulichosema.

1. Ongeza import ifuatayo juu ya `app.py` faili:

    ```python
    import requests
    ```

1. Ongeza msimbo ufuatao juu ya `while True` loop ili kutangaza baadhi ya mipangilio ya huduma ya hotuba:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Badilisha `<key>` na ufunguo wa API wa rasilimali yako ya huduma ya hotuba. Badilisha `<location>` na eneo ulilotumia ulipounda rasilimali ya huduma ya hotuba.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Chini ya hapa, ongeza function ifuatayo ili kupata tokeni ya ufikiaji:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Hii hupiga endpoint ya kutoa tokeni, huku ikipitisha ufunguo wa API kama kichwa. Pigo hili hurejesha tokeni ya ufikiaji inayoweza kutumiwa kupiga huduma za hotuba.

1. Chini ya hapa, tangaza function ya kubadilisha hotuba katika sauti iliyorekodiwa kuwa maandishi kwa kutumia REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Ndani ya function hii, sanidi URL na vichwa vya REST API:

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

    Hii huunda URL kwa kutumia eneo la rasilimali ya huduma za hotuba. Kisha hujaza vichwa kwa tokeni ya ufikiaji kutoka kwenye `get_access_token` function, pamoja na kiwango cha sampuli kilichotumika kurekodi sauti. Mwishowe, hufafanua baadhi ya vigezo vya kupitishwa pamoja na URL, vilivyo na lugha iliyotumika katika sauti.

1. Chini ya hapa, ongeza msimbo ufuatao ili kupiga REST API na kupata maandishi:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Hii hupiga URL na kusimbua thamani ya JSON inayokuja kwenye jibu. Thamani ya `RecognitionStatus` katika jibu huonyesha kama pigo hilo lilifanikiwa kutoa hotuba na kuibadilisha kuwa maandishi, na ikiwa hii ni `Success` ndivyo, maandishi hurejeshwa kutoka kwenye function; la sivyo, mfuatano tupu hurejeshwa.

1. Juu ya `while True:` loop, fafanua function ya kuchakata maandishi yaliyorejeshwa na huduma ya kubadilisha hotuba kuwa maandishi. Kwa sasa, function hii itachapisha tu maandishi kwenye dashibodi.

    ```python
    def process_text(text):
        print(text)
    ```

1. Mwishowe, badilisha mwito wa `play_audio` katika `while True` loop kwa mwito wa `convert_speech_to_text` function, ukipitisha maandishi kwenye `process_text` function:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Endesha msimbo. Bonyeza kitufe na uzungumze kwenye maikrofoni. Achia kitufe ukimaliza, na sauti itabadilishwa kuwa maandishi na kuchapishwa kwenye dashibodi.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Jaribu sentensi za aina mbalimbali, pamoja na sentensi zenye maneno yanayosikika sawa lakini yenye maana tofauti. Kwa mfano, ikiwa unazungumza Kiingereza, sema 'I want to buy two bananas and an apple too', na uangalie jinsi itakavyotumia kwa usahihi maneno to, two na too kulingana na muktadha wa neno, wala si sauti yake tu.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Programu yako ya kubadilisha hotuba kuwa maandishi imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->