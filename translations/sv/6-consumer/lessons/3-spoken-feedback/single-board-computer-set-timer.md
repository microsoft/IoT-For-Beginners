# Ställ in en timer – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen anropar du din serverlösa kod för att tolka talet och ställa in en timer på din virtuella IoT-enhet eller Raspberry Pi utifrån resultatet.

## Ställ in en timer

Texten som returneras från tal-till-text-anropet måste skickas till din serverlösa kod för att bearbetas av LUIS, som returnerar antalet sekunder för timern. Det här antalet sekunder kan användas för att ställa in en timer.

Timerfunktioner kan ställas in med Pythons `threading.Timer` klass. Den här klassen tar en fördröjningstid och en funktion, och när fördröjningstiden har gått körs funktionen.

### Uppgift – skicka texten till den serverlösa funktionen

1. Öppna projektet `smart-timer` i VS Code och kontrollera att den virtuella miljön är aktiverad i terminalen om du använder en virtuell IoT-enhet.

1. Ovanför `process_text` funktionen deklarerar du en funktion med namnet `get_timer_time` som anropar REST-slutpunkten som du skapade:

    ```python
    def get_timer_time(text):
    ```

1. Lägg till följande kod i den här funktionen för att ange URL:en som ska anropas:

    ```python
    url = '<URL>'
    ```

    Ersätt `<URL>` med URL:en till REST-slutpunkten som du skapade i föregående lektion, antingen på datorn eller i molnet.

1. Lägg till följande kod för att ange texten som en egenskap som skickas som JSON i anropet:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Nedanför hämtar du `seconds` från svarsdatan och returnerar 0 om anropet misslyckades:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Lyckade HTTP-anrop returnerar en statuskod i intervallet 200, och din serverlösa kod returnerar 200 om texten bearbetades och identifierades som avsikten att ställa in en timer.

### Uppgift – ställ in en timer i en bakgrundstråd

1. Lägg till följande import-sats högst upp i filen för att importera Pythons threading-bibliotek:

    ```python
    import threading
    ```

1. Ovanför `process_text` funktionen lägger du till en funktion som läser upp ett svar. För tillfället skriver den bara ut texten i konsolen, men senare i lektionen kommer den att läsa upp texten.

    ```python
    def say(text):
        print(text)
    ```

1. Nedanför lägger du till en funktion som anropas av en timer för att meddela att timern har löpt ut:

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

    Den här funktionen tar timerns antal minuter och sekunder och bygger en mening som meddelar att timern har löpt ut. Den kontrollerar antalet minuter och sekunder och inkluderar bara varje tidsenhet om den har ett värde. Om antalet minuter till exempel är 0 inkluderas bara sekunder i meddelandet. Meningen skickas sedan till `say` funktionen.

1. Nedanför lägger du till följande `create_timer` funktion för att skapa en timer:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Den här funktionen tar det totala antalet sekunder för timern som skickas i kommandot och omvandlar det till minuter och sekunder. Sedan skapar och startar den ett timerobjekt med det totala antalet sekunder och skickar med `announce_timer` funktionen och en lista som innehåller minuterna och sekunderna. När timern löper ut anropar den `announce_timer` funktionen och skickar innehållet i listan som parametrar – det första objektet i listan skickas alltså som `minutes` parametern och det andra objektet som `seconds` parametern.

1. Lägg till i slutet av `create_timer` funktionen kod som bygger ett meddelande att läsa upp för användaren för att meddela att timern startar:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Även här inkluderas bara den tidsenhet som har ett värde. Meningen skickas sedan till `say` funktionen.

1. Lägg till följande i slutet av `process_text` funktionen för att hämta tiden för timern från texten och sedan skapa timern:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Timern skapas bara om antalet sekunder är större än 0.

1. Kör appen och kontrollera att funktionsappen också körs. Ställ in några timer och utdata visar att timern ställs in och sedan när den löper ut:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Du hittar den här koden i mappen [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) eller [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Timerprogrammet fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->