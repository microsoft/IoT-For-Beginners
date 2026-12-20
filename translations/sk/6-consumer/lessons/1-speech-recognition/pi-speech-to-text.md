# Prevod reči na text – Raspberry Pi

V tejto časti lekcie napíšete kód, ktorý pomocou služby rozpoznávania reči prevedie reč v zachytenom zvuku na text.

## Odoslanie zvuku do služby rozpoznávania reči

Zvuk možno odoslať do služby rozpoznávania reči pomocou rozhrania REST API. Ak chcete službu používať, najskôr si musíte vyžiadať prístupový token a potom ho použiť na prístup k rozhraniu REST API. Platnosť týchto prístupových tokenov vyprší po 10 minútach, preto by mal váš kód pravidelne žiadať o nové, aby boli vždy aktuálne.

### Úloha – získanie prístupového tokenu

1. Otvorte `smart-timer` projekt vo svojom Pi.

1. Odstráňte `play_audio` funkciu. Už ju nepotrebujete, pretože nechcete, aby vám inteligentný časovač opakoval to, čo ste povedali.

1. Na začiatok súboru pridajte nasledujúci import `app.py` :

    ```python
    import requests
    ```

1. Nad cyklus pridajte nasledujúci kód `while True` na deklarovanie niektorých nastavení služby rozpoznávania reči:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Nahraďte `<key>` kľúčom API pre svoj prostriedok služby rozpoznávania reči. Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní prostriedku služby rozpoznávania reči.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Pod tento kód pridajte nasledujúcu funkciu na získanie prístupového tokenu:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Táto funkcia zavolá koncový bod na vydávanie tokenov a odovzdá mu kľúč API v hlavičke. Volanie vráti prístupový token, ktorý možno použiť na volanie služieb rozpoznávania reči.

1. Pod tento kód deklarujte funkciu, ktorá pomocou rozhrania REST API prevedie reč v zachytenom zvuku na text:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. V tejto funkcii nastavte adresu URL a hlavičky rozhrania REST API:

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

    Vytvorí sa adresa URL pomocou umiestnenia prostriedku služby rozpoznávania reči. Potom sa naplnia hlavičky prístupovým tokenom z `get_access_token` funkcie, ako aj vzorkovacou frekvenciou použitou na zachytenie zvuku. Nakoniec sa definujú parametre, ktoré sa odovzdajú spolu s adresou URL a obsahujú jazyk použitý v zvukovej nahrávke.

1. Pod tento kód pridajte nasledujúci kód, ktorý zavolá rozhranie REST API a získa text:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Tento kód zavolá adresu URL a dekóduje hodnotu JSON, ktorá príde v odpovedi. Hodnota `RecognitionStatus` v odpovedi označuje, či sa pri volaní podarilo úspešne previesť reč na text, a ak je táto hodnota `Success` text sa vráti z funkcie, inak sa vráti prázdny reťazec.

1. Nad cyklom `while True:` definujte funkciu na spracovanie textu vráteného službou prevodu reči na text. Táto funkcia zatiaľ iba vypíše text do konzoly.

    ```python
    def process_text(text):
        print(text)
    ```

1. Nakoniec nahraďte volanie funkcie `play_audio` v cykle `while True` volaním funkcie `convert_speech_to_text` a odovzdajte text funkcii `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Spustite kód. Stlačte tlačidlo a hovorte do mikrofónu. Po skončení tlačidlo uvoľnite. Zvuk sa prevedie na text a vypíše do konzoly.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Vyskúšajte rôzne typy viet vrátane viet so slovami, ktoré znejú rovnako, ale majú odlišný význam. Ak napríklad hovoríte po anglicky, povedzte „I want to buy two bananas and an apple too“ a všimnite si, ako systém podľa kontextu, nie iba podľa zvuku, správne rozlíši slová „to“, „two“ a „too“.

> Tento kód nájdete v priečinku [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Váš program na prevod reči na text funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->