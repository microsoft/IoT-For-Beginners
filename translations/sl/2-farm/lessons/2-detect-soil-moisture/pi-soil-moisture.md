# Merjenje vlažnosti tal – Raspberry Pi

V tem delu lekcije boste na Raspberry Pi priključili kapacitivni senzor vlažnosti tal in odčitali njegove vrednosti.

## Strojna oprema

Raspberry Pi potrebuje kapacitivni senzor vlažnosti tal.

Uporabili boste [kapacitivni senzor vlažnosti tal](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), ki meri vlažnost tal tako, da zaznava kapacitivnost tal, lastnost, ki se spreminja z vlažnostjo tal. Ko se vlažnost tal povečuje, se napetost znižuje.

To je analogni senzor, zato uporablja analogni priključek, 10-bitni ADC v Grove Base Hatu na Pi pa pretvori napetost v digitalni signal od 1 do 1.023. Ta se nato pošlje prek I<sup>2</sup>C prek GPIO-priključkov na Pi.

### Priključite senzor vlažnosti tal

Senzor vlažnosti tal Grove lahko priključite na Raspberry Pi.

#### Naloga – priključite senzor vlažnosti tal

Priključite senzor vlažnosti tal.

![Senzor vlažnosti tal Grove](../../../../../translated_images/sl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. En konec kabla Grove priključite v vtičnico na senzorju vlažnosti tal. Priključiti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, priključite drugi konec kabla Grove v analogno vtičnico z oznako **A0** na Grove Base Hatu, pritrjenem na Pi. Ta vtičnica je druga z desne v vrsti vtičnic ob GPIO-priključkih.

![Senzor vlažnosti tal Grove, priključen v vtičnico A0](../../../../../translated_images/sl/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Senzor vlažnosti tal vstavite v zemljo. Na njem je »črta najvišje dovoljene globine« – bela črta čez senzor. Vstavite ga do te črte, vendar ne čeznjo.

![Senzor vlažnosti tal Grove v zemlji](../../../../../translated_images/sl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programirajte senzor vlažnosti tal

Zdaj lahko Raspberry Pi programirate za uporabo priključenega senzorja vlažnosti tal.

### Naloga – programirajte senzor vlažnosti tal

Programirajte napravo.

1. Vklopite Pi in počakajte, da se zažene

1. Zaženite VS Code neposredno na Pi ali pa se povežite z razširitvijo Remote SSH.

    > ⚠️ Po potrebi si lahko ogledate [navodila za namestitev in zagon VS Code v 1. lekciji nightlight](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V terminalu ustvarite novo mapo v `pi` domači mapi uporabnika z imenom `soil-moisture-sensor`. V tej mapi ustvarite datoteko z imenom `app.py`.

1. Odprite to mapo v VS Code

1. V datoteko `app.py` dodajte naslednjo kodo za uvoz nekaterih potrebnih knjižnic:

    ```python
    import time
    from grove.adc import ADC
    ```

    Stavek `import time` uvozi `time` modul, ki bo uporabljen pozneje pri tej nalogi.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Spodaj dodajte naslednjo kodo, da ustvarite primerek razreda `ADC` :

    ```python
    adc = ADC()
    ```

1. Dodajte neskončno zanko, ki bere podatke iz tega ADC-ja na priključku A0 in rezultat izpiše v konzolo. Zanka lahko nato pred naslednjim branjem počaka 10 sekund.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Zaženite aplikacijo Python. Meritve vlažnosti tal bodo prikazane v konzoli. Dodajte zemlji malo vode ali odstranite senzor iz zemlje in opazujte, kako se vrednost spreminja.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    V zgornjem primeru izhoda lahko vidite, da se napetost z dodajanjem vode znižuje.

> 💁 To kodo najdete v mapi [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Program za senzor vlažnosti tal je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->