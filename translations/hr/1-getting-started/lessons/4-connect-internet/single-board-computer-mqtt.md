# Upravljajte noćnim svjetlom putem interneta – virtualni IoT hardver i Raspberry Pi

IoT uređaj treba programirati kako bi komunicirao s *test.mosquitto.org* putem MQTT-a za slanje telemetrijskih vrijednosti s očitanjem senzora svjetla i primanje naredbi za upravljanje LED-om.

U ovom ćete dijelu lekcije povezati Raspberry Pi ili virtualni IoT uređaj s MQTT brokerom.

## Instalirajte paket MQTT klijenta

Za komunikaciju s MQTT brokerom trebate instalirati pip paket s MQTT bibliotekom na Raspberry Pi ili u virtualno okruženje ako upotrebljavate virtualni uređaj.

### Zadatak

Instalirajte pip paket

1. Otvorite projekt noćnog svjetla u VS Codeu.

1. Ako upotrebljavate virtualni IoT uređaj, provjerite je li terminal pokrenut u virtualnom okruženju. Ako upotrebljavate Raspberry Pi, nećete koristiti virtualno okruženje.

1. Pokrenite sljedeću naredbu da biste instalirali MQTT pip paket:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programirajte uređaj

Uređaj je spreman za programiranje.

### Zadatak

Napišite kôd za uređaj.

1. Dodajte sljedeći uvoz na početak `app.py` datoteke:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteka `paho.mqtt.client` omogućuje vašoj aplikaciji komunikaciju putem MQTT-a.

1. Dodajte sljedeći kôd nakon definicija senzora svjetla i LED-a:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Zamijenite `<ID>` jedinstvenim ID-jem koji će se koristiti kao naziv klijenta ovog uređaja, a kasnije i za teme koje ovaj uređaj objavljuje i na koje se pretplaćuje. Broker *test.mosquitto.org* je javan i njime se koriste mnogi ljudi, uključujući i druge polaznike koji rade na ovom zadatku. Jedinstveni nazivi MQTT klijenta i tema osiguravaju da se vaš kôd neće sukobiti s tuđim. Taj će vam ID trebati i prilikom izrade koda poslužitelja kasnije u ovom zadatku.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Dodajte sljedeći kôd ispod tog novog koda da biste stvorili objekt MQTT klijenta i povezali se s MQTT brokerom:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ovaj kôd stvara objekt klijenta pomoću Pahoova API-ja za povratne pozive verzije 2, pri čemu je `client_id` postavljen na vaš jedinstveni naziv klijenta. Povezuje se s javnim MQTT brokerom i pokreće petlju obrade koja se izvršava u pozadinskoj dretvi i osluškuje poruke na svim pretplaćenim temama. Za Paho 2 potreban je Python 3.7 ili noviji; upotrebljavajte trenutačno podržanu verziju Pythona.

1. Pokrenite kôd na isti način kao i kôd iz prethodnog dijela zadatka. Ako upotrebljavate virtualni IoT uređaj, provjerite je li aplikacija CounterFit pokrenuta te jesu li senzor svjetla i LED izrađeni na ispravnim pinovima.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Ovaj kôd možete pronaći u mapi [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ili u mapi [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Uspješno ste povezali uređaj s MQTT brokerom.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->