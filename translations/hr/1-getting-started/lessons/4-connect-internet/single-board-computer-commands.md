# Upravljajte noćnom svjetiljkom putem interneta – virtualni IoT hardver i Raspberry Pi

U ovom ćete dijelu lekcije pretplatiti svoj Raspberry Pi ili virtualni IoT uređaj na naredbe koje šalje MQTT broker.

## Pretplata na naredbe

Sljedeći je korak pretplatiti se na naredbe koje šalje MQTT broker i reagirati na njih.

### Zadatak

Pretplatite se na naredbe.

1. Otvorite projekt noćne svjetiljke u VS Codeu.

1. Ako koristite virtualni IoT uređaj, provjerite je li virtualno okruženje pokrenuto u terminalu. Ako koristite Raspberry Pi, nećete koristiti virtualno okruženje.

1. Dodajte sljedeći kod nakon definicija `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Vrijednost `server_command_topic` je MQTT tema na koju će se uređaj pretplatiti kako bi primao naredbe za LED diodu.

1. Dodajte sljedeći kod neposredno iznad glavne petlje, nakon `mqtt_client.loop_start()` retka:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Ovaj kod definira funkciju `handle_command`, koja čita poruku kao JSON dokument i traži vrijednost svojstva `led_on` Ako je postavljeno na `True` LED dioda se uključuje, a u suprotnom se isključuje.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Pokrenite kod na isti način kao kod iz prethodnog dijela zadatka. Ako koristite virtualni IoT uređaj, provjerite je li aplikacija CounterFit pokrenuta te jesu li svjetlosni senzor i LED dioda stvoreni na ispravnim pinovima.

1. Prilagodite razine osvjetljenja koje detektira vaš fizički ili virtualni uređaj. Primljene poruke i poslane naredbe prikazat će se u terminalu. LED dioda također će se uključivati i isključivati ovisno o razini osvjetljenja.

> 💁 Ovaj kod možete pronaći u [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) mapi ili u [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) mapi.

😀 Uspješno ste programirali uređaj da reagira na naredbe MQTT brokera.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->