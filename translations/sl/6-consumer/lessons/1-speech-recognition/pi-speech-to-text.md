# Pretvorba govora v besedilo – Raspberry Pi

V tem delu lekcije boste napisali kodo za pretvorbo govora v zajetem zvoku v besedilo z uporabo govorne storitve.

## Pošlji zvok govorni storitvi

Zvok je mogoče poslati govorni storitvi z uporabo API-ja REST. Za uporabo govorne storitve morate najprej zahtevati žeton za dostop, nato pa ga uporabiti za dostop do API-ja REST. Veljavnost teh žetonov poteče po 10 minutah, zato jih mora koda redno zahtevati, da bodo vedno posodobljeni.

### Naloga – pridobite žeton za dostop

1. Odprite `smart-timer` projekt v napravi Pi.

1. Odstranite `play_audio` funkcijo. Ta funkcija ni več potrebna, saj ne želite, da bi pametni časovnik ponavljal za vami, kar ste povedali.

1. Na vrh datoteke dodajte naslednji uvoz: `app.py` datoteke:

    ```python
    import requests
    ```

1. Nad zanko dodajte naslednjo kodo, da določite nekatere nastavitve govorne storitve: `while True` zanko, da določite nekatere nastavitve govorne storitve:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Zamenjajte `<key>` s ključem API-ja za vir govorne storitve. Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju vira govorne storitve.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Pod to dodajte naslednjo funkcijo za pridobitev žetona za dostop:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Ta funkcija pokliče končno točko za izdajo žetonov in posreduje ključ API-ja kot glavo. Klic vrne žeton za dostop, ki ga je mogoče uporabiti za klicanje govornih storitev.

1. Pod to določite funkcijo za pretvorbo govora v zajetem zvoku v besedilo z uporabo API-ja REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Znotraj te funkcije nastavite URL in glave API-ja REST:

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

    Ta funkcija sestavi URL z uporabo lokacije vira govornih storitev. Nato v glave vstavi žeton za dostop iz funkcije `get_access_token` ter frekvenco vzorčenja, uporabljeno za zajem zvoka. Na koncu določi nekaj parametrov, ki bodo posredovani z URL-jem in vsebujejo jezik, v katerem je govor.

1. Pod to dodajte naslednjo kodo za klic API-ja REST in pridobitev besedila:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Ta funkcija pokliče URL in dekodira vrednost JSON, prejeto v odgovoru. Vrednost `RecognitionStatus` v odgovoru označuje, ali je bilo s klicem mogoče uspešno pretvoriti govor v besedilo, in če je to `Success` res, funkcija vrne besedilo, sicer pa vrne prazen niz.

1. Nad zanko `while True:` določite funkcijo za obdelavo besedila, ki ga vrne storitev za pretvorbo govora v besedilo. Ta funkcija bo za zdaj samo izpisala besedilo v konzolo.

    ```python
    def process_text(text):
        print(text)
    ```

1. Nazadnje zamenjajte klic funkcije `play_audio` v zanki s klicem `while True` funkcije, pri čemer besedilo posredujete funkciji `convert_speech_to_text` funkciji: `process_text` funkciji:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Zaženite kodo. Pritisnite gumb in govorite v mikrofon. Ko končate, spustite gumb, zvok pa bo pretvorjen v besedilo in izpisan v konzolo.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Poskusite izgovoriti različne vrste povedi, tudi take, v katerih besede zvenijo enako, vendar imajo različne pomene. Če na primer govorite angleško, recite »I want to buy two bananas and an apple too« in opazujte, kako bo glede na kontekst besede, ne le na njen zvok, uporabil ustrezno besedo: to, two ali too.

> 💁 To kodo najdete v mapi [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) mapa.

😀 Vaš program za pretvorbo govora v besedilo je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->