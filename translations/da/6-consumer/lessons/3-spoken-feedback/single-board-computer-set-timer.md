# Indstil en timer – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen kalder du din serverløse kode for at forstå talen og indstille en timer på din virtuelle IoT-enhed eller Raspberry Pi ud fra resultatet.

## Indstil en timer

Teksten, der kommer tilbage fra tale-til-tekst-kaldet, skal sendes til din serverløse kode for at blive behandlet af LUIS, som returnerer antallet af sekunder for timeren. Dette antal sekunder kan bruges til at indstille en timer.

Timere kan indstilles ved hjælp af Python `threading.Timer` -klassen. Denne klasse tager en forsinkelsestid og en funktion, og når forsinkelsestiden er gået, udføres funktionen.

### Opgave – send teksten til den serverløse funktion

1. Åbn `smart-timer` -projektet i VS Code, og sørg for, at det virtuelle miljø er indlæst i terminalen, hvis du bruger en virtuel IoT-enhed.

1. Over `process_text` -funktionen skal du erklære en funktion med navnet `get_timer_time` til at kalde det REST-slutpunkt, du oprettede:

    ```python
    def get_timer_time(text):
    ```

1. Føj følgende kode til denne funktion for at definere den URL, der skal kaldes:

    ```python
    url = '<URL>'
    ```

    Erstat `<URL>` med URL'en til dit REST-slutpunkt, som du oprettede i den forrige lektion, enten på din computer eller i skyen.

1. Føj følgende kode til for at angive teksten som en egenskab, der sendes som JSON i kaldet:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Hent derefter `seconds` fra svarpayloaden, og returner 0, hvis kaldet mislykkedes:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Vellykkede HTTP-kald returnerer en statuskode i intervallet 200, og din serverløse kode returnerer 200, hvis teksten blev behandlet og genkendt som hensigten om at indstille en timer.

### Opgave – indstil en timer på en baggrundstråd

1. Tilføj følgende importinstruktion øverst i filen for at importere Pythons threading-bibliotek:

    ```python
    import threading
    ```

1. Over `process_text` -funktionen skal du tilføje en funktion, der siger et svar. Indtil videre skriver den blot til konsollen, men senere i denne lektion vil den sige teksten højt.

    ```python
    def say(text):
        print(text)
    ```

1. Tilføj nedenunder en funktion, der kaldes af en timer for at annoncere, at timeren er færdig:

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

    Denne funktion tager antallet af minutter og sekunder for timeren og opbygger en sætning, der siger, at timeren er færdig. Den kontrollerer antallet af minutter og sekunder og medtager kun hver tidsenhed, hvis den har en værdi. Hvis antallet af minutter for eksempel er 0, medtages kun sekunder i beskeden. Denne sætning sendes derefter til `say` -funktionen.

1. Tilføj nedenunder følgende `create_timer` -funktion for at oprette en timer:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Denne funktion tager det samlede antal sekunder for timeren, som sendes i kommandoen, og konverterer det til minutter og sekunder. Derefter opretter og starter den et timerobjekt med det samlede antal sekunder og sender `announce_timer` -funktionen samt en liste med minutterne og sekunderne med. Når timeren udløber, kalder den `announce_timer` -funktionen og sender indholdet af denne liste som parametrene – så det første element på listen sendes som `minutes` -parameteren, og det andet element som `seconds` -parameteren.

1. Til sidst i `create_timer` -funktionen skal du tilføje kode, der opbygger en besked, som skal siges til brugeren for at annoncere, at timeren starter:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Igen medtages kun den tidsenhed, der har en værdi. Denne sætning sendes derefter til `say` -funktionen.

1. Tilføj følgende til sidst i `process_text` -funktionen for at hente timerens tid fra teksten og derefter oprette timeren:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Timeren oprettes kun, hvis antallet af sekunder er større end 0.

1. Kør appen, og sørg for, at funktionsappen også kører. Indstil nogle timere; outputtet viser, at timeren indstilles, og derefter vises det, når den udløber:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Du kan finde denne kode i mappen [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) eller [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Dit timerprogram fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->