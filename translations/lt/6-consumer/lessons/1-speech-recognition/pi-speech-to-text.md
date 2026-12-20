# Kalba į tekstą – Raspberry Pi

Šioje pamokos dalyje parašysite kodą, kuris užfiksuotame garso įraše esančią kalbą pavers tekstu naudodamas kalbos paslaugą.

## Siųskite garso įrašą į kalbos paslaugą

Garso įrašą į kalbos paslaugą galima siųsti naudojant REST API. Norėdami naudoti kalbos paslaugą, pirmiausia turite paprašyti prieigos rakto, tada naudoti tą raktą REST API pasiekti. Šie prieigos raktai nustoja galioti po 10 minučių, todėl kodas turėtų jų prašyti reguliariai, kad jie visada būtų atnaujinti.

### Užduotis – gaukite prieigos raktą

1. Atidarykite `smart-timer` projektą savo Pi.

1. Pašalinkite `play_audio` funkciją. Jos nebereikia, nes nenorite, kad išmanusis laikmatis jums pakartotų tai, ką pasakėte.

1. Failo viršuje įtraukite šį importą: `app.py` failą:

    ```python
    import requests
    ```

1. Pridėkite šį kodą virš `while True` ciklo, kad nustatytumėte kai kuriuos kalbos paslaugos parametrus:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Pakeiskite `<key>` į kalbos paslaugos ištekliaus API raktą. Pakeiskite `<location>` į vietą, kurią naudojote kurdami kalbos paslaugos išteklių.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Žemiau pridėkite šią funkciją prieigos raktui gauti:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Ši funkcija iškviečia prieigos rakto išdavimo galinį tašką ir perduoda API raktą antraštėje. Iškvietus gaunamas prieigos raktas, kurį galima naudoti kalbos paslaugoms iškviesti.

1. Žemiau apibrėžkite funkciją, kuri užfiksuotame garso įraše esančią kalbą paverčia tekstu naudodama REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Šios funkcijos viduje nustatykite REST API URL ir antraštes:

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

    Taip sukuriamas URL, naudojant kalbos paslaugos ištekliaus vietą. Tada antraštėse įrašomas prieigos raktas iš `get_access_token` funkcijos, taip pat garso įrašui užfiksuoti naudotas diskretizavimo dažnis. Galiausiai apibrėžiami keli URL perduodami parametrai, kuriuose nurodyta garso įrašo kalba.

1. Žemiau pridėkite šį kodą, kad iškviestumėte REST API ir gautumėte tekstą:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Šis kodas iškviečia URL ir iškoduoja atsakyme gautą JSON reikšmę. Atsakyme esanti `RecognitionStatus` reikšmė nurodo, ar iškvietus pavyko sėkmingai atpažinti kalbą ir paversti ją tekstu, o jei tai yra `Success` , funkcija grąžina tekstą, kitu atveju – tuščią eilutę.

1. Virš `while True:` ciklo apibrėžkite funkciją, kuri apdoros kalbos atpažinimo į tekstą paslaugos grąžintą tekstą. Kol kas ši funkcija tiesiog išspausdins tekstą konsolėje.

    ```python
    def process_text(text):
        print(text)
    ```

1. Galiausiai pakeiskite funkcijos `play_audio` iškvietimą `while True` cikle funkcijos `convert_speech_to_text` iškvietimu, perduodami tekstą funkcijai `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Paleiskite kodą. Paspauskite mygtuką ir kalbėkite į mikrofoną. Baigę kalbėti atleiskite mygtuką – garso įrašas bus paverstas tekstu ir išspausdintas konsolėje.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Išbandykite įvairius sakinius, taip pat sakinius, kuriuose žodžiai skamba vienodai, bet turi skirtingas reikšmes. Pavyzdžiui, jei kalbate angliškai, pasakykite „I want to buy two bananas and an apple too“ ir atkreipkite dėmesį, kaip pagal žodžio kontekstą, o ne vien jo skambesį, parenkamos tinkamos formos to, two ir too.

> Šį kodą rasite aplanke [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) aplanke.

😀 Jūsų kalbos atpažinimo į tekstą programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->