# Objava temperature – virtualni IoT hardver i Raspberry Pi

U ovom dijelu lekcije objavit ćete vrijednosti temperature koje očitava Raspberry Pi ili virtualni IoT uređaj putem MQTT-a kako bi se poslije mogle upotrijebiti za izračun GDD-a.

## Objava temperature

Nakon očitavanja temperature, ona se može objaviti putem MQTT-a nekom „poslužiteljskom” kodu koji će očitati vrijednosti i pohraniti ih kako bi bile spremne za izračun GDD-a.

### Zadatak – objava temperature

Programirajte uređaj da objavljuje podatke o temperaturi.

1. Otvorite `temperature-sensor` projekt aplikacije ako već nije otvoren

1. Ponovite korake iz 4. lekcije za povezivanje s MQTT-om i slanje telemetrijskih podataka. Koristit ćete isti javni posrednik Mosquitto.

    Koraci su sljedeći:

    - Dodajte MQTT pip paket
    - Dodajte kod za povezivanje s MQTT posrednikom
    - Dodajte kod za objavu telemetrijskih podataka

    > ⚠️ Pogledajte [upute za povezivanje s MQTT-om](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) i [upute za slanje telemetrijskih podataka](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) iz 4. lekcije ako je potrebno.

1. Provjerite je li `client_name` ime ovog projekta odraženo:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Za telemetrijske podatke, umjesto slanja vrijednosti svjetla, pošaljite vrijednost temperature očitanu s DHT senzora u svojstvu JSON dokumenta pod nazivom `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Vrijednost temperature ne treba očitavati često – neće se mnogo promijeniti u kratkom vremenu, stoga postavite `time.sleep` na 10 minuta:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funkcija `sleep` prima vrijeme u sekundama, pa se radi lakšeg čitanja vrijednost prosljeđuje kao rezultat izračuna. U minuti je 60 s, pa 10 × (60 s u minuti) daje odgodu od 10 minuta.

1. Pokrenite kod na isti način kao i kod iz prethodnog dijela zadatka. Ako upotrebljavate virtualni IoT uređaj, provjerite je li aplikacija CounterFit pokrenuta te jesu li senzori vlage i temperature izrađeni na ispravnim pinovima.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) ili u mapi [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) mape.

😀 Uspješno ste objavili temperaturu kao telemetrijske podatke s uređaja.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->