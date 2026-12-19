# Upravljajte noćnom svjetiljkom putem interneta – virtualni IoT hardver i Raspberry Pi

U ovom dijelu lekcije slat ćete telemetrijske podatke o razinama svjetlosti sa svog Raspberry Pi uređaja ili virtualnog IoT uređaja na MQTT broker.

## Objavljivanje telemetrijskih podataka

Sljedeći je korak izraditi JSON dokument s telemetrijskim podacima i poslati ga na MQTT broker.

### Zadatak

Objavite telemetrijske podatke na MQTT brokeru.

1. Otvorite projekt noćne svjetiljke u VS Codeu.

1. Ako upotrebljavate virtualni IoT uređaj, provjerite je li terminal pokrenut u virtualnom okruženju. Ako upotrebljavate Raspberry Pi, nećete upotrebljavati virtualno okruženje.

1. Dodajte sljedeći import na vrh datoteke `app.py` :

    ```python
    import json
    ```

    Biblioteka `json` upotrebljava se za kodiranje telemetrijskih podataka kao JSON dokumenta.

1. Dodajte sljedeće nakon deklaracije `client_name` :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Tema `client_telemetry_topic` MQTT tema je na koju će uređaj objavljivati razine svjetlosti.

1. Zamijenite sadržaj petlje `while True:` na kraju datoteke sljedećim:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Ovaj kod pakira razinu svjetlosti u JSON dokument i objavljuje ga na MQTT brokeru. Zatim čeka kako bi se smanjila učestalost slanja poruka.

1. Pokrenite kod na isti način kao što ste pokrenuli kod iz prethodnog dijela zadatka. Ako upotrebljavate virtualni IoT uređaj, provjerite je li aplikacija CounterFit pokrenuta te jesu li senzor svjetlosti i LED dioda izrađeni na ispravnim pinovima.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ili u mapi [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) mapi.

😀 Uspješno ste poslali telemetrijske podatke sa svog uređaja.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->