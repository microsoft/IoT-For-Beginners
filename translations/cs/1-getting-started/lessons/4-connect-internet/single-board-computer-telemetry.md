# Ovládejte noční světlo přes internet – virtuální hardware IoT a Raspberry Pi

V této části lekce budete odesílat telemetrii s úrovněmi osvětlení z Raspberry Pi nebo virtuálního zařízení IoT do zprostředkovatele MQTT.

## Publikování telemetrie

Dalším krokem je vytvořit dokument JSON s telemetrií a odeslat ho zprostředkovateli MQTT.

### Úkol

Publikujte telemetrii do zprostředkovatele MQTT.

1. Otevřete projekt nočního světla ve VS Code.

1. Pokud používáte virtuální zařízení IoT, ujistěte se, že terminál spouští virtuální prostředí. Pokud používáte Raspberry Pi, virtuální prostředí používat nebudete.

1. Přidejte následující import na začátek `app.py` souboru:

    ```python
    import json
    ```

    Knihovna `json` se používá ke kódování telemetrie jako dokumentu JSON.

1. Přidejte následující za `client_name` deklaraci:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Hodnota `client_telemetry_topic` označuje téma MQTT, do kterého bude zařízení publikovat úrovně osvětlení.

1. Nahraďte obsah `while True:` smyčky na konci souboru následujícím kódem:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Tento kód zabalí úroveň osvětlení do dokumentu JSON a publikuje ho do zprostředkovatele MQTT. Poté program na chvíli uspí, aby snížil četnost odesílání zpráv.

1. Spusťte kód stejným způsobem jako kód z předchozí části úkolu. Pokud používáte virtuální zařízení IoT, ujistěte se, že je spuštěná aplikace CounterFit a že jsou světelný senzor a LED dioda vytvořeny na správných pinech.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Tento kód najdete ve složce [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) nebo ve složce [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Úspěšně jste odeslali telemetrii ze svého zařízení.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->