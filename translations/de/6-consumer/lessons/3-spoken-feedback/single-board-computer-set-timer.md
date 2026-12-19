# Timer einstellen – Virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion rufst du deinen serverlosen Code auf, um die Sprache zu verstehen und anhand der Ergebnisse einen Timer auf deinem virtuellen IoT-Gerät oder Raspberry Pi einzustellen.

## Timer einstellen

Der Text, der vom Aufruf der Sprach-zu-Text-Funktion zurückkommt, muss zur Verarbeitung durch LUIS an deinen serverlosen Code gesendet werden. Dieser liefert die Anzahl der Sekunden für den Timer zurück. Mit dieser Sekundenanzahl lässt sich ein Timer einstellen.

Timer lassen sich mithilfe der Python `threading.Timer` -Klasse einstellen. Diese Klasse übernimmt eine Verzögerungszeit und eine Funktion. Nach Ablauf der Verzögerungszeit wird die Funktion ausgeführt.

### Aufgabe – Text an die serverlose Funktion senden

1. Öffne das `smart-timer` -Projekt in VS Code und stelle sicher, dass das virtuelle Environment im Terminal geladen ist, wenn du ein virtuelles IoT-Gerät verwendest.

1. Oberhalb der `process_text` -Funktion deklarierst du eine Funktion namens `get_timer_time` , die den von dir erstellten REST-Endpunkt aufruft:

    ```python
    def get_timer_time(text):
    ```

1. Füge dieser Funktion den folgenden Code hinzu, um die aufzurufende URL festzulegen:

    ```python
    url = '<URL>'
    ```

    Ersetze `<URL>` durch die URL deines REST-Endpunkts, den du in der letzten Lektion entweder auf deinem Computer oder in der Cloud erstellt hast.

1. Füge den folgenden Code hinzu, um den Text als JSON-Eigenschaft an den Aufruf zu übergeben:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Rufe darunter den `seconds` aus der Antwortnutzlast ab und gib 0 zurück, wenn der Aufruf fehlgeschlagen ist:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Erfolgreiche HTTP-Aufrufe geben einen Statuscode im 200er-Bereich zurück. Dein serverloser Code gibt den Statuscode 200 zurück, wenn der Text verarbeitet und als Absicht „Timer einstellen“ erkannt wurde.

### Aufgabe – Timer in einem Hintergrundthread einstellen

1. Füge oben in der Datei die folgende Importanweisung hinzu, um die Python-Bibliothek für Threading zu importieren:

    ```python
    import threading
    ```

1. Oberhalb der `process_text` -Funktion fügst du eine Funktion hinzu, die eine Antwort ausgibt. Vorerst schreibt sie nur in die Konsole, aber später in dieser Lektion wird sie den Text aussprechen.

    ```python
    def say(text):
        print(text)
    ```

1. Füge darunter eine Funktion hinzu, die von einem Timer aufgerufen wird, um anzukündigen, dass der Timer abgelaufen ist:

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

    Diese Funktion übernimmt die Anzahl der Minuten und Sekunden des Timers und erstellt einen Satz, der ankündigt, dass der Timer abgelaufen ist. Sie prüft die Anzahl der Minuten und Sekunden und nimmt jede Zeiteinheit nur dann auf, wenn dafür ein Wert vorhanden ist. Ist die Anzahl der Minuten beispielsweise 0, werden in der Nachricht nur Sekunden angegeben. Dieser Satz wird dann an die `say` -Funktion gesendet.

1. Füge darunter die folgende `create_timer` -Funktion hinzu, um einen Timer zu erstellen:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Diese Funktion übernimmt die Gesamtzahl der Sekunden für den Timer, die im Befehl übergeben wird, und wandelt sie in Minuten und Sekunden um. Anschließend erstellt und startet sie ein Timer-Objekt mit der Gesamtzahl der Sekunden und übergibt dabei die `announce_timer` -Funktion sowie eine Liste mit den Minuten und Sekunden. Wenn der Timer abläuft, ruft er die `announce_timer` -Funktion auf und übergibt den Inhalt dieser Liste als Parameter – das erste Element der Liste wird also als `minutes` -Parameter und das zweite Element als `seconds` -Parameter übergeben.

1. Füge am Ende der `create_timer` -Funktion Code hinzu, um eine Nachricht zu erstellen, die dem Benutzer ankündigt, dass der Timer gestartet wird:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Auch hier wird nur die Zeiteinheit mit einem Wert angegeben. Dieser Satz wird dann an die `say` -Funktion gesendet.

1. Füge am Ende der `process_text` -Funktion Folgendes hinzu, um die Timerdauer aus dem Text abzurufen und anschließend den Timer zu erstellen:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Der Timer wird nur erstellt, wenn die Anzahl der Sekunden größer als 0 ist.

1. Führe die App aus und stelle sicher, dass auch die Function-App läuft. Stelle einige Timer ein. Die Ausgabe zeigt dann, dass der Timer eingestellt wurde, und anschließend, wann er abläuft:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Diesen Code findest du im Ordner [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) oder im Ordner [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Dein Timerprogramm war erfolgreich!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->