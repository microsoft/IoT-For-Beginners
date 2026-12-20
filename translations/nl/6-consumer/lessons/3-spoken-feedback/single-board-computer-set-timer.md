# Een timer instellen - virtuele IoT-hardware en Raspberry Pi

In dit deel van de les roep je je serverloze code aan om de spraak te begrijpen en op basis van de resultaten een timer in te stellen op je virtuele IoT-apparaat of Raspberry Pi.

## Een timer instellen

De tekst die terugkomt van de spraak-naar-tekst-aanroep moet naar je serverloze code worden gestuurd om door LUIS te worden verwerkt. Zo wordt het aantal seconden voor de timer teruggegeven. Dit aantal seconden kan worden gebruikt om een timer in te stellen.

Timers kunnen worden ingesteld met de Python `threading.Timer` klasse. Deze klasse neemt een vertragingstijd en een functie. Na de vertragingstijd wordt de functie uitgevoerd.

### Opdracht - de tekst naar de serverloze functie sturen

1. Open het `smart-timer` project in VS Code en zorg ervoor dat de virtuele omgeving in de terminal is geladen als je een virtueel IoT-apparaat gebruikt.

1. Declareer boven de `process_text` functie een functie met de naam `get_timer_time` om het REST-eindpunt dat je hebt gemaakt aan te roepen:

    ```python
    def get_timer_time(text):
    ```

1. Voeg de volgende code toe aan deze functie om de URL in te stellen die moet worden aangeroepen:

    ```python
    url = '<URL>'
    ```

    Vervang `<URL>` door de URL van je REST-eindpunt dat je in de vorige les hebt gemaakt, op je computer of in de cloud.

1. Voeg de volgende code toe om de tekst in te stellen als een eigenschap die als JSON aan de aanroep wordt doorgegeven:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Haal hieronder de `seconds` op uit de responsinhoud en retourneer 0 als de aanroep is mislukt:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Geslaagde HTTP-aanroepen retourneren een statuscode in het bereik 200. Je serverloze code retourneert 200 als de tekst is verwerkt en herkend als de intentie voor het instellen van een timer.

### Opdracht - een timer instellen op een achtergrondthread

1. Voeg bovenaan het bestand de volgende importinstructie toe om de Python-threadingbibliotheek te importeren:

    ```python
    import threading
    ```

1. Voeg boven de `process_text` functie een functie toe om een antwoord uit te spreken. Voor nu wordt dit alleen naar de console geschreven, maar later in deze les wordt de tekst uitgesproken.

    ```python
    def say(text):
        print(text)
    ```

1. Voeg hieronder een functie toe die door een timer wordt aangeroepen om aan te kondigen dat de timer is afgelopen:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Deze functie neemt het aantal minuten en seconden van de timer en stelt een zin samen die aangeeft dat de timer is afgelopen. De functie controleert het aantal minuten en seconden en vermeldt alleen elke tijdseenheid als die een waarde heeft. Als het aantal minuten bijvoorbeeld 0 is, worden alleen de seconden in het bericht opgenomen. Deze zin wordt vervolgens naar de `say` functie gestuurd.

1. Voeg hieronder de volgende `create_timer` functie toe om een timer te maken:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Deze functie neemt het totale aantal seconden voor de timer dat in de opdracht wordt verzonden en zet dit om in minuten en seconden. Vervolgens maakt en start de functie een timerobject met het totale aantal seconden, waarbij de `announce_timer` functie en een lijst met de minuten en seconden worden doorgegeven. Wanneer de timer afloopt, wordt de `announce_timer` functie aangeroepen en wordt de inhoud van deze lijst als parameters doorgegeven: het eerste item in de lijst wordt dus als de `minutes` parameter doorgegeven en het tweede item als de `seconds` parameter.

1. Voeg aan het einde van de `create_timer` functie code toe om een bericht samen te stellen dat tegen de gebruiker wordt uitgesproken om aan te kondigen dat de timer start:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Ook hier wordt alleen de tijdseenheid opgenomen die een waarde heeft. Deze zin wordt vervolgens naar de `say` functie gestuurd.

1. Voeg het volgende toe aan het einde van de `process_text` functie om de tijd voor de timer uit de tekst op te halen en vervolgens de timer te maken:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    De timer wordt alleen gemaakt als het aantal seconden groter is dan 0.

1. Voer de app uit en controleer of de functie-app ook actief is. Stel een paar timers in. De uitvoer toont wanneer de timer wordt ingesteld en vervolgens wanneer deze afloopt:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Je vindt deze code in de map [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) of [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Je timerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->