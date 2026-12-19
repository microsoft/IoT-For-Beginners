# Publikování teploty – virtuální hardware IoT a Raspberry Pi

V této části lekce zveřejníte hodnoty teploty naměřené zařízením Raspberry Pi nebo virtuálním zařízením IoT prostřednictvím MQTT, aby je bylo možné později použít k výpočtu GDD.

## Publikování teploty

Jakmile je teplota načtena, lze ji zveřejnit prostřednictvím MQTT do nějakého „serverového“ kódu, který hodnoty načte a uloží, aby byly připravené k použití při výpočtu GDD.

### Úkol – zveřejnění teploty

Naprogramujte zařízení tak, aby zveřejňovalo údaje o teplotě.

1. Otevřete `temperature-sensor` projekt aplikace, pokud už není otevřený

1. Zopakujte postup, který jste použili v lekci 4 při připojení k MQTT a odesílání telemetrie. Použijete stejný veřejný broker Mosquitto.

    Postup je následující:

    - Přidejte balíček pip MQTT
    - Přidejte kód pro připojení k brokeru MQTT
    - Přidejte kód pro zveřejňování telemetrie

    > ⚠️ V případě potřeby se podívejte na [pokyny k připojení k MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) a na [pokyny k odesílání telemetrie](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) z lekce 4.

1. Zkontrolujte, zda `client_name` odpovídá názvu tohoto projektu:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. V telemetrii místo hodnoty osvětlení odešlete hodnotu teploty načtenou ze senzoru DHT ve vlastnosti dokumentu JSON nazvané `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Hodnotu teploty není třeba načítat příliš často – za krátkou dobu se příliš nezmění, proto nastavte `time.sleep` na 10 minut:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funkce `sleep` přijímá čas v sekundách, takže pro snazší čtení se hodnota předává jako výsledek výpočtu. Minuta má 60 s, takže 10 × (60 s v minutě) dává prodlevu 10 minut.

1. Spusťte kód stejným způsobem jako kód z předchozí části úkolu. Pokud používáte virtuální zařízení IoT, ujistěte se, že je spuštěná aplikace CounterFit a že byly vytvořeny senzory vlhkosti a teploty na správných pinech.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Tento kód najdete ve složce [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) nebo ve složce [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Úspěšně jste zveřejnili teplotu ze svého zařízení jako telemetrii.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->