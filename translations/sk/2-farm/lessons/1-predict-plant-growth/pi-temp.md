# Meranie teploty – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi snímač teploty.

## Hardvér

Snímač, ktorý použijete, je [snímač vlhkosti a teploty DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ktorý kombinuje 2 snímače v jednom puzdre. Je pomerne rozšírený; existuje množstvo komerčne dostupných snímačov, ktoré kombinujú teplotu, vlhkosť a niekedy aj atmosférický tlak. Súčasťou snímača teploty je termistor so záporným teplotným koeficientom (NTC) , ktorého odpor klesá so zvyšujúcou sa teplotou.

Ide o digitálny snímač, takže má zabudovaný prevodník ADC, ktorý vytvára digitálny signál s údajmi o teplote a vlhkosti, ktoré dokáže mikrokontrolér čítať.

### Pripojte snímač teploty

Snímač teploty Grove možno pripojiť k Raspberry Pi.

#### Úloha

Pripojte snímač teploty

![Snímač teploty Grove](../../../../../translated_images/sk/grove-dht11.07f8eafceee17004.webp)

1. Zasuňte jeden koniec kábla Grove do konektora na snímači vlhkosti a teploty. Dá sa zasunúť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k digitálnemu konektoru označenému **D5** na rozširujúcej doske Grove Base pripojenej k Pi. Tento konektor je druhý zľava v rade konektorov vedľa pinov GPIO.

![Snímač teploty Grove pripojený ku konektoru A0](../../../../../translated_images/sk/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Naprogramujte snímač teploty

Teraz môžete zariadenie naprogramovať tak, aby používalo pripojený snímač teploty.

### Úloha

Naprogramujte zariadenie.

1. Zapnite Pi a počkajte, kým sa spustí

1. Spustite VS Code priamo na Pi alebo sa pripojte pomocou rozšírenia Remote SSH.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na nastavenie a spustenie VS Code v lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V termináli vytvorte nový priečinok v `pi` domovskom adresári používateľa s názvom `temperature-sensor`. V tomto priečinku vytvorte súbor s názvom `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Otvorte tento priečinok vo VS Code

1. Ak chcete používať snímač teploty a vlhkosti, treba nainštalovať ďalší balík Pip. V termináli vo VS Code spustite nasledujúci príkaz, ktorým tento balík Pip nainštalujete do Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Pridajte do súboru `app.py` nasledujúci kód na import potrebných knižníc:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Príkaz `from seeed_dht import DHT` importuje `DHT` triedu snímača na komunikáciu so snímačom teploty Grove z modulu `seeed_dht` .

1. Pridajte za vyššie uvedený kód nasledujúci kód na vytvorenie inštancie triedy, ktorá spravuje snímač teploty:

    ```python
    sensor = DHT("11", 5)
    ```

    Týmto sa deklaruje inštancia triedy `DHT` ktorá spravuje **D**igitálny snímač **V**lhkosti a **T**eploty. Prvý parameter určuje, že používaným snímačom je *DHT11* . Knižnica, ktorú používate, podporuje aj ďalšie varianty tohto snímača. Druhý parameter určuje, že snímač je pripojený k digitálnemu portu `D5` na rozširujúcej doske Grove Base.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Za vyššie uvedený kód pridajte nekonečnú slučku, ktorá bude zisťovať hodnotu zo snímača teploty a vypisovať ju do konzoly:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Volanie `sensor.read()` vracia n-ticu s hodnotami vlhkosti a teploty. Potrebujete iba hodnotu teploty, preto sa hodnota vlhkosti ignoruje. Potom sa hodnota teploty vypíše do konzoly.

1. Na koniec príkazu `loop` pridajte krátke desaťsekundové pozastavenie, pretože teplotu netreba kontrolovať nepretržite. Pozastavenie znižuje spotrebu energie zariadenia.

    ```python
    time.sleep(10)
    ```

1. V termináli VS Code spustite nasledujúci príkaz, ktorým spustíte aplikáciu Python:

    ```sh
    python3 app.py
    ```

    V konzole by sa mali zobrazovať hodnoty teploty. Skúste snímač zahriať, napríklad naň pritlačte palec alebo použite ventilátor, a sledujte zmeny hodnôt:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Tento kód nájdete v priečinku [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Program snímača teploty bol úspešný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->