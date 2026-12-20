# Tal till text – Raspberry Pi

I den här delen av lektionen skriver du kod för att omvandla talet i det inspelade ljudet till text med hjälp av tal-tjänsten.

## Skicka ljudet till tal-tjänsten

Ljudet kan skickas till tal-tjänsten med hjälp av REST API:et. För att använda tal-tjänsten måste du först begära en åtkomsttoken och sedan använda den tokenen för att komma åt REST API:et. Åtkomsttokenen upphör att gälla efter 10 minuter, så koden bör begära nya token med jämna mellanrum för att säkerställa att de alltid är uppdaterade.

### Uppgift – hämta en åtkomsttoken

1. Öppna `smart-timer` -projektet på din Pi.

1. Ta bort `play_audio` -funktionen. Den behövs inte längre eftersom du inte vill att en smart timer ska upprepa det du sa för dig.

1. Lägg till följande import högst upp i `app.py` -filen:

    ```python
    import requests
    ```

1. Lägg till följande kod ovanför `while True` -loopen för att deklarera några inställningar för tal-tjänsten:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Ersätt `<key>` med API-nyckeln för din tal-tjänstresurs. Ersätt `<location>` med den plats du använde när du skapade tal-tjänstresursen.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Lägg till följande funktion nedanför för att hämta en åtkomsttoken:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Detta anropar en slutpunkt som utfärdar token och skickar API-nyckeln som en header. Anropet returnerar en åtkomsttoken som kan användas för att anropa tal-tjänsterna.

1. Deklarera nedanför en funktion som omvandlar talet i det inspelade ljudet till text med hjälp av REST API:et:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Ställ in URL:en och headers för REST API:et i funktionen:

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

    Detta skapar en URL med hjälp av platsen för tal-tjänstresursen. Därefter fyller den headers med åtkomsttokenen från `get_access_token` -funktionen, samt samplingsfrekvensen som användes för att spela in ljudet. Slutligen definierar den några parametrar som skickas med URL:en och anger språket i ljudet.

1. Lägg till följande kod nedanför för att anropa REST API:et och hämta texten:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Detta anropar URL:en och avkodar JSON-värdet som returneras i svaret. Värdet `RecognitionStatus` i svaret anger om anropet lyckades omvandla tal till text, och om detta är `Success` fallet returneras texten från funktionen, annars returneras en tom sträng.

1. Ovanför `while True:` -loopen definierar du en funktion som bearbetar texten som returneras från tal-till-text-tjänsten. Funktionen skriver tills vidare bara ut texten i konsolen.

    ```python
    def process_text(text):
        print(text)
    ```

1. Ersätt slutligen anropet till `play_audio` i `while True` -loopen med ett anrop till `convert_speech_to_text` -funktionen och skicka texten till `process_text` -funktionen:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Kör koden. Tryck på knappen och tala in i mikrofonen. Släpp knappen när du är klar, så omvandlas ljudet till text och skrivs ut i konsolen.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prova olika typer av meningar, även meningar där ord låter likadant men har olika betydelser. Om du till exempel talar engelska kan du säga ”I want to buy two bananas and an apple too” och lägga märke till hur den väljer rätt to, two och too utifrån ordets sammanhang, inte bara hur det låter.

> 💁 Du hittar den här koden i mappen [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Ditt program för tal till text fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->