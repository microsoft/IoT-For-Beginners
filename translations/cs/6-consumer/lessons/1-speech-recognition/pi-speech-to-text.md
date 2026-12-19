# Převod řeči na text – Raspberry Pi

V této části lekce napíšete kód, který pomocí služby rozpoznávání řeči převede řeč v pořízeném zvukovém záznamu na text.

## Odeslání zvukového záznamu službě rozpoznávání řeči

Zvukový záznam lze službě rozpoznávání řeči odeslat pomocí rozhraní REST API. Chcete-li tuto službu používat, musíte nejprve požádat o přístupový token a poté jej použít k přístupu k rozhraní REST API. Platnost těchto přístupových tokenů vyprší po 10 minutách, proto by je váš kód měl pravidelně vyžadovat, aby byly vždy aktuální.

### Úkol – získání přístupového tokenu

1. Otevřete `smart-timer` projekt na svém Pi.

1. Odeberte `play_audio` funkci. Ta už není potřeba, protože nechcete, aby vám chytrý časovač opakoval, co jste řekli.

1. Přidejte následující import na začátek `app.py` souboru:

    ```python
    import requests
    ```

1. Přidejte následující kód nad `while True` smyčku, abyste deklarovali nastavení služby rozpoznávání řeči:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Nahraďte `<key>` klíčem API pro prostředek služby rozpoznávání řeči. Nahraďte `<location>` umístěním, které jste použili při vytvoření prostředku služby rozpoznávání řeči.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Níže přidejte následující funkci pro získání přístupového tokenu:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Tím se zavolá koncový bod pro vydávání tokenů a klíč API se předá jako hlavička. Toto volání vrátí přístupový token, který lze použít k volání služeb rozpoznávání řeči.

1. Níže deklarujte funkci, která pomocí rozhraní REST API převede řeč v pořízeném zvukovém záznamu na text:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Uvnitř této funkce nastavte URL a hlavičky rozhraní REST API:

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

    Tím se sestaví URL s použitím umístění prostředku služby rozpoznávání řeči. Poté se do hlaviček vloží přístupový token z funkce `get_access_token` a také vzorkovací frekvence použitá při pořízení zvukového záznamu. Nakonec se definují parametry předávané spolu s URL, které obsahují jazyk zvukového záznamu.

1. Níže přidejte následující kód pro volání REST API a získání textu:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Tím se zavolá URL a dekóduje hodnota JSON, která přijde v odpovědi. Hodnota `RecognitionStatus` v odpovědi označuje, zda se při volání podařilo úspěšně převést řeč na text, a pokud je `Success` pak funkce vrátí text, jinak vrátí prázdný řetězec.

1. Nad `while True:` smyčku definujte funkci, která zpracuje text vrácený službou převodu řeči na text. Tato funkce zatím pouze vypíše text do konzole.

    ```python
    def process_text(text):
        print(text)
    ```

1. Nakonec nahraďte volání funkce `play_audio` ve `while True` smyčce voláním funkce `convert_speech_to_text` a předejte text funkci `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Spusťte kód. Stiskněte tlačítko a mluvte do mikrofonu. Až domluvíte, tlačítko uvolněte. Zvukový záznam se převede na text a vypíše do konzole.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Vyzkoušejte různé typy vět, včetně vět, ve kterých slova znějí stejně, ale mají různé významy. Pokud například mluvíte anglicky, řekněte „I want to buy two bananas and an apple too“ a všimněte si, jak systém podle kontextu, nejen podle zvuku, správně rozliší slova to, two a too.

> 💁 Tento kód najdete v adresáři [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) adresáři.

😀 Váš program pro převod řeči na text funguje úspěšně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->