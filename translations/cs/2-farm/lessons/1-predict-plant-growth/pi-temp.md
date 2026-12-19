# Měření teploty – Raspberry Pi

V této části lekce přidáte k Raspberry Pi teplotní senzor.

## Hardware

Senzor, který budete používat, je [senzor vlhkosti a teploty DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), který kombinuje 2 senzory v jednom pouzdře. Je poměrně oblíbený; na trhu je řada senzorů kombinujících teplotu, vlhkost a někdy i atmosférický tlak. Součástí teplotního senzoru je termistor s negativním teplotním koeficientem (NTC) – termistor, jehož odpor se s rostoucí teplotou snižuje.

Jde o digitální senzor, takže má vestavěný ADC, který vytváří digitální signál s údaji o teplotě a vlhkosti, jež může mikrokontrolér číst.

### Připojení teplotního senzoru

Teplotní senzor Grove lze připojit k Raspberry Pi.

#### Úkol

Připojte teplotní senzor

![Teplotní senzor Grove](../../../../../translated_images/cs/grove-dht11.07f8eafceee17004.webp)

1. Zasuňte jeden konec kabelu Grove do konektoru na senzoru vlhkosti a teploty. Lze jej zasunout pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove k digitálnímu konektoru označenému **D5** na Grove Base HAT připojeném k Pi. Tento konektor je druhý zleva v řadě konektorů vedle pinů GPIO.

![Teplotní senzor Grove připojený ke konektoru A0](../../../../../translated_images/cs/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programování teplotního senzoru

Nyní lze zařízení naprogramovat tak, aby používalo připojený teplotní senzor.

### Úkol

Naprogramujte zařízení.

1. Zapněte Pi a počkejte, než se spustí

1. Spusťte VS Code přímo na Pi nebo se připojte pomocí rozšíření Remote SSH.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k nastavení a spuštění VS Code v lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V terminálu vytvořte novou složku v `pi` domovském adresáři uživatele s názvem `temperature-sensor`. V této složce vytvořte soubor s názvem `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Otevřete tuto složku ve VS Code

1. K použití senzoru teploty a vlhkosti je třeba nainstalovat další balíček Pip. V terminálu ve VS Code spusťte následující příkaz, kterým tento balíček Pip nainstalujete do Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Přidejte do souboru `app.py` následující kód, který naimportuje potřebné knihovny:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Příkaz `from seeed_dht import DHT` naimportuje `DHT` třídu senzoru pro práci s teplotním senzorem Grove z modulu `seeed_dht` .

1. Přidejte za výše uvedený kód následující kód a vytvořte instanci třídy, která spravuje teplotní senzor:

    ```python
    sensor = DHT("11", 5)
    ```

    Tím se deklaruje instance třídy `DHT` která spravuje senzor **D**igitální **H**lhosti a **T**eploty. První parametr určuje, že použitým senzorem je *DHT11* – knihovna, kterou používáte, podporuje i další varianty tohoto senzoru. Druhý parametr určuje, že je senzor připojen k digitálnímu portu `D5` na Grove Base HAT.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Za výše uvedený kód přidejte nekonečnou smyčku, která bude zjišťovat hodnotu teplotního senzoru a vypisovat ji do konzole:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Volání `sensor.read()` vrací n-tici s vlhkostí a teplotou. Potřebujete pouze hodnotu teploty, takže údaj o vlhkosti se ignoruje. Hodnota teploty se poté vypíše do konzole.

1. Na konec příkazu `loop` přidejte krátkou desetisekundovou prodlevu, protože teplotu není nutné kontrolovat nepřetržitě. Prodleva snižuje spotřebu energie zařízení.

    ```python
    time.sleep(10)
    ```

1. V terminálu VS Code spusťte svou aplikaci Python tímto příkazem:

    ```sh
    python3 app.py
    ```

    V konzoli by se měly zobrazovat hodnoty teploty. Zahřejte senzor, například na něj přitiskněte palec nebo na něj namiřte ventilátor, a sledujte, jak se hodnoty mění:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Tento kód najdete ve složce [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Program pro teplotní senzor úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->