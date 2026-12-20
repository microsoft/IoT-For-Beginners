# Bygg en nattlampa – Wio Terminal

I den här delen av lektionen lägger du till en lysdiod till din Wio Terminal och använder den för att skapa en nattlampa.

## Maskinvara

Nattlampan behöver nu ett ställdon.

Ställdonet är en **lysdiod**, en [lysdiod](https://wikipedia.org/wiki/Light-emitting_diode) som avger ljus när ström går igenom den. Det här är ett digitalt ställdon med två lägen: på och av. Om du skickar värdet 1 tänds lysdioden, och om du skickar 0 släcks den. Det här är ett externt Grove-ställdon som måste anslutas till Wio Terminal.

Logiken för nattlampan i pseudokod är:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Anslut lysdioden

Grove-lysdioden levereras som en modul med flera lysdioder att välja mellan, så att du kan välja färg.

#### Uppgift – anslut lysdioden

Anslut lysdioden.

![En Grove-lysdiod](../../../../../translated_images/sv/grove-led.6c853be93f473cf2.webp)

1. Välj din favoritlysdiod och sätt in dess ben i de två hålen på lysdiodmodulen.

    Lysdioder är dioder som avger ljus, och dioder är elektroniska komponenter som bara kan leda ström åt ett håll. Det betyder att lysdioden måste anslutas åt rätt håll, annars fungerar den inte.

    Ett av lysdiodens ben är den positiva polen och det andra är den negativa polen. Lysdioden är inte helt rund, utan är något plattare på ena sidan. Den något plattare sidan är den negativa polen. När du ansluter lysdioden till modulen ska du se till att benet vid den rundade sidan ansluts till uttaget märkt **+** på modulens utsida, och att den plattare sidan ansluts till uttaget närmare mitten av modulen.

1. Lysdiodmodulen har en vridknapp som låter dig reglera ljusstyrkan. Vrid den helt upp till att börja med genom att vrida den så långt det går moturs med en liten stjärnskruvmejsel.

1. Sätt in ena änden av en Grove-kabel i uttaget på lysdiodmodulen. Den går bara att sätta in åt ett håll.

1. Koppla bort Wio Terminal från datorn eller någon annan strömkälla och anslut den andra änden av Grove-kabeln till Grove-uttaget på höger sida av Wio Terminal när du tittar på skärmen. Det är uttaget längst bort från strömknappen.

    > 💁 Grove-uttaget till höger kan användas med analoga eller digitala sensorer och ställdon. Uttaget till vänster är endast avsett för I<sup>2</sup>C- och digitala sensorer och ställdon. I<sup>2</sup>C behandlas i en senare lektion.

![Grove-lysdioden ansluten till uttaget på höger sida](../../../../../translated_images/sv/wio-led.265a1897e72d7f21.webp)

## Programmera nattlampan

Nu kan nattlampan programmeras med den inbyggda ljussensorn och Grove-lysdioden.

### Uppgift – programmera nattlampan

Programmera nattlampan.

1. Öppna nattlampsprojektet i VS Code som du skapade i föregående del av uppgiften

1. Lägg till följande rad längst ned i `setup` funktionen:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Den här raden konfigurerar den pinne som används för att kommunicera med lysdioden via Grove-porten.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Lägg till följande kod direkt före `delay` i loop-funktionen:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Den här koden kontrollerar `light` värdet. Om det är mindre än 300 skickar den ett `HIGH` värde till den `D0` digitala pinnen. Detta `HIGH` är värdet 1, vilket tänder lysdioden. Om ljusnivån är större än eller lika med 300 skickas värdet `LOW` 0 till pinnen, vilket släcker lysdioden.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Anslut Wio Terminal till datorn igen och ladda upp den nya koden på samma sätt som tidigare.

1. Anslut Serial Monitor. Ljusvärden visas i terminalen.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Täck över och frilägg ljussensorn. Lägg märke till att lysdioden tänds när ljusnivån är 300 eller lägre och släcks när ljusnivån är högre än 300.

![Lysdioden ansluten till Wio Terminal tänds och släcks när ljusnivån ändras](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Du hittar den här koden i mappen [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) mappen.

😀 Programmet för nattlampan fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->