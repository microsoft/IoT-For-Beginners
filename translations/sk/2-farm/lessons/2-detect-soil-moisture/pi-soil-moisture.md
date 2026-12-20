# Meranie vlhkosti pôdy – Raspberry Pi

V tejto časti lekcie pripojíte k Raspberry Pi kapacitný snímač vlhkosti pôdy a načítate z neho hodnoty.

## Hardvér

Raspberry Pi potrebuje kapacitný snímač vlhkosti pôdy.

Snímač, ktorý použijete, je [kapacitný snímač vlhkosti pôdy](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), ktorý meria vlhkosť pôdy zisťovaním jej kapacity, čo je vlastnosť, ktorá sa mení so zmenou vlhkosti pôdy. So zvyšujúcou sa vlhkosťou pôdy napätie klesá.

Ide o analógový snímač, takže používa analógový pin a 10-bitový ADC v Grove Base Hat na Pi na prevod napätia na digitálny signál v rozsahu 1 až 1 023. Ten sa potom odosiela cez I<sup>2</sup>C cez GPIO piny na Pi.

### Pripojenie snímača vlhkosti pôdy

Snímač vlhkosti pôdy Grove možno pripojiť k Raspberry Pi.

#### Úloha – pripojte snímač vlhkosti pôdy

Pripojte snímač vlhkosti pôdy.

![Snímač vlhkosti pôdy Grove](../../../../../translated_images/sk/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Jeden koniec kábla Grove zasuňte do konektora na snímači vlhkosti pôdy. Dá sa zasunúť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k analógovému konektoru označenému **A0** na Grove Base Hat pripojenom k Pi. Tento konektor je druhý sprava v rade konektorov vedľa pinov GPIO.

![Snímač vlhkosti pôdy Grove pripojený ku konektoru A0](../../../../../translated_images/sk/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Zasuňte snímač vlhkosti pôdy do pôdy. Má „čiarku maximálnej polohy“ – bielu čiaru naprieč snímačom. Zasuňte snímač až po túto čiaru, nie za ňu.

![Snímač vlhkosti pôdy Grove v pôde](../../../../../translated_images/sk/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programovanie snímača vlhkosti pôdy

Teraz možno Raspberry Pi naprogramovať na používanie pripojeného snímača vlhkosti pôdy.

### Úloha – naprogramujte snímač vlhkosti pôdy

Naprogramujte zariadenie.

1. Zapnite Pi a počkajte, kým sa spustí

1. Spustite VS Code priamo na Pi alebo sa pripojte pomocou rozšírenia Remote SSH.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na nastavenie a spustenie VS Code v lekcii 1 o nightlight](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V termináli vytvorte nový priečinok v `pi` domovskom adresári používateľa s názvom `soil-moisture-sensor`. V tomto priečinku vytvorte súbor s názvom `app.py`.

1. Otvorte tento priečinok vo VS Code

1. Do súboru pridajte nasledujúci kód `app.py` na importovanie niektorých potrebných knižníc:

    ```python
    import time
    from grove.adc import ADC
    ```

    Príkaz `import time` naimportuje modul `time` , ktorý sa použije neskôr v tomto zadaní.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Nižšie pridajte nasledujúci kód na vytvorenie inštancie `ADC` triedy:

    ```python
    adc = ADC()
    ```

1. Pridajte nekonečnú slučku, ktorá bude čítať hodnoty z tohto ADC na pine A0 a vypisovať výsledok do konzoly. Medzi jednotlivými čítaniami môže slučka 10 sekúnd počkať.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Spustite aplikáciu Python. V konzole sa zobrazia namerané hodnoty vlhkosti pôdy. Pridajte do pôdy trochu vody alebo vyberte snímač z pôdy a sledujte, ako sa hodnota mení.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Na ukážkovom výstupe vyššie vidíte, ako napätie pri pridávaní vody klesá.

> 💁 Tento kód nájdete v priečinku [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) priečinku.

😀 Program snímača vlhkosti pôdy funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->