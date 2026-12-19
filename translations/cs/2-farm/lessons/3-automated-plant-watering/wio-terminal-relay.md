# Ovládání relé – Wio Terminal

V této části lekce přidáte k zařízení Wio Terminal kromě senzoru vlhkosti půdy také relé a budete ho ovládat podle úrovně vlhkosti půdy.

## Hardware

K zařízení Wio Terminal potřebujete relé.

Použijete [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), což je relé s normálně rozepnutými kontakty (– to znamená, že výstupní obvod je otevřený neboli odpojený, pokud do relé není vysílán žádný signál) a zvládne výstupní obvody až do 250 V a 10 A.

Jde o digitální akční člen, který se připojuje k digitálním pinům zařízení Wio Terminal. Kombinovaný analogový/digitální port už používá senzor vlhkosti půdy, proto se relé připojí k druhému portu, který kombinuje rozhraní I<sub>2</sub>C a digitální port.

### Připojení relé

Relé Grove lze připojit k digitálnímu portu zařízení Wio Terminal.

#### Úkol

Připojte relé.

![Relé Grove](../../../../../translated_images/cs/grove-relay.d426958ca210fbd0.webp)

1. Zasuňte jeden konec kabelu Grove do konektoru na relé. Lze ho zasunout pouze jedním směrem.

1. Odpojte zařízení Wio Terminal od počítače nebo jiného zdroje napájení a připojte druhý konec kabelu Grove do levého konektoru Grove na zařízení Wio Terminal, když se díváte na obrazovku. Senzor vlhkosti půdy ponechte připojený k pravému konektoru.

![Relé Grove připojené k levému konektoru a senzor vlhkosti půdy připojený k pravému konektoru](../../../../../translated_images/cs/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Zapíchněte senzor vlhkosti půdy do zeminy, pokud jste to neudělali už v předchozí lekci.

## Programování relé

Nyní lze zařízení Wio Terminal naprogramovat tak, aby používalo připojené relé.

### Úkol

Naprogramujte zařízení.

1. Otevřete `soil-moisture-sensor` projekt z předchozí lekce ve VS Code, pokud už není otevřený. Budete ho dále upravovat.

2. Pro tento akční člen není k dispozici knihovna – jde o digitální akční člen ovládaný signálem vysoké nebo nízké úrovně. Chcete-li ho zapnout, vyšlete na pin signál vysoké úrovně (3,3 V), a chcete-li ho vypnout, vyšlete signál nízké úrovně (0 V). Můžete to provést pomocí vestavěné funkce Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Začněte přidáním následujícího kódu na konec `setup` funkce pro nastavení kombinovaného portu I<sub>2</sub>C/a digitálního portu jako výstupního pinu, který bude vysílat napětí do relé:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` je číslo portu kombinovaného portu I<sub>2</sub>C/a digitálního portu.

1. Chcete-li ověřit, že relé funguje, přidejte následující kód do `loop` funkce, pod poslední `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kód vyšle na pin připojený k relé signál vysoké úrovně, čímž relé zapne, počká 500 ms (půl sekundy)a poté vyšle signál nízké úrovně, kterým relé vypne.

1. Sestavte kód a nahrajte ho do zařízení Wio Terminal.

1. Po nahrání se bude relé každých 10 sekund zapínat a vypínat, přičemž mezi zapnutím a vypnutím bude půlsekundová prodleva. Uslyšíte, jak relé cvakne při zapnutí a poté při vypnutí. Když je relé zapnuté, rozsvítí se LED na desce Grove; po vypnutí relé zhasne.

    ![Zapínání a vypínání relé](../../../../../images/relay-turn-on-off.gif)

## Ovládání relé podle vlhkosti půdy

Nyní, když relé funguje, lze ho ovládat podle hodnot naměřených senzorem vlhkosti půdy.

### Úkol

Ovládejte relé.

1. Odstraňte 3 řádky kódu, které jste přidali pro otestování relé. Nahraďte je následujícím kódem:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Tento kód kontroluje úroveň vlhkosti půdy naměřenou senzorem. Pokud je vyšší než 450, zapne relé; jakmile klesne pod 450, relé vypne.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Sestavte kód a nahrajte ho do zařízení Wio Terminal.

1. Sledujte zařízení prostřednictvím sériového monitoru. Uvidíte, jak se relé zapíná nebo vypíná podle úrovně vlhkosti půdy. Vyzkoušejte to v suché zemině a potom přidejte vodu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tento kód najdete ve složce [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Váš program, který pomocí senzoru vlhkosti půdy ovládá relé, úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->