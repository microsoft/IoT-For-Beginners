# Ovládání relé – Raspberry Pi

V této části lekce přidáte k Raspberry Pi kromě senzoru vlhkosti půdy také relé a budete ho ovládat podle úrovně vlhkosti půdy.

## Hardware

Raspberry Pi potřebuje relé.

Použijete relé [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), což je normálně rozepnuté relé (to znamená, že výstupní obvod je rozpojený neboli odpojený, když do relé není vysílán žádný signál) , které zvládne výstupní obvody až do 250 V a 10 A.

Jde o digitální akční člen, který se proto připojuje k digitálnímu pinu Grove Base Hat.

### Připojení relé

Relé Grove lze připojit k Raspberry Pi.

#### Úkol

Připojte relé.

![Relé Grove](../../../../../translated_images/cs/grove-relay.d426958ca210fbd0.webp)

1. Jeden konec kabelu Grove zapojte do konektoru na relé. Lze ho zapojit pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove k digitálnímu konektoru označenému **D5** na Grove Base Hat připojeném k Pi. Tento konektor je druhý zleva v řadě konektorů vedle pinů GPIO. Senzor vlhkosti půdy nechte připojený ke konektoru **A0** .

![Relé Grove připojené ke konektoru D5 a senzor vlhkosti půdy připojený ke konektoru A0](../../../../../translated_images/cs/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Zapíchněte senzor vlhkosti půdy do půdy, pokud jste to neudělali už v předchozí lekci.

## Programování relé

Nyní lze Raspberry Pi naprogramovat tak, aby používalo připojené relé.

### Úkol

Naprogramujte zařízení.

1. Zapněte Pi a počkejte, až se spustí

1. Otevřete `soil-moisture-sensor` projekt z minulé lekce ve VS Code, pokud ještě není otevřený. Budete tento projekt rozšiřovat.

1. Přidejte následující kód do souboru `app.py` níže pod stávající importy:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Tento příkaz importuje `GroveRelay` z knihoven Grove pro Python, aby bylo možné pracovat s relé Grove.

1. Přidejte následující kód pod deklaraci třídy `ADC` a vytvořte instanci `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Tím se vytvoří relé pomocí pinu **D5**, , digitálního pinu, ke kterému jste relé připojili.

1. Chcete-li ověřit, že relé funguje, přidejte do smyčky `while True:` následující kód:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kód zapne relé, počká 0,5 sekundy a potom relé vypne.

1. Spusťte aplikaci Python. Relé se bude každých 10 sekund zapínat a vypínat; mezi zapnutím a vypnutím bude půlsekundová prodleva. Uslyšíte, jak relé cvakne při zapnutí a potom při vypnutí. Když je relé zapnuté, rozsvítí se LED dioda na desce Grove; po vypnutí relé zhasne.

    ![Zapínání a vypínání relé](../../../../../images/relay-turn-on-off.gif)

## Ovládání relé podle vlhkosti půdy

Nyní, když relé funguje, lze ho ovládat podle naměřené vlhkosti půdy.

### Úkol

Ovládejte relé.

1. Odstraňte 3 řádky kódu, které jste přidali pro otestování relé. Nahraďte je následujícím kódem:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Tento kód zjišťuje úroveň vlhkosti půdy pomocí senzoru vlhkosti půdy. Pokud je vyšší než 450, zapne relé; vypne ho, až klesne pod 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Spusťte aplikaci Python. Uvidíte, že se relé zapíná nebo vypíná podle úrovně vlhkosti půdy. Vyzkoušejte to v suché půdě a potom přidejte vodu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tento kód najdete ve složce [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Program, ve kterém senzor vlhkosti půdy ovládá relé, úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->