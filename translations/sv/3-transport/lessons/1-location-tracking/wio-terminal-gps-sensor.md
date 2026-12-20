# Läsa GPS-data – Wio Terminal

I den här delen av lektionen lägger du till en GPS-sensor till din Wio Terminal och läser av värden från den.

## Hårdvara

Wio Terminal behöver en GPS-sensor.

Sensorn du ska använda är en [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Den här sensorn kan ansluta till flera GPS-system för att snabbt hitta en exakt position. Sensorn består av två delar – sensorns elektronik och en extern antenn som är ansluten med en tunn kabel för att fånga upp radiovågorna från satelliterna.

Det här är en UART-sensor, så den skickar GPS-data via UART.

### Anslut GPS-sensorn

Grove GPS-sensorn kan anslutas till Wio Terminal.

#### Uppgift – anslut GPS-sensorn

Anslut GPS-sensorn.

![En Grove GPS-sensor](../../../../../translated_images/sv/grove-gps-sensor.247943bf69b03f0d.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på GPS-sensorn. Den går bara att sätta i åt ett håll.

1. När Wio Terminal inte är ansluten till datorn eller någon annan strömkälla ansluter du den andra änden av Grove-kabeln till Grove-uttaget på vänster sida av Wio Terminal, när du tittar på skärmen. Det här är uttaget närmast strömknappen.

    ![Grove GPS-sensorn ansluten till uttaget på vänster sida](../../../../../translated_images/sv/wio-gps-sensor.19fd52b81ce58095.webp)

1. Placera GPS-sensorn så att den anslutna antennen har fri sikt mot himlen – helst bredvid ett öppet fönster eller utomhus. Det är lättare att få en tydligare signal om inget blockerar antennen.

1. Nu kan du ansluta Wio Terminal till datorn.

1. GPS-sensorn har två lysdioder – en blå som blinkar när data överförs och en grön som blinkar varje sekund när den tar emot data från satelliter. Kontrollera att den blå lysdioden blinkar när du slår på Wio Terminal. Efter några minuter börjar den gröna lysdioden blinka. Om den inte gör det kan du behöva flytta antennen.

## Programmera GPS-sensorn

Nu kan Wio Terminal programmeras för att använda den anslutna GPS-sensorn.

### Uppgift – programmera GPS-sensorn

Programmera enheten.

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Döp projektet till `gps-sensor`. Lägg till kod i `setup` funktionen för att konfigurera serieporten.

1. Lägg till följande include-direktiv högst upp i `main.cpp` filen. Detta inkluderar en headerfil med funktioner för att konfigurera Grove-porten till vänster för UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Lägg till följande kodrad nedanför för att deklarera en serieportsanslutning till UART-porten:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Du behöver lägga till kod för att omdirigera några interna signalhanterare till den här serieporten. Lägg till följande kod nedanför `Serial3` deklarationen:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. I `setup` funktionen nedanför, där `Serial` porten konfigureras, konfigurera UART-serieporten med följande kod:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Lägg till följande kod nedanför den här koden i `setup` funktionen för att ansluta Grove-stiftet till serieporten:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Lägg till följande funktion före `loop` funktionen för att skicka GPS-data till den seriella monitorn:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. I `loop` funktionen lägger du till följande kod för att läsa från UART-serieporten och skriva utdata till den seriella monitorn:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Den här koden läser från UART-serieporten. Funktionen `readStringUntil` läser fram till ett avslutningstecken, i det här fallet en radbrytning. Då läses en hel NMEA-mening (NMEA-meningar avslutas med ett radbrytningstecken). Så länge det går att läsa data från UART-serieporten läses den och skickas till den seriella monitorn via funktionen `printGPSData` . När det inte längre går att läsa någon data väntar funktionen `loop` i 1 sekund (1 000 ms).

1. Bygg och ladda upp koden till Wio Terminal.

1. När uppladdningen är klar kan du övervaka GPS-data med den seriella monitorn.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Du hittar den här koden i mappen [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 GPS-sensorprogrammet fungerar!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->