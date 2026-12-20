# Styr ett relä – Wio Terminal

I den här delen av lektionen lägger du till ett relä till din Wio Terminal utöver jordfuktighetssensorn och styr det utifrån jordens fuktnivå.

## Hårdvara

Wio Terminal behöver ett relä.

Reläet du ska använda är ett [Grove-relä](https://www.seeedstudio.com/Grove-Relay.html), ett normalt öppet relä (vilket innebär att utgångskretsen är öppen, eller frånkopplad, när ingen signal skickas till reläet) som klarar utgångskretsar på upp till 250 V och 10 A.

Det här är en digital aktuator och ansluts därför till digitala stift på Wio Terminal. Den kombinerade analog/digitalporten används redan av jordfuktighetssensorn, så den ansluts till den andra porten, som är en kombinerad I<sub>2</sub>C- och digitalport.

### Anslut reläet

Grove-reläet kan anslutas till Wio Terminals digitalport.

#### Uppgift

Anslut reläet.

![Ett Grove-relä](../../../../../translated_images/sv/grove-relay.d426958ca210fbd0.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på reläet. Den går bara att sätta i åt ett håll.

1. Med Wio Terminal frånkopplad från datorn eller annan strömkälla ansluter du den andra änden av Grove-kabeln till Grove-uttaget på vänster sida av Wio Terminal när du tittar på skärmen. Låt jordfuktighetssensorn vara ansluten till uttaget på höger sida.

![Grove-reläet anslutet till uttaget på vänster sida och jordfuktighetssensorn ansluten till uttaget på höger sida](../../../../../translated_images/sv/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Sätt jordfuktighetssensorn i jorden om du inte redan gjorde det i föregående lektion.

## Programmera reläet

Wio Terminal kan nu programmeras att använda det anslutna reläet.

### Uppgift

Programmera enheten.

1. Öppna `soil-moisture-sensor` projektet från förra lektionen i VS Code om det inte redan är öppet. Du kommer att bygga vidare på det här projektet.

2. Det finns inget bibliotek för den här aktuatorn – det är en digital aktuator som styrs med en hög eller låg signal. För att slå på den skickar du en hög signal till stiftet (3,3 V), och för att slå av den skickar du en låg signal (0 V). Du kan göra detta med den inbyggda Arduino- [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funktionen. Börja med att lägga till följande längst ned i `setup` funktionen för att konfigurera den kombinerade I<sub>2</sub>C/digitalporten som ett utgångsstift för att skicka en spänning till reläet:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` är portnumret för den kombinerade I<sub>2</sub>C/digitalporten.

1. För att testa att reläet fungerar lägger du till följande i `loop` funktionen, efter det sista `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Koden skriver en hög signal till stiftet som reläet är anslutet till för att slå på det, väntar 500 ms (en halv sekund), och skriver sedan en låg signal för att slå av reläet.

1. Bygg och ladda upp koden till Wio Terminal.

1. När koden har laddats upp slås reläet på och av var tionde sekund, med en halv sekunds fördröjning mellan på- och avslagningen. Du hör reläet klicka till och sedan klicka från. En lysdiod på Grove-kortet tänds när reläet är på och slocknar sedan när reläet är av.

    ![Reläet slås på och av](../../../../../images/relay-turn-on-off.gif)

## Styr reläet med jordfuktighet

Nu när reläet fungerar kan det styras som svar på avläsningar av jordfuktigheten.

### Uppgift

Styr reläet.

1. Ta bort de tre kodraderna som du lade till för att testa reläet. Ersätt dem med följande kod:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Den här koden kontrollerar jordfuktighetsnivån från jordfuktighetssensorn. Om den är över 450 slår den på reläet och slår av det när nivån går under 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Bygg och ladda upp koden till Wio Terminal.

1. Övervaka enheten via den seriella monitorn. Du ser reläet slås på eller av beroende på jordfuktighetsnivån. Prova i torr jord och tillsätt sedan vatten.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du hittar den här koden i mappen [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Programmet där jordfuktighetssensorn styr ett relä fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->