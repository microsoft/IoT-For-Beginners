# Ovládání relé – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT kromě senzoru vlhkosti půdy také relé a budete ho ovládat podle úrovně vlhkosti půdy.

## Virtuální hardware

Virtuální zařízení IoT bude používat simulované relé Grove. Díky tomu bude tato laboratorní úloha stejná jako při použití Raspberry Pi s fyzickým relé Grove.

U fyzického zařízení IoT by relé bylo normálně rozepnuté relé (což znamená, že výstupní obvod je otevřený neboli odpojený, pokud do relé není vyslán žádný signál). Takové relé zvládne výstupní obvody až do 250 V a 10 A.

### Přidání relé do CounterFit

Abyste mohli použít virtuální relé, musíte ho přidat do aplikace CounterFit

#### Úkol

Přidejte relé do aplikace CounterFit.

1. Otevřete `soil-moisture-sensor` projekt z předchozí lekce ve VS Code, pokud už není otevřený. Budete do tohoto projektu přidávat.

1. Ujistěte se, že webová aplikace CounterFit běží

1. Vytvořte relé:

    1. V poli *Vytvořit akční člen* v panelu *Akční členy* rozbalte pole *Typ akčního členu* a vyberte možnost *Relé*.

    1. Nastavte *Pin* na hodnotu *5*

    1. Vyberte tlačítko **Přidat** a vytvořte relé na pinu 5

    ![Nastavení relé](../../../../../translated_images/cs/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relé bude vytvořeno a zobrazí se v seznamu akčních členů.

    ![Vytvořené relé](../../../../../translated_images/cs/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programování relé

Aplikaci senzoru vlhkosti půdy lze nyní naprogramovat tak, aby používala virtuální relé.

### Úkol

Naprogramujte virtuální zařízení.

1. Otevřete `soil-moisture-sensor` projekt z předchozí lekce ve VS Code, pokud už není otevřený. Budete do tohoto projektu přidávat.

1. Přidejte následující kód do `app.py` souboru pod stávající importy:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Tento příkaz importuje `GroveRelay` z knihoven Grove Python shim pro komunikaci s virtuálním relé Grove.

1. Přidejte následující kód pod deklaraci třídy `ADC` a vytvořte instanci `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Vytvoří se tak relé, které používá pin **5**, , ke kterému jste relé připojili.

1. Chcete-li ověřit, že relé funguje, přidejte následující kód do `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kód zapne relé, počká 0,5 sekundy a potom ho vypne.

1. Spusťte aplikaci Python. Relé se každých 10 sekund zapne a vypne, přičemž mezi zapnutím a vypnutím uplyne půl sekundy. V aplikaci CounterFit uvidíte, jak se virtuální relé při zapnutí a vypnutí zavírá a otevírá.

    ![Zapínání a vypínání virtuálního relé](../../../../../images/virtual-relay-turn-on-off.gif)

## Ovládání relé podle vlhkosti půdy

Nyní, když relé funguje, lze ho ovládat podle naměřené vlhkosti půdy.

### Úkol

Ovládejte relé.

1. Odstraňte 3 řádky kódu, které jste přidali při testování relé. Nahraďte je následujícím kódem:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Tento kód kontroluje úroveň vlhkosti půdy naměřenou senzorem. Pokud je vyšší než 450, zapne relé; pokud klesne pod 450, vypne ho.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Spusťte aplikaci Python. Uvidíte, že se relé zapíná nebo vypíná podle úrovně vlhkosti půdy. Změňte nastavení *Hodnota* nebo *Náhodné* senzoru vlhkosti půdy a sledujte, jak se hodnota mění.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tento kód najdete ve složce [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Program, ve kterém váš virtuální senzor vlhkosti půdy ovládá relé, úspěšně funguje.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->