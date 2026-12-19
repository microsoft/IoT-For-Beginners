# Upravljajte nočno lučko prek interneta – navidezna strojna oprema IoT in Raspberry Pi

Napravo IoT je treba sprogramirati za komunikacijo z *test.mosquitto.org* prek MQTT-ja za pošiljanje telemetrijskih vrednosti z odčitkom svetlobnega senzorja in prejemanje ukazov za upravljanje LED-diode.

V tem delu lekcije boste Raspberry Pi ali navidezno napravo IoT povezali s posrednikom MQTT.

## Namestite paket odjemalca MQTT

Za komunikacijo s posrednikom MQTT morate namestiti knjižnico MQTT kot paket pip na svoj Pi ali v navidezno okolje, če uporabljate navidezno napravo.

### Naloga

Namestite paket pip

1. V VS Code odprite projekt nočne lučke.

1. Če uporabljate navidezno napravo IoT, se prepričajte, da se terminal izvaja v navideznem okolju. Če uporabljate Raspberry Pi, navideznega okolja ne boste uporabljali.

1. Za namestitev paketa MQTT pip zaženite naslednji ukaz:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Sprogramirajte napravo

Naprava je pripravljena za programiranje.

### Naloga

Napišite kodo naprave.

1. Na vrh datoteke dodajte naslednji uvoz `app.py` datoteke:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Knjižnica `paho.mqtt.client` vaši aplikaciji omogoča komunikacijo prek MQTT-ja.

1. Za definicijama svetlobnega senzorja in LED-diode dodajte naslednjo kodo:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Zamenjajte `<ID>` z enoličnim ID-jem, ki bo uporabljen kot ime odjemalca te naprave in pozneje tudi za teme, na katere ta naprava objavlja sporočila in se nanje naroča. Posrednik *test.mosquitto.org* je javen in ga uporablja veliko ljudi, vključno z drugimi učenci, ki opravljajo to nalogo. Enolično ime odjemalca MQTT in enolična imena tem zagotavljajo, da vaša koda ne bo v sporu s kodo drugih. Ta ID boste potrebovali tudi pri ustvarjanju strežniške kode pozneje v tej nalogi.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Pod to novo kodo dodajte naslednjo kodo, da ustvarite objekt odjemalca MQTT in se povežete s posrednikom MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ta koda ustvari objekt odjemalca z uporabo Pahovega API-ja za povratne klice različice 2, pri čemer je `client_id` nastavljen na vaše enolično ime odjemalca. Poveže se z javnim posrednikom MQTT in zažene zanko za obdelavo, ki se izvaja v niti v ozadju ter posluša sporočila na vseh naročenih temah. Paho 2 zahteva Python 3.7 ali novejšo različico; uporabite trenutno podprto različico Pythona.

1. Kodo zaženite enako kot kodo iz prejšnjega dela naloge. Če uporabljate navidezno napravo IoT, se prepričajte, da se izvaja aplikacija CounterFit ter da sta bila svetlobni senzor in LED-dioda ustvarjena na pravilnih nožicah.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 To kodo najdete v mapi [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ali v mapi [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Napravo ste uspešno povezali s posrednikom MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->