# Detekcia blízkosti – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi snímač blízkosti a budete z neho čítať vzdialenosť.

## Hardvér

Raspberry Pi potrebuje snímač blízkosti.

Použijete [snímač vzdialenosti Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Tento snímač využíva laserový modul na meranie vzdialenosti. Má rozsah 10 mm až 2000 mm (1 cm – 2 m)a hodnoty v tomto rozsahu udáva pomerne presne. Pri vzdialenostiach nad 1000 mm však uvádza hodnotu 8109 mm.

Laserový diaľkomer sa nachádza na zadnej strane snímača, teda na opačnej strane, než je konektor Grove.

Ide o snímač I<sup>2</sup>C.

### Pripojte snímač času preletu

Snímač času preletu Grove možno pripojiť k Raspberry Pi.

#### Úloha – pripojenie snímača času preletu

Pripojte snímač času preletu.

![Snímač času preletu Grove](../../../../../translated_images/sk/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Zasuňte jeden koniec kábla Grove do konektora snímača času preletu. Dá sa zasunúť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k jednej zo zásuviek I<sup>2</sup>C označených **I<sup>2</sup>C** na doske Grove Base HAT pripojenej k Pi. Tieto zásuvky sa nachádzajú v dolnom rade, na opačnom konci než kolíky GPIO a vedľa otvoru pre kábel kamery.

![Snímač času preletu Grove pripojený k zásuvke I²C](../../../../../translated_images/sk/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programovanie snímača času preletu

Teraz možno Raspberry Pi naprogramovať tak, aby používalo pripojený snímač času preletu.

### Úloha – naprogramovanie snímača času preletu

Naprogramujte zariadenie.

1. Zapnite Pi a počkajte, kým sa spustí.

1. Otvorte `fruit-quality-detector` kód v aplikácii VS Code, buď priamo na Pi, alebo sa pripojte pomocou rozšírenia Remote SSH.

1. Nainštalujte balík rpi-vl53l0x pre Pip, balík Pythonu, ktorý spolupracuje so snímačom vzdialenosti VL53L0X s časom preletu. Nainštalujte ho pomocou tohto príkazu pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Vytvorte v tomto projekte nový súbor s názvom `distance-sensor.py`.

    > 💁 Jednoduchý spôsob simulácie viacerých zariadení IoT je vytvoriť pre každé z nich samostatný súbor Pythonu a potom ich spustiť súčasne.

1. Do tohto súboru pridajte nasledujúci kód:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Týmto sa importuje knižnica zbernice Grove I<sup>2</sup>C a knižnica snímača pre základný hardvér snímača zabudovaný v snímači času preletu Grove.

1. Pod tento kód pridajte nasledujúci kód na prístup k snímaču:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Tento kód deklaruje snímač vzdialenosti pomocou zbernice Grove I<sup>2</sup>C a potom spustí snímač.

1. Nakoniec pridajte nekonečnú slučku na čítanie vzdialeností:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Tento kód počká, kým bude zo snímača pripravená hodnota na čítanie, a potom ju vypíše do konzoly.

1. Spustite tento kód.

    > 💁 Nezabudnite, že tento súbor sa volá `distance-sensor.py`! Spustite ho pomocou Pythonu, nie `app.py`.

1. V konzole sa zobrazia namerané vzdialenosti. Umiestnite predmety blízko snímača a uvidíte nameranú vzdialenosť:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Diaľkomer sa nachádza na zadnej strane snímača, preto pri meraní vzdialenosti použite správnu stranu.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/sk/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Tento kód nájdete v priečinku [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Program snímača blízkosti úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->