# Merjenje temperature – Raspberry Pi

V tem delu lekcije boste Raspberry Pi dodali temperaturni senzor.

## Strojna oprema

Uporabili boste senzor [DHT11 za vlažnost in temperaturo](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ki združuje 2 senzorja v enem ohišju. Je precej razširjen, na voljo pa je veliko komercialnih senzorjev, ki združujejo merjenje temperature, vlažnosti in včasih tudi zračnega tlaka. Sestavni del za merjenje temperature je termistor z negativnim temperaturnim koeficientom (NTC) , pri katerem se upor zmanjšuje z naraščanjem temperature.

To je digitalni senzor, zato ima vgrajen analogno-digitalni pretvornik, ki ustvari digitalni signal s podatki o temperaturi in vlažnosti, ki jih lahko prebere mikrokrmilnik.

### Priključitev temperaturnega senzorja

Temperaturni senzor Grove lahko priključite na Raspberry Pi.

#### Naloga

Priključite temperaturni senzor

![Temperaturni senzor Grove](../../../../../translated_images/sl/grove-dht11.07f8eafceee17004.webp)

1. En konec kabla Grove vstavite v vtičnico na senzorju vlažnosti in temperature. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, drugi konec kabla Grove priključite v digitalno vtičnico z oznako **D5** na plošči Grove Base HAT, pritrjeni na Pi. Ta vtičnica je druga z leve v vrsti vtičnic poleg nožic GPIO.

![Temperaturni senzor Grove, priključen v vtičnico A0](../../../../../translated_images/sl/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programiranje temperaturnega senzorja

Zdaj lahko napravo programirate za uporabo priključenega temperaturnega senzorja.

### Naloga

Programirajte napravo.

1. Vklopite Pi in počakajte, da se zažene

1. Zaženite VS Code neposredno na Pi ali se povežite z razširitvijo Remote SSH.

    > ⚠️ Po potrebi si lahko ogledate [navodila za namestitev in zagon VS Code v 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. V terminalu ustvarite novo mapo v `pi` uporabnikovem domačem imeniku z imenom `temperature-sensor`. V tej mapi ustvarite datoteko z imenom `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Odprite to mapo v VS Code

1. Za uporabo senzorja temperature in vlažnosti je treba namestiti dodaten paket Pip. V terminalu VS Code zaženite naslednji ukaz, da namestite ta paket Pip na Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. V datoteko dodajte naslednjo kodo `app.py` za uvoz potrebnih knjižnic:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Stavek `from seeed_dht import DHT` uvozi `DHT` razred senzorja za komunikacijo s temperaturnim senzorjem Grove iz `seeed_dht` modula.

1. Za ustvarjanje primerka razreda, ki upravlja temperaturni senzor, za zgornjo kodo dodajte naslednjo kodo:

    ```python
    sensor = DHT("11", 5)
    ```

    S tem ustvarite primerek razreda `DHT` ki upravlja **D**igitalnega senzorja za **v**lažnost in **t**emperaturo. Prvi parameter kodi pove, da se uporablja senzor *DHT11* – knjižnica, ki jo uporabljate, podpira tudi druge različice tega senzorja. Drugi parameter kodi pove, da je senzor priključen na digitalna vrata `D5` na plošči Grove Base HAT.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Za zgornjo kodo dodajte neskončno zanko, ki bere vrednost temperaturnega senzorja in jo izpisuje v konzolo:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Klic `sensor.read()` vrne terko z vrednostma vlažnosti in temperature. Potrebujete samo vrednost temperature, zato vrednost vlažnosti prezrete. Nato se vrednost temperature izpiše v konzolo.

1. Na koncu dodajte kratek, desetsekundni premor v `loop` , saj ravni temperature ni treba neprekinjeno preverjati. Premor zmanjša porabo energije naprave.

    ```python
    time.sleep(10)
    ```

1. V terminalu VS Code zaženite naslednje, da zaženete aplikacijo Python:

    ```sh
    python3 app.py
    ```

    V konzoli bi se morale izpisovati vrednosti temperature. Če želite videti, kako se vrednosti spreminjajo, senzor segrejte, na primer tako, da nanj pritisnete palec ali uporabite ventilator:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 To kodo najdete v mapi [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) mapi.

😀 Vaš program za temperaturni senzor je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->