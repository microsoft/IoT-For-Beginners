# Ovládejte své noční světlo přes internet – virtuální hardware IoT a Raspberry Pi

Zařízení IoT je třeba naprogramovat tak, aby komunikovalo s *test.mosquitto.org* pomocí MQTT k odesílání telemetrických hodnot s údaji o naměřené hodnotě světelného senzoru a k přijímání příkazů pro ovládání LED.

V této části lekce připojíte Raspberry Pi nebo virtuální zařízení IoT k brokeru MQTT.

## Nainstalujte balíček klienta MQTT

Abyste mohli komunikovat s brokerem MQTT, je třeba nainstalovat knihovnu MQTT jako balíček pip buď na Raspberry Pi, nebo ve virtuálním prostředí, pokud používáte virtuální zařízení.

### Úkol

Nainstalujte balíček pip

1. Otevřete projekt nočního světla ve VS Code.

1. Pokud používáte virtuální zařízení IoT, ujistěte se, že je v terminálu spuštěné virtuální prostředí. Pokud používáte Raspberry Pi, virtuální prostředí používat nebudete.

1. Balíček MQTT pip nainstalujete spuštěním následujícího příkazu:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Naprogramujte zařízení

Zařízení je připraveno k naprogramování.

### Úkol

Napište kód zařízení.

1. Na začátek souboru přidejte následující import `app.py` souboru:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Knihovna `paho.mqtt.client` umožňuje vaší aplikaci komunikovat přes MQTT.

1. Za definice světelného senzoru a LED přidejte následující kód:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Nahraďte `<ID>` jedinečným ID, které bude použito jako název tohoto klienta zařízení a později také pro témata, která toto zařízení publikuje a odebírá. Broker *test.mosquitto.org* je veřejný a používá ho mnoho lidí, včetně dalších studentů, kteří plní toto zadání. Jedinečný název klienta MQTT a názvy témat zajistí, že váš kód nebude kolidovat s kódem nikoho jiného. Toto ID budete potřebovat také při pozdějším vytváření kódu serveru v rámci tohoto zadání.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Pod tento nový kód přidejte následující kód, který vytvoří objekt klienta MQTT a připojí ho k brokeru MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Tento kód vytvoří objekt klienta pomocí rozhraní zpětných volání verze 2 knihovny Paho, s parametrem `client_id` nastaveným na váš jedinečný název klienta. Připojí se k veřejnému brokeru MQTT a spustí smyčku zpracování, která běží ve vlákně na pozadí a naslouchá zprávám na všech odebíraných tématech. Paho 2 vyžaduje Python 3.7 nebo novější; používejte aktuálně podporovanou verzi Pythonu.

1. Spusťte kód stejně jako kód z předchozí části zadání. Pokud používáte virtuální zařízení IoT, ujistěte se, že je spuštěná aplikace CounterFit a že světelný senzor a LED byly vytvořeny na správných pinech.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Tento kód najdete ve složce [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) nebo ve složce [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) složce.

😀 Úspěšně jste připojili zařízení k brokeru MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->