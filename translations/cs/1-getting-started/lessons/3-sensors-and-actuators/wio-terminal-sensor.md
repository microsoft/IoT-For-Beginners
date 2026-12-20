# Přidání senzoru – Wio Terminal

V této části lekce použijete světelný senzor zařízení Wio Terminal.

## Hardware

Senzorem pro tuto lekci je **světelný senzor** který využívá [fotodiodu](https://wikipedia.org/wiki/Photodiode) k přeměně světla na elektrický signál. Tento analogový senzor odesílá celočíselnou hodnotu od 0 do 1 023, která udává relativní množství světla a neodpovídá žádné standardní měrné jednotce, jako je [lux](https://wikipedia.org/wiki/Lux).

Světelný senzor je zabudovaný do zařízení Wio Terminal a je viditelný skrz průhledné plastové okénko na zadní straně.

![Světelný senzor na zadní straně zařízení Wio Terminal](../../../../../translated_images/cs/wio-light-sensor.b1f529f3c95f5165.webp)

## Programování světelného senzoru

Zařízení lze nyní naprogramovat tak, aby používalo vestavěný světelný senzor.

### Úkol

Naprogramujte zařízení.

1. Otevřete ve VS Code projekt nočního světla, který jste vytvořili v předchozí části tohoto zadání

1. Přidejte následující řádek na konec `setup` funkce:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Tento řádek nakonfiguruje piny používané ke komunikaci se senzorem.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Odstraňte obsah `loop` funkce.

1. Přidejte následující kód do nyní prázdné `loop` funkce.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Tento kód načte analogovou hodnotu z `WIO_LIGHT` pinu. Načte hodnotu od 0 do 1 023 z vestavěného světelného senzoru. Tato hodnota se pak odešle do sériového portu, abyste si ji mohli přečíst v sériovém monitoru, když tento kód běží. `Serial.print` vypíše text bez odřádkování na konci, takže každý řádek začne hodnotou `Light value:` a skončí skutečnou hodnotou světla.

1. Na konec přidejte krátké zpoždění v délce jedné sekundy (1 000 ms) na konci `loop` protože úroveň světla není třeba kontrolovat nepřetržitě. Zpoždění snižuje spotřebu energie zařízení.

    ```cpp
    delay(1000);
    ```

1. Znovu připojte zařízení Wio Terminal k počítači a nahrajte nový kód stejně jako předtím.

1. Připojte sériový monitor. Hodnoty světla se budou vypisovat do terminálu. Zakryjte a odkryjte světelný senzor na zadní straně zařízení Wio Terminal a hodnoty se změní.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> Tento kód najdete v [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) složce.

😀 Přidání senzoru do programu nočního světla se podařilo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->