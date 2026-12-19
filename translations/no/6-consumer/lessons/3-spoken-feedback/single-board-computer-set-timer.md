# Sett en timer – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen kaller du den serverløse koden for å tolke talen og stiller inn en timer på den virtuelle IoT-enheten eller Raspberry Pi-en basert på resultatene.

## Sett en timer

Teksten som kommer tilbake fra tale-til-tekst-kallet, må sendes til den serverløse koden for å bli behandlet av LUIS, som returnerer antall sekunder for timeren. Dette antallet sekunder kan brukes til å stille inn en timer.

Timere kan stilles inn ved hjelp av Python- `threading.Timer` -klassen. Denne klassen tar en forsinkelse og en funksjon, og etter forsinkelsen kjøres funksjonen.

### Oppgave – send teksten til den serverløse funksjonen

1. Åpne `smart-timer` -prosjektet i VS Code, og sørg for at det virtuelle miljøet er lastet inn i terminalen hvis du bruker en virtuell IoT-enhet.

1. Over `process_text` -funksjonen deklarerer du en funksjon som heter `get_timer_time` for å kalle REST-endepunktet du opprettet:

    ```python
    def get_timer_time(text):
    ```

1. Legg til følgende kode i denne funksjonen for å definere URL-en som skal kalles:

    ```python
    url = '<URL>'
    ```

    Erstatt `<URL>` med URL-en til REST-endepunktet du opprettet i forrige leksjon, enten på datamaskinen din eller i skyen.

1. Legg til følgende kode for å angi teksten som en egenskap som sendes som JSON i kallet:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Hent deretter `seconds` fra svarnyttelasten, og returner 0 hvis kallet mislyktes:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Vellykkede HTTP-kall returnerer en statuskode i 200-serien, og den serverløse koden returnerer 200 hvis teksten ble behandlet og gjenkjent som intensjonen om å stille inn en timer.

### Oppgave – still inn en timer på en bakgrunnstråd

1. Legg til følgende importsetning øverst i filen for å importere Python-biblioteket for tråder:

    ```python
    import threading
    ```

1. Over `process_text` -funksjonen legger du til en funksjon som leser opp et svar. Foreløpig skriver den bare til konsollen, men senere i denne leksjonen skal den lese opp teksten.

    ```python
    def say(text):
        print(text)
    ```

1. Legg til en funksjon nedenfor som kalles av en timer for å varsle om at timeren er ferdig:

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

    Denne funksjonen tar antallet minutter og sekunder for timeren og bygger en setning som sier at timeren er ferdig. Den kontrollerer antallet minutter og sekunder, og inkluderer bare hver tidsenhet hvis den har en verdi. Hvis antallet minutter for eksempel er 0, inkluderes bare sekunder i meldingen. Denne setningen sendes deretter til `say` -funksjonen.

1. Legg til følgende `create_timer` -funksjon nedenfor for å opprette en timer:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Denne funksjonen tar det totale antallet sekunder for timeren som sendes i kommandoen, og konverterer dette til minutter og sekunder. Deretter oppretter og starter den et timerobjekt med det totale antallet sekunder, og sender inn `announce_timer` -funksjonen og en liste med minuttene og sekundene. Når timeren utløper, kaller den `announce_timer` -funksjonen og sender innholdet i denne listen som parametere – det første elementet i listen sendes altså som `minutes` -parameteren, og det andre elementet som `seconds` -parameteren.

1. På slutten av `create_timer` -funksjonen legger du til kode for å bygge en melding som leses opp for brukeren for å varsle om at timeren starter:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Igjen inkluderes bare tidsenheten som har en verdi. Denne setningen sendes deretter til `say` -funksjonen.

1. Legg til følgende på slutten av `process_text` -funksjonen for å hente tiden for timeren fra teksten og deretter opprette timeren:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Timeren opprettes bare hvis antallet sekunder er større enn 0.

1. Kjør appen, og sørg for at funksjonsappen også kjører. Still inn noen timere. Utdataene viser at timeren blir stilt inn, og deretter vises det når den utløper:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Du finner denne koden i [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) eller [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) -mappen.

😀 Timerprogrammet fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->