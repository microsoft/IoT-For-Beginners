# Bygg en nattlampa – Raspberry Pi

I den här delen av lektionen lägger du till en LED-lampa till din Raspberry Pi och använder den för att skapa en nattlampa.

## Maskinvara

Nattlampan behöver nu ett ställdon.

Ställdonet är en **LED**, en [lysdiod](https://wikipedia.org/wiki/Light-emitting_diode) som avger ljus när ström passerar genom den. Detta är ett digitalt ställdon med två tillstånd: på och av. Om du skickar värdet 1 tänds LED-lampan, och 0 släcker den. LED-lampan är ett externt Grove-ställdon och måste anslutas till Grove Base-hatten på Raspberry Pi.

Logiken för nattlampan i pseudokod är:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Anslut LED-lampan

Grove-LED-lampan levereras som en modul med ett urval av LED-lampor, så att du kan välja färg.

#### Uppgift – anslut LED-lampan

Anslut LED-lampan.

![En Grove-LED](../../../../../translated_images/sv/grove-led.6c853be93f473cf2.webp)

1. Välj din favorit-LED och för in benen i de två hålen på LED-modulen.

    LED-lampor är lysdioder, och dioder är elektroniska enheter som bara kan leda ström åt ett håll. Det innebär att LED-lampan måste anslutas åt rätt håll, annars fungerar den inte.

    Ett av LED-lampans ben är den positiva polen och det andra är den negativa polen. LED-lampan är inte helt rund och är något plattare på ena sidan. Den något plattare sidan är den negativa polen. När du ansluter LED-lampan till modulen ska du se till att stiftet på den rundade sidan är anslutet till uttaget märkt **+** på modulens utsida, och att stiftet på den plattare sidan är anslutet till uttaget närmare modulens mitt.

1. LED-modulen har en vridknapp som låter dig reglera ljusstyrkan. Vrid upp den helt till att börja med genom att vrida den så långt det går motsols med en liten stjärnskruvmejsel.

1. Sätt i ena änden av en Grove-kabel i uttaget på LED-modulen. Den går bara att sätta i åt ett håll.

1. När Raspberry Pi är avstängd ansluter du den andra änden av Grove-kabeln till det digitala uttaget märkt **D5** på Grove Base-hatten som är ansluten till Pi. Det här uttaget är det andra från vänster, på raden med uttag bredvid GPIO-stiften.

![Grove-LED-lampan ansluten till uttag D5](../../../../../translated_images/sv/pi-led.97f1d474981dc35d.webp)

## Programmera nattlampan

Nu kan nattlampan programmeras med Grove-ljussensorn och Grove-LED-lampan.

### Uppgift – programmera nattlampan

Programmera nattlampan.

1. Slå på Pi och vänta tills den har startat

1. Öppna nattljusprojektet i VS Code som du skapade i föregående del av den här uppgiften. Du kan köra det direkt på Pi eller ansluta med tillägget Remote SSH.

1. Lägg till följande kod i `app.py` för att importera ett bibliotek som behövs för anslutningen. Detta ska läggas till högst upp, under de andra `import` raderna.

    ```python
    from grove.grove_led import GroveLed
    ```

    Satsen `from grove.grove_led import GroveLed` importerar `GroveLed` från Grove Python-biblioteken. Det här biblioteket innehåller kod för att styra en Grove-LED.

1. Lägg till följande kod efter `light_sensor` deklarationen för att skapa en instans av klassen som hanterar LED-lampan:

    ```python
    led = GroveLed(5)
    ```

    Raden `led = GroveLed(5)` skapar en instans av `GroveLed` klassen som ansluter till stift **D5** – det digitala Grove-stiftet som LED-lampan är ansluten till.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Lägg till en kontroll i `while` loopen och före `time.sleep` för att kontrollera ljusnivåerna och tända eller släcka LED-lampan:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Den här koden kontrollerar `light` värdet. Om det är mindre än 300 anropar den metoden `on` i klassen `GroveLed` som skickar ett digitalt värde på 1 till LED-lampan och tänder den. Om ljusvärdet är större än eller lika med 300 anropar den metoden `off` och skickar ett digitalt värde på 0 till LED-lampan för att släcka den.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Kör följande i VS Code-terminalen för att köra Python-appen:

    ```sh
    python3 app.py
    ```

    Ljusvärden skrivs ut i konsolen.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Täck över och frilägg ljussensorn. Lägg märke till hur LED-lampan tänds när ljusnivån är 300 eller lägre och släcks när ljusnivån är högre än 300.

    > 💁 Om LED-lampan inte tänds ska du kontrollera att den är ansluten åt rätt håll och att vridknappen är inställd på max.

![LED-lampan ansluten till Pi tänds och släcks när ljusnivån ändras](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Du hittar den här koden i [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) mappen.

😀 Programmet för nattlampan fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->