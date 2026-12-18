# Upravljajte nočno lučko prek interneta – navidezna strojna oprema IoT in Raspberry Pi

Napravo IoT je treba programirati za komunikacijo z *test.mosquitto.org* prek MQTT, da pošilja telemetrijske vrednosti z odčitki svetlobnega senzorja in prejema ukaze za upravljanje LED.

V tem delu lekcije boste svoj Raspberry Pi ali navidezno napravo IoT povezali s posrednikom MQTT.

## Namestite paket odjemalca MQTT

Za komunikacijo s posrednikom MQTT morate namestiti knjižnico MQTT kot paket pip na svojem Pi-ju ali v navideznem okolju, če uporabljate navidezno napravo.

### Naloga

Namestite paket pip

1. Odprite projekt nočne lučke v VS Code.

1. Če uporabljate navidezno napravo IoT, se prepričajte, da terminal uporablja navidezno okolje. Če uporabljate Raspberry Pi, navideznega okolja ne boste uporabljali.

1. Za namestitev paketa MQTT pip zaženite naslednji ukaz:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programirajte napravo

Naprava je pripravljena za programiranje.

### Naloga

Napišite kodo naprave.

1. Na vrh datoteke `app.py` dodajte naslednji uvoz:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Knjižnica `paho.mqtt.client` vaši aplikaciji omogoča komunikacijo prek MQTT.

1. Za definicijami svetlobnega senzorja in LED dodajte naslednjo kodo:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Zamenjajte `<ID>` z enoličnim ID-jem, ki bo uporabljen kot ime odjemalca te naprave in pozneje za teme, ki jih ta naprava objavlja in na katere se naroča. Posrednik *test.mosquitto.org* je javen in ga uporablja veliko ljudi, vključno z drugimi učenci, ki opravljajo to nalogo. Enolično ime odjemalca MQTT in enolična imena tem zagotavljajo, da vaša koda ne bo prišla v spor s kodo drugih. Ta ID boste potrebovali tudi pri izdelavi strežniške kode pozneje v tej nalogi.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Pod to novo kodo dodajte naslednjo kodo, da ustvarite objekt odjemalca MQTT in ga povežete s posrednikom MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ta koda ustvari objekt odjemalca z uporabo Pahovega API-ja za povratne klice različice 2, pri čemer je vrednost `client_id` nastavljena na vaše enolično ime odjemalca. Poveže se z javnim posrednikom MQTT in zažene obdelovalno zanko v niti v ozadju, ki posluša sporočila na vseh naročenih temah. Paho 2 zahteva Python 3.7 ali novejšo različico; uporabite trenutno podprto različico Pythona.

1. Kodo zaženite enako kot kodo iz prejšnjega dela naloge. Če uporabljate navidezno napravo IoT, preverite, ali se izvaja aplikacija CounterFit in ali sta bila svetlobni senzor in LED ustvarjena na ustreznih priključkih.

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