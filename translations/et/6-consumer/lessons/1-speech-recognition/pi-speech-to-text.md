# Kõnest tekstiks – Raspberry Pi

Selles õppetunni osas kirjutad koodi, mis teisendab salvestatud helis oleva kõne kõneteenuse abil tekstiks.

## Heli saatmine kõneteenusele

Heli saab kõneteenusele saata REST API abil. Kõneteenuse kasutamiseks tuleb kõigepealt taotleda pääsutõend ja seejärel kasutada seda REST API-le juurdepääsuks. Need pääsutõendid aeguvad 10 minuti pärast, seega peaks sinu kood neid regulaarselt taotlema, et need oleksid alati ajakohased.

### Ülesanne – pääsutõendi hankimine

1. Ava `smart-timer` projekt oma Pi-s.

1. Eemalda `play_audio` funktsioon. Seda pole enam vaja, sest sa ei taha, et nutikas taimer kordaks sulle öeldut.

1. Lisa järgmine importlause faili `app.py` algusesse:

    ```python
    import requests
    ```

1. Lisa järgmine kood enne `while True` tsüklit, et määrata kõneteenuse seaded:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Asenda `<key>` oma kõneteenuse ressursi API-võtmega. Asenda `<location>` asukohaga, mida kasutasid kõneteenuse ressursi loomisel.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Lisa selle alla järgmine funktsioon pääsutõendi hankimiseks:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    See kutsub pääsutõendi väljastamise lõpp-punkti ja edastab API-võtme päisena. Selle kutse vastuseks saadakse pääsutõend, mida saab kasutada kõneteenuste kutsumiseks.

1. Lisa selle alla funktsioon, mis teisendab salvestatud helis oleva kõne REST API abil tekstiks:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Seadista selle funktsiooni sees REST API URL ja päised:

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

    See koostab URL-i kõneteenuse ressursi asukoha põhjal. Seejärel lisab päistesse pääsutõendi funktsioonist `get_access_token` ning heli salvestamisel kasutatud diskreetimissageduse. Lõpuks määrab see mõned URL-iga edastatavad parameetrid, mis sisaldavad heli keelt.

1. Lisa selle alla järgmine kood REST API kutsumiseks ja teksti saamiseks:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    See kutsub URL-i ja dekodeerib vastuses oleva JSON-väärtuse. Vastuses olev väärtus `RecognitionStatus` näitab, kas kutses õnnestus kõne tekstiks teisendada, ja kui see on `Success` nii, tagastatakse tekst funktsioonist; muul juhul tagastatakse tühi string.

1. Enne `while True:` tsüklit defineeri funktsioon kõne tekstiks teisendamise teenuselt tagastatud teksti töötlemiseks. Esialgu prindib see funktsioon teksti lihtsalt konsooli.

    ```python
    def process_text(text):
        print(text)
    ```

1. Lõpuks asenda kutse funktsioonile `play_audio` tsüklis `while True` kutsega funktsioonile `convert_speech_to_text` ja anna tekst edasi funktsioonile `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Käivita kood. Vajuta nuppu ja räägi mikrofoni. Kui oled lõpetanud, lase nupp lahti ning heli teisendatakse tekstiks ja prinditakse konsooli.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Proovi erinevaid lausetüüpe, sealhulgas lauseid, kus sõnad kõlavad ühtemoodi, kuid on erineva tähendusega. Näiteks kui räägid inglise keeles, ütle „I want to buy two bananas and an apple too” ning pane tähele, kuidas kontekstist, mitte ainult sõnade kõlast lähtudes valitakse õiged sõnad to, two ja too.

> 💁 Selle koodi leiad kaustast [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) kaust.

😀 Sinu kõnest tekstiks teisendamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->