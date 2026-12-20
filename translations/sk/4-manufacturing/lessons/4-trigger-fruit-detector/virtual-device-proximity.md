# Detekcia blízkosti – virtuálny hardvér IoT

V tejto časti lekcie pridáte do svojho virtuálneho zariadenia IoT snímač blízkosti a budete z neho čítať vzdialenosť.

## Hardvér

Virtuálne zariadenie IoT bude používať simulovaný snímač vzdialenosti.

Vo fyzickom zariadení IoT by ste na detekciu vzdialenosti použili snímač s laserovým modulom na meranie vzdialenosti.

### Pridanie snímača vzdialenosti do CounterFit

Ak chcete použiť virtuálny snímač vzdialenosti, musíte ho pridať do aplikácie CounterFit

#### Úloha – pridanie snímača vzdialenosti do CounterFit

Pridajte snímač vzdialenosti do aplikácie CounterFit.

1. Otvorte `fruit-quality-detector` kód vo VS Code a uistite sa, že je aktivované virtuálne prostredie.

1. Nainštalujte ďalší balík Pip, ktorý nainštaluje shim CounterFit umožňujúci komunikovať so snímačmi vzdialenosti simulovaním balíka [balík Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), balíka Python, ktorý komunikuje so [snímačom vzdialenosti s dobou letu VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Uistite sa, že ho inštalujete v termináli s aktivovaným virtuálnym prostredím.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Uistite sa, že je spustená webová aplikácia CounterFit

1. Vytvorte snímač vzdialenosti:

    1. V poli *Vytvoriť snímač* na paneli *Snímače* rozbaľte pole *Typ snímača* a vyberte možnosť *Vzdialenosť*.

    1. Ponechajte *Jednotky* na hodnote `Millimeter`

    1. Tento snímač je snímač I<sup>2</sup>C, preto nastavte adresu na `0x29`. Ak by ste použili fyzický snímač VL53L0X, táto adresa by bola pevne nastavená.

    1. Vyberte tlačidlo **Pridať** a vytvorte snímač vzdialenosti

    ![Nastavenia snímača vzdialenosti](../../../../../translated_images/sk/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Snímač vzdialenosti sa vytvorí a zobrazí v zozname snímačov.

    ![Vytvorený snímač vzdialenosti](../../../../../translated_images/sk/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programovanie snímača vzdialenosti

Virtuálne zariadenie IoT možno teraz naprogramovať tak, aby používalo simulovaný snímač vzdialenosti.

### Úloha – programovanie snímača s dobou letu

1. Vytvorte nový súbor v `fruit-quality-detector` projekte s názvom `distance-sensor.py`.

    > 💁 Jednoduchý spôsob simulovania viacerých zariadení IoT je vytvoriť pre každé z nich samostatný súbor Pythonu a potom ich spustiť súčasne.

1. Pomocou nasledujúceho kódu vytvorte pripojenie k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pod tento kód pridajte nasledujúci kód:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Týmto sa importuje shim knižnice snímača pre snímač s dobou letu VL53L0X.

1. Pod tento kód pridajte nasledujúci kód na prístup k snímaču:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Tento kód deklaruje snímač vzdialenosti a potom ho spustí.

1. Nakoniec pridajte nekonečnú slučku na čítanie vzdialeností:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Tento kód čaká, kým bude zo snímača možné načítať hodnotu, a potom ju vypíše do konzoly.

1. Spustite tento kód.

    > 💁 Nezabudnite, že tento súbor sa volá `distance-sensor.py`! Uistite sa, že ho spúšťate pomocou Pythonu, nie `app.py`.

1. V konzole sa zobrazia namerané vzdialenosti. Zmeňte hodnotu v CounterFit a sledujte, ako sa zmení, alebo použite náhodné hodnoty.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Tento kód nájdete v priečinku [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Program snímača blízkosti úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->