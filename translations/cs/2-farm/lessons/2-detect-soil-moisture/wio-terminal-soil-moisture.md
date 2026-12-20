# Měření vlhkosti půdy – Wio Terminal

V této části lekce připojíte ke svému zařízení Wio Terminal kapacitní senzor vlhkosti půdy a budete z něj číst hodnoty.

## Hardware

Zařízení Wio Terminal potřebuje kapacitní senzor vlhkosti půdy.

Použijete senzor [Kapacitní senzor vlhkosti půdy](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), který měří vlhkost půdy detekcí její kapacity, což je vlastnost, která se mění s vlhkostí půdy. S rostoucí vlhkostí půdy napětí klesá.

Jde o analogový senzor, takže se připojuje k analogovým pinům zařízení Wio Terminal, kde vestavěný ADC převádí naměřenou hodnotu na číslo od 0 do 1 023.

### Připojení senzoru vlhkosti půdy

analogový/digitální port zařízení Wio Terminal.

#### Úkol – připojení senzoru vlhkosti půdy

Připojte senzor vlhkosti půdy.

![Senzor vlhkosti půdy Grove](../../../../../translated_images/cs/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Jeden konec kabelu Grove zapojte do konektoru na senzoru vlhkosti půdy. Lze jej zapojit pouze jedním směrem.

1. Když je zařízení Wio Terminal odpojené od počítače i jiného zdroje napájení, připojte druhý konec kabelu Grove do pravého konektoru Grove na zařízení Wio Terminal při pohledu na obrazovku. Jde o konektor nejdále od tlačítka napájení.

![Senzor vlhkosti půdy Grove připojený k pravému konektoru](../../../../../translated_images/cs/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Zapíchněte senzor vlhkosti půdy do zeminy. Je na něm vyznačena „nejvyšší poloha“ – bílá čára napříč senzorem. Zapíchněte senzor až po tuto čáru, ale ne za ni.

![Senzor vlhkosti půdy Grove v zemině](../../../../../translated_images/cs/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Nyní můžete zařízení Wio Terminal připojit k počítači.

## Programování senzoru vlhkosti půdy

Nyní můžete zařízení Wio Terminal naprogramovat tak, aby používalo připojený senzor vlhkosti půdy.

### Úkol – naprogramování senzoru vlhkosti půdy

Naprogramujte zařízení.

1. Vytvořte zcela nový projekt Wio Terminal pomocí PlatformIO. Pojmenujte tento projekt `soil-moisture-sensor`. Přidejte kód do `setup` funkce a nakonfigurujte sériový port.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření projektu PlatformIO v projektu 1, lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Pro tento senzor neexistuje knihovna. Místo toho můžete číst hodnoty z analogového pinu pomocí vestavěné funkce Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funkce. Nejprve nakonfigurujte analogový pin jako vstup, aby z něj bylo možné číst hodnoty. Přidejte následující kód do `setup` funkce.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Tím se nastaví `A0` pin, kombinovaný analogový/digitální pin, jako vstupní pin, ze kterého lze číst napětí.

1. Přidejte následující kód do `loop` funkce, která načte napětí z tohoto pinu:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Pod tento kód přidejte následující kód, který vypíše hodnotu na sériový port:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Nakonec přidejte na konec prodlevu 10 sekund:

    ```cpp
    delay(10000);
    ```

1. Sestavte kód a nahrajte jej do zařízení Wio Terminal.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření projektu PlatformIO v projektu 1, lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po nahrání můžete vlhkost půdy sledovat pomocí sériového monitoru. Přidejte do půdy trochu vody nebo vyjměte senzor ze zeminy a sledujte, jak se hodnota mění.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    V ukázkovém výstupu výše vidíte, že při přidávání vody napětí klesá.

> 💁 Tento kód najdete ve složce [kód/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Program senzoru vlhkosti půdy úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->