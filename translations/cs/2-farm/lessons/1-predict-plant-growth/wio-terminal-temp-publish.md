# Publikování teploty – Wio Terminal

V této části lekce budete přes MQTT publikovat hodnoty teploty naměřené zařízením Wio Terminal, aby je bylo možné později použít k výpočtu GDD.

## Publikování teploty

Jakmile je teplota načtena, lze ji publikovat přes MQTT do nějakého kódu „serveru“, který hodnoty načte a uloží, aby byly připravené k použití při výpočtu GDD. Mikrokontroléry ve výchozím nastavení nezískávají čas z internetu ani jej nesledují pomocí hodin reálného času. Zařízení je třeba naprogramovat, aby to dělalo, pokud má potřebný hardware.

Abychom tuto lekci zjednodušili, čas se nebude odesílat spolu s daty ze senzoru. Kód serveru jej místo toho může přidat později, až zprávy přijme.

### Úkol

Naprogramujte zařízení tak, aby publikovalo údaje o teplotě.

1. Otevřete `temperature-sensor` projekt Wio Terminal

1. Zopakujte kroky z lekce 4, ve které jste se připojili k MQTT a odesílali telemetrii. Budete používat stejný veřejný broker Mosquitto.

    Postup je následující:

    - Přidejte knihovny Seeed WiFi a MQTT do `.ini` souboru
    - Přidejte konfigurační soubor a kód pro připojení k WiFi
    - Přidejte kód pro připojení k brokeru MQTT
    - Přidejte kód pro publikování telemetrie

    > ⚠️ V případě potřeby se podívejte na [pokyny k připojení k MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) a na [pokyny k odesílání telemetrie](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) z lekce 4.

1. Ujistěte se, že `CLIENT_NAME` v `config.h` hlavičkovém souboru odpovídá tomuto projektu:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Namísto hodnoty osvětlení odešlete v rámci telemetrie hodnotu teploty načtenou ze senzoru DHT jako vlastnost dokumentu JSON s názvem `temperature` změnou funkce `loop` v `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. nastavte `delay` ve `loop` funkci interval na 10 minut:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funkce `delay` přijímá čas v milisekundách. Aby se hodnota snadněji četla, předává se jako výsledek výpočtu. Jedna sekunda má 1 000 ms, minuta 60 s, takže 10 × (60 s v minutě) × (1 000 ms v sekundě) dává prodlevu 10 minut.

1. Nahrajte tento program do zařízení Wio Terminal a pomocí sériového monitoru sledujte odesílání teploty do brokeru MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Tento kód najdete ve složce [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Úspěšně jste ze svého zařízení publikovali teplotu jako telemetrii.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->