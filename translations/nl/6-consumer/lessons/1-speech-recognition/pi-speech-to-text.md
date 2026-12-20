# Spraak naar tekst - Raspberry Pi

In dit deel van de les schrijf je code om spraak in de opgenomen audio met de spraakservice om te zetten naar tekst.

## De audio naar de spraakservice sturen

De audio kan met de REST API naar de spraakservice worden gestuurd. Om de spraakservice te gebruiken, moet je eerst een toegangstoken aanvragen en dat token vervolgens gebruiken om toegang te krijgen tot de REST API. Deze toegangstokens verlopen na 10 minuten. Je code moet ze daarom regelmatig aanvragen, zodat ze altijd up-to-date zijn.

### Taak - een toegangstoken ophalen

1. Open het `smart-timer` project op je Pi.

1. Verwijder de `play_audio` functie. Deze is niet langer nodig, omdat je niet wilt dat een slimme timer herhaalt wat je hebt gezegd.

1. Voeg de volgende import bovenaan het `app.py` bestand toe:

    ```python
    import requests
    ```

1. Voeg de volgende code boven de `while True` lus toe om enkele instellingen voor de spraakservice te declareren:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Vervang `<key>` door de API-sleutel voor je spraakserviceresource. Vervang `<location>` door de locatie die je hebt gebruikt toen je de spraakserviceresource aanmaakte.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Voeg hieronder de volgende functie toe om een toegangstoken op te halen:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Hiermee wordt een tokenuitgifte-eindpunt aangeroepen, waarbij de API-sleutel als header wordt meegestuurd. Deze aanroep retourneert een toegangstoken dat kan worden gebruikt om de spraakservices aan te roepen.

1. Declareer hieronder een functie om spraak in de opgenomen audio met de REST API om te zetten naar tekst:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Stel binnen deze functie de URL en headers van de REST API in:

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

    Hiermee wordt een URL opgebouwd met de locatie van de spraakserviceresource. Vervolgens worden de headers gevuld met het toegangstoken uit de `get_access_token` functie en de samplefrequentie waarmee de audio is opgenomen. Tot slot worden enkele parameters gedefinieerd die worden meegestuurd met de URL en de taal in de audio bevatten.

1. Voeg hieronder de volgende code toe om de REST API aan te roepen en de tekst op te halen:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Hiermee wordt de URL aangeroepen en de JSON-waarde gedecodeerd die in het antwoord wordt teruggestuurd. De `RecognitionStatus` waarde in het antwoord geeft aan of de aanroep de spraak succesvol naar tekst heeft kunnen omzetten. Als dit `Success` het geval is, wordt de tekst door de functie geretourneerd; anders wordt een lege tekenreeks geretourneerd.

1. Definieer boven de `while True:` lus een functie om de tekst te verwerken die door de spraak-naar-tekstservice wordt geretourneerd. Voorlopig drukt deze functie de tekst alleen af in de console.

    ```python
    def process_text(text):
        print(text)
    ```

1. Vervang ten slotte de aanroep van `play_audio` in de `while True` lus door een aanroep van de `convert_speech_to_text` functie, waarbij je de tekst doorgeeft aan de `process_text` functie:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Voer de code uit. Druk op de knop en spreek in de microfoon. Laat de knop los wanneer je klaar bent; de audio wordt dan omgezet naar tekst en afgedrukt in de console.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Probeer verschillende soorten zinnen, ook zinnen met woorden die hetzelfde klinken maar verschillende betekenissen hebben. Als je bijvoorbeeld Engels spreekt, zeg dan 'I want to buy two bananas and an apple too' en let erop hoe op basis van de context, en niet alleen van de klank, de juiste woorden to, two en too worden gebruikt.

> 💁 Je vindt deze code in de map [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Je spraak-naar-tekstprogramma is geslaagd!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->