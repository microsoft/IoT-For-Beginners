# Upravljajte noćnom svjetiljkom putem interneta – virtualni IoT hardver i Raspberry Pi

IoT uređaj mora biti programiran za komunikaciju s *test.mosquitto.org* putem MQTT-a, za slanje telemetrijskih vrijednosti s očitanjem svjetlosnog senzora i primanje naredbi za upravljanje LED-icom.

U ovom ćete dijelu lekcije povezati svoj Raspberry Pi ili virtualni IoT uređaj s MQTT posrednikom.

## Instalirajte paket MQTT klijenta

Za komunikaciju s MQTT posrednikom morate instalirati Pythonov paket pip biblioteke MQTT-a na svoj Pi ili u virtualno okruženje ako upotrebljavate virtualni uređaj.

### Zadatak

Instalirajte paket pip

1. Otvorite projekt noćne svjetiljke u VS Codeu.

1. Ako upotrebljavate virtualni IoT uređaj, provjerite je li terminal pokrenut u virtualnom okruženju. Ako upotrebljavate Raspberry Pi, nećete upotrebljavati virtualno okruženje.

1. Pokrenite sljedeću naredbu da biste instalirali MQTT paket pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programirajte uređaj

Uređaj je spreman za programiranje.

### Zadatak

Napišite kod uređaja.

1. Dodajte sljedeći import na vrh `app.py` datoteke:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteka `paho.mqtt.client` omogućuje vašoj aplikaciji komunikaciju putem MQTT-a.

1. Dodajte sljedeći kod nakon definicija svjetlosnog senzora i LED-ice:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Zamijenite `<ID>` jedinstvenim ID-om koji će se upotrebljavati kao naziv klijenta ovog uređaja, a kasnije i za teme koje ovaj uređaj objavljuje i na koje se pretplaćuje. Broker *test.mosquitto.org* je javan i upotrebljavaju ga mnogi ljudi, uključujući i druge učenike koji rade na ovom zadatku. Jedinstven naziv MQTT klijenta i jedinstveni nazivi tema osiguravaju da vaš kod neće doći u sukob s kodom drugih korisnika. Taj će vam ID trebati i pri izradi koda poslužitelja kasnije u ovom zadatku.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Dodajte sljedeći kod ispod ovog novog koda da biste stvorili objekt MQTT klijenta i povezali se s MQTT posrednikom:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ovaj kôd stvara objekt klijenta pomoću Pahove verzije 2 API-ja za povratne pozive, pri čemu je `client_id` postavljen na vaš jedinstveni naziv klijenta. Povezuje se s javnim MQTT posrednikom i pokreće petlju obrade koja se izvodi u pozadinskoj niti i osluškuje poruke na svim temama na koje je klijent pretplaćen. Za Paho 2 potreban je Python 3.7 ili noviji; upotrebljavajte trenutačno podržanu verziju Pythona.

1. Pokrenite kôd na isti način kao što ste pokrenuli kôd iz prethodnog dijela zadatka. Ako upotrebljavate virtualni IoT uređaj, provjerite je li aplikacija CounterFit pokrenuta te jesu li svjetlosni senzor i LED-ica izrađeni na ispravnim pinovima.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Ovaj kôd možete pronaći u mapi [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ili u mapi [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Uspješno ste povezali uređaj s MQTT posrednikom.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->