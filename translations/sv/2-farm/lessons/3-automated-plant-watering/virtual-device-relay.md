# Styr ett relä – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till ett relä till din virtuella IoT-enhet, utöver jordfuktighetssensorn, och styr det utifrån jordfuktighetsnivån.

## Virtuell maskinvara

Den virtuella IoT-enheten använder ett simulerat Grove-relä. Det innebär att det här labbmomentet fungerar på samma sätt som med en Raspberry Pi och ett fysiskt Grove-relä.

I en fysisk IoT-enhet skulle reläet vara ett normalt öppet relä (vilket innebär att utgångskretsen är öppen eller frånkopplad när ingen signal skickas till reläet). Ett sådant relä kan hantera utgångskretsar på upp till 250 V och 10 A.

### Lägg till reläet i CounterFit

Om du vill använda ett virtuellt relä måste du lägga till det i CounterFit-appen

#### Uppgift

Lägg till reläet i CounterFit-appen.

1. Öppna `soil-moisture-sensor` projektet från den förra lektionen i VS Code om det inte redan är öppet. Du kommer att lägga till kod i det här projektet.

1. Kontrollera att CounterFit-webbappen körs

1. Skapa ett relä:

    1. I rutan *Skapa ställdon* i rutan *Ställdon* panelen öppnar du rullgardinsmenyn *Typ av ställdon* och väljer *Relä*.

    1. Ställ in *stiftet* på *5*

    1. Välj knappen **Lägg till** för att skapa reläet på stift 5

    ![Reläinställningarna](../../../../../translated_images/sv/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Reläet skapas och visas i listan över ställdon.

    ![Det skapade reläet](../../../../../translated_images/sv/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programmera reläet

Jordfuktighetssensorappen kan nu programmeras att använda det virtuella reläet.

### Uppgift

Programmera den virtuella enheten.

1. Öppna `soil-moisture-sensor` projektet från den förra lektionen i VS Code om det inte redan är öppet. Du kommer att lägga till kod i det här projektet.

1. Lägg till följande kod i `app.py` filen efter de befintliga importerna:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Den här satsen importerar `GroveRelay` från Grove Python shim-biblioteken för att kommunicera med det virtuella Grove-reläet.

1. Lägg till följande kod efter deklarationen av `ADC` klassen för att skapa en instans av `GroveRelay` klassen:

    ```python
    relay = GroveRelay(5)
    ```

    Det här skapar ett relä med stift **5**, , det stift som du anslöt reläet till.

1. Om du vill testa att reläet fungerar lägger du till följande i `while True:` loopen:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koden slår på reläet, väntar 0,5 sekunder och slår sedan av reläet.

1. Kör Python-appen. Reläet slås på och av var tionde sekund, med en halv sekunds fördröjning mellan påslagning och avstängning. Du ser hur det virtuella reläet i CounterFit stängs och öppnas när reläet slås på och av.

    ![Det virtuella reläet slås på och av](../../../../../images/virtual-relay-turn-on-off.gif)

## Styr reläet utifrån jordfuktigheten

Nu när reläet fungerar kan det styras utifrån avläsningarna av jordfuktigheten.

### Uppgift

Styr reläet.

1. Ta bort de tre kodrader som du lade till för att testa reläet. Ersätt dem med följande kod:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Den här koden kontrollerar jordfuktighetsnivån från jordfuktighetssensorn. Om nivån är över 450 slår den på reläet, och om den sjunker under 450 slår den av reläet.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kör Python-appen. Du ser att reläet slås på eller av beroende på jordfuktighetsnivån. Ändra *Värde* eller *Slumpmässig* inställningarna för jordfuktighetssensorn för att se hur värdet ändras.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Du hittar den här koden i mappen [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Programmet där din virtuella jordfuktighetssensor styr ett relä fungerar!.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->