# Styr ett relä – Raspberry Pi

I den här delen av lektionen lägger du till ett relä till din Raspberry Pi utöver jordfuktighetssensorn och styr det utifrån jordens fuktnivå.

## Hårdvara

Raspberry Pi behöver ett relä.

Reläet du ska använda är ett [Grove-relä](https://www.seeedstudio.com/Grove-Relay.html), ett normalt öppet relä (vilket betyder att utgångskretsen är öppen, eller frånkopplad, när ingen signal skickas till reläet) som klarar utgångskretsar på upp till 250 V och 10 A.

Det här är en digital aktuator och ansluts därför till en digital pinne på Grove Base Hat.

### Anslut reläet

Grove-reläet kan anslutas till Raspberry Pi.

#### Uppgift

Anslut reläet.

![Ett Grove-relä](../../../../../translated_images/sv/grove-relay.d426958ca210fbd0.webp)

1. Anslut ena änden av en Grove-kabel till uttaget på reläet. Den går bara att sätta i åt ett håll.

1. Anslut den andra änden av Grove-kabeln till det digitala uttaget märkt **D5** på Grove Base Hat som är ansluten till Pi:n, när Raspberry Pi är avstängd. Det här uttaget är det näst längst till vänster på raden med uttag bredvid GPIO-pinnarna. Låt jordfuktighetssensorn vara ansluten till uttaget **A0** .

![Grove-reläet anslutet till uttaget D5 och jordfuktighetssensorn ansluten till uttaget A0](../../../../../translated_images/sv/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Stick ner jordfuktighetssensorn i jorden, om du inte redan har gjort det i föregående lektion.

## Programmera reläet

Nu kan Raspberry Pi programmeras för att använda det anslutna reläet.

### Uppgift

Programmera enheten.

1. Starta Pi:n och vänta tills den har startat

1. Öppna `soil-moisture-sensor` projektet från föregående lektion i VS Code om det inte redan är öppet. Du kommer att bygga vidare på det här projektet.

1. Lägg till följande kod i `app.py` filen, nedanför de befintliga importerna:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Den här satsen importerar `GroveRelay` från Grove Python-biblioteken för att kommunicera med Grove-reläet.

1. Lägg till följande kod nedanför deklarationen av `ADC` klassen för att skapa en instans av `GroveRelay` klassen:

    ```python
    relay = GroveRelay(5)
    ```

    Det här skapar ett relä med pinnen **D5**, den digitala pinnen som du anslöt reläet till.

1. Testa att reläet fungerar genom att lägga till följande i `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koden slår på reläet, väntar 0,5 sekunder och slår sedan av reläet.

1. Kör Python-appen. Reläet slås på och av var tionde sekund, med en halv sekunds fördröjning mellan på- och avslagningen. Du hör reläet klicka till när det slås på och sedan klicka till när det slås av. En lysdiod på Grove-kortet lyser när reläet är på och slocknar när reläet är av.

    ![Reläet slås på och av](../../../../../images/relay-turn-on-off.gif)

## Styr reläet med jordfuktigheten

Nu när reläet fungerar kan det styras utifrån avläsningar av jordfuktigheten.

### Uppgift

Styr reläet.

1. Ta bort de tre kodraderna som du lade till för att testa reläet. Ersätt dem med följande kod:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Den här koden kontrollerar jordens fuktnivå med jordfuktighetssensorn. Om den är över 450 slås reläet på, och det slås av när nivån sjunker under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kör Python-appen. Du ser att reläet slås på eller av beroende på jordens fuktnivå. Prova i torr jord och tillsätt sedan vatten.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du hittar den här koden i mappen [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Programmet där jordfuktighetssensorn styr ett relä fungerar!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->