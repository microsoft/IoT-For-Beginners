# Imposta un timer - Hardware IoT virtuale e Raspberry Pi

In questa parte della lezione, chiamerai il tuo codice serverless per interpretare il parlato e impostare un timer sul tuo dispositivo IoT virtuale o Raspberry Pi in base ai risultati.

## Imposta un timer

Il testo restituito dalla chiamata di conversione da parlato a testo deve essere inviato al tuo codice serverless per essere elaborato da LUIS, che restituirà il numero di secondi per il timer. Questo numero di secondi può essere usato per impostare un timer.

I timer possono essere impostati usando la classe Python `threading.Timer` . Questa classe accetta un tempo di attesa e una funzione; una volta trascorso il tempo di attesa, la funzione viene eseguita.

### Attività - invia il testo alla funzione serverless

1. Apri il `smart-timer` progetto in VS Code e, se usi un dispositivo IoT virtuale, assicurati che l'ambiente virtuale sia caricato nel terminale.

1. Al di sopra della `process_text` , dichiara una funzione chiamata `get_timer_time` per chiamare l'endpoint REST che hai creato:

    ```python
    def get_timer_time(text):
    ```

1. Aggiungi il codice seguente a questa funzione per definire l'URL da chiamare:

    ```python
    url = '<URL>'
    ```

    Sostituisci `<URL>` con l'URL del tuo endpoint REST, che hai creato nella lezione precedente sul tuo computer o nel cloud.

1. Aggiungi il codice seguente per impostare il testo come proprietà da passare alla chiamata in formato JSON:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Al di sotto di questo, recupera il `seconds` dal payload della risposta, restituendo 0 se la chiamata non è riuscita:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Le chiamate HTTP riuscite restituiscono un codice di stato nell'intervallo 200; il tuo codice serverless restituisce 200 se il testo è stato elaborato e riconosciuto come intento di impostazione del timer.

### Attività - imposta un timer in un thread in background

1. Aggiungi la seguente istruzione di importazione all'inizio del file per importare la libreria Python threading:

    ```python
    import threading
    ```

1. Al di sopra della `process_text` funzione, aggiungi una funzione per pronunciare una risposta. Per ora, questa scriverà soltanto sulla console, ma più avanti in questa lezione farà pronunciare il testo.

    ```python
    def say(text):
        print(text)
    ```

1. Aggiungi sotto una funzione che verrà chiamata da un timer per annunciare che il timer è scaduto:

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

    Questa funzione riceve il numero di minuti e secondi del timer e crea una frase per annunciare che il timer è scaduto. Controlla il numero di minuti e di secondi e include ciascuna unità di tempo solo se ha un valore. Per esempio, se il numero di minuti è 0, nel messaggio vengono inclusi solo i secondi. La frase viene quindi inviata alla `say` funzione.

1. Aggiungi sotto la seguente `create_timer` funzione per creare un timer:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Questa funzione riceve il numero totale di secondi del timer, che verrà inviato nel comando, e lo converte in minuti e secondi. Crea quindi e avvia un oggetto timer usando il numero totale di secondi, passando la funzione `announce_timer` e un elenco contenente i minuti e i secondi. Allo scadere del timer, verrà chiamata la funzione `announce_timer` e il contenuto di questo elenco verrà passato come parametri: il primo elemento dell'elenco verrà passato come `minutes` parametro e il secondo elemento come `seconds` parametro.

1. Alla fine della funzione `create_timer` , aggiungi del codice per creare un messaggio da pronunciare all'utente e annunciare l'avvio del timer:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Anche in questo caso viene inclusa solo l'unità di tempo che ha un valore. La frase viene quindi inviata alla `say` funzione.

1. Aggiungi quanto segue alla fine della funzione `process_text` , per ricavare dal testo l'ora del timer e poi creare il timer:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Il timer viene creato solo se il numero di secondi è maggiore di 0.

1. Esegui l'app e assicurati che anche l'app della funzione sia in esecuzione. Imposta alcuni timer: nell'output vedrai prima l'impostazione del timer e poi il momento in cui scade:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Puoi trovare questo codice nella cartella [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) oppure nella cartella [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Il tuo programma del timer ha funzionato correttamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->