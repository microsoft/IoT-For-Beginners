# GPS-gegevens uitlezen - Wio Terminal

In dit deel van de les voeg je een GPS-sensor toe aan je Wio Terminal en lees je de waarden ervan uit.

## Hardware

Voor de Wio Terminal is een GPS-sensor nodig.

De sensor die je gaat gebruiken is een [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Deze sensor kan verbinding maken met meerdere GPS-systemen voor een snelle, nauwkeurige positiebepaling. De sensor bestaat uit 2 onderdelen: de kernelektronica van de sensor en een externe antenne die met een dunne draad is verbonden om de radiogolven van de satellieten op te vangen.

Dit is een UART-sensor en verstuurt dus GPS-gegevens via UART.

### De GPS-sensor aansluiten

De Grove GPS-sensor kan op de Wio Terminal worden aangesloten.

#### Taak - de GPS-sensor aansluiten

Sluit de GPS-sensor aan.

![Een Grove GPS-sensor](../../../../../translated_images/nl/grove-gps-sensor.247943bf69b03f0d.webp)

1. Steek één uiteinde van een Grove-kabel in de aansluiting op de GPS-sensor. De kabel past er maar op één manier in.

1. Koppel de Wio Terminal los van je computer of een andere voedingsbron en sluit het andere uiteinde van de Grove-kabel aan op de Grove-aansluiting aan de linkerkant van de Wio Terminal, wanneer je naar het scherm kijkt. Dit is de aansluiting die het dichtst bij de aan-uitknop zit.

    ![De Grove GPS-sensor aangesloten op de aansluiting aan de linkerkant](../../../../../translated_images/nl/wio-gps-sensor.19fd52b81ce58095.webp)

1. Plaats de GPS-sensor zo dat de aangesloten antenne vrij zicht op de hemel heeft, bij voorkeur naast een open raam of buiten. Het signaal is duidelijker als er niets tussen de antenne en de hemel staat.

1. Je kunt de Wio Terminal nu op je computer aansluiten.

1. De GPS-sensor heeft 2 leds: een blauwe led die knippert wanneer gegevens worden verzonden, en een groene led die elke seconde knippert wanneer er gegevens van satellieten worden ontvangen. Controleer of de blauwe led knippert wanneer je de Wio Terminal inschakelt. Na enkele minuten gaat de groene led knipperen. Gebeurt dat niet, dan moet je de antenne mogelijk verplaatsen.

## De GPS-sensor programmeren

Je kunt de Wio Terminal nu programmeren om de aangesloten GPS-sensor te gebruiken.

### Taak - de GPS-sensor programmeren

Programmeer het apparaat.

1. Maak een gloednieuw Wio Terminal-project met PlatformIO. Noem dit project `gps-sensor`. Voeg code toe aan de `setup` functie om de seriële poort te configureren.

1. Voeg de volgende include-richtlijn toe bovenaan het `main.cpp` bestand. Hiermee wordt een headerbestand met functies toegevoegd om de linker Grove-poort voor UART te configureren.

    ```cpp
    #include <wiring_private.h>
    ```

1. Voeg hieronder de volgende coderegel toe om een seriële poortverbinding met de UART-poort te declareren:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Voeg code toe om enkele interne signaalhandlers naar deze seriële poort om te leiden. Voeg de volgende code toe onder de `Serial3` declaratie:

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

1. Configureer in de `setup` functie hieronder, waar de `Serial` poort is geconfigureerd, de UART-seriële poort met de volgende code:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Voeg onder deze code in de `setup` functie de volgende code toe om de Grove-pin met de seriële poort te verbinden:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Voeg de volgende functie toe vóór de `loop` functie om de GPS-gegevens naar de seriële monitor te sturen:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Voeg in de `loop` functie de volgende code toe om gegevens uit de UART-seriële poort te lezen en de uitvoer naar de seriële monitor af te drukken:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Deze code leest gegevens uit de UART-seriële poort. De `readStringUntil` functie leest tot aan een terminatieteken, in dit geval een nieuwe regel. Hiermee wordt een volledige NMEA-zin gelezen (NMEA-zinnen eindigen met een nieuweregelteken). Zolang er gegevens uit de UART-seriële poort kunnen worden gelezen, worden deze gelezen en via de `printGPSData` functie naar de seriële monitor verzonden. Zodra er geen gegevens meer kunnen worden gelezen, wacht de `loop` functie 1 seconde (1.000 ms).

1. Bouw de code en upload deze naar de Wio Terminal.

1. Na het uploaden kun je de GPS-gegevens bekijken met de seriële monitor.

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

> 💁 Je vindt deze code in de [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) map.

😀 Het programma voor je GPS-sensor werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->