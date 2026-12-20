# Bygg en nattlampa – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en LED i din virtuella IoT-enhet och använder den för att skapa en nattlampa.

## Virtuell maskinvara

Nattlampan behöver en aktuator, som skapas i CounterFit-appen.

Aktuatorn är en **LED**. I en fysisk IoT-enhet skulle det vara en [lysdiod](https://wikipedia.org/wiki/Light-emitting_diode) som avger ljus när ström går genom den. Detta är en digital aktuator med två lägen: på och av. Om du skickar värdet 1 tänds LED-lampan, och om du skickar 0 släcks den.

Nattlampans logik i pseudokod är:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Lägg till aktuatorn i CounterFit

Om du vill använda en virtuell LED måste du lägga till den i CounterFit-appen

#### Uppgift – lägg till aktuatorn i CounterFit

Lägg till LED-lampan i CounterFit-appen.

1. Kontrollera att CounterFit-webbappen fortfarande körs från den föregående delen av den här uppgiften. Om den inte gör det startar du den och lägger till ljussensorn igen.

1. Skapa en LED:

    1. I rutan *Skapa aktuator* i panelen *Aktuator* öppnar du rullgardinsmenyn för rutan *Aktuatortyp* och väljer *LED*.

    1. Ställ in *Pin* på *5*

    1. Välj knappen **Lägg till** för att skapa LED-lampan på pinne 5

    ![LED-inställningarna](../../../../../translated_images/sv/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED-lampan skapas och visas i listan över aktuatorer.

    ![Den skapade LED-lampan](../../../../../translated_images/sv/counterfit-led.c0ab02de6d256ad8.webp)

    När LED-lampan har skapats kan du ändra färgen med *Färg* väljaren. Välj knappen **Ange** för att ändra färgen när du har valt den.

### Programmera nattlampan

Nu kan nattlampan programmeras med CounterFit-ljussensorn och LED-lampan.

#### Uppgift – programmera nattlampan

Programmera nattlampan.

1. Öppna nattlampsprojektet i VS Code som du skapade i den föregående delen av den här uppgiften. Stäng terminalen och skapa den på nytt för att säkerställa att den körs i den virtuella miljön, om det behövs.

1. Öppna `app.py` filen

1. Lägg till följande kod i `app.py` filen för att importera ett bibliotek som behövs för anslutningen. Den ska läggas till överst, under de andra `import` raderna.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Satsen `from counterfit_shims_grove.grove_led import GroveLed` importerar `GroveLed` från CounterFit Grove shim-Python-biblioteken. Det här biblioteket innehåller kod för att kommunicera med en LED som har skapats i CounterFit-appen.

1. Lägg till följande kod efter `light_sensor` deklarationen för att skapa en instans av klassen som hanterar LED-lampan:

    ```python
    led = GroveLed(5)
    ```

    Raden `led = GroveLed(5)` skapar en instans av klassen `GroveLed` som ansluter till pinne **5** – CounterFit Grove-pinnen som LED-lampan är ansluten till.

1. Lägg till en kontroll i `while` loopen, före `time.sleep` för att kontrollera ljusnivåerna och tända eller släcka LED-lampan:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Den här koden kontrollerar värdet för `light` . Om det är lägre än 300 anropar den metoden `on` i klassen `GroveLed` , som skickar det digitala värdet 1 till LED-lampan och tänder den. Om ljusvärdet är större än eller lika med 300 anropar den metoden `off` , som skickar det digitala värdet 0 till LED-lampan och släcker den.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Kör följande kommando i VS Code-terminalen för att starta Python-appen:

    ```sh
    python3 app.py
    ```

    Ljusvärden skrivs ut i konsolen.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Ändra inställningarna för *Värde* eller *Slumpmässigt* för att variera ljusnivån över och under 300. LED-lampan tänds och släcks.

![LED-lampan i CounterFit-appen tänds och släcks när ljusnivån ändras](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Du hittar den här koden i mappen [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Nattlampsprogrammet fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->