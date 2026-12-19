# Een sensor toevoegen - Wio Terminal

In dit deel van de les gebruik je de lichtsensor op je Wio Terminal.

## Hardware

De sensor voor deze les is een **lichtsensor** die een [fotodiode](https://wikipedia.org/wiki/Photodiode) gebruikt om licht om te zetten in een elektrisch signaal. Dit is een analoge sensor die een gehele waarde van 0 tot 1.023 verstuurt, die een relatieve hoeveelheid licht aangeeft en niet overeenkomt met een standaardmaateenheid zoals [lux](https://wikipedia.org/wiki/Lux).

De lichtsensor is ingebouwd in de Wio Terminal en is zichtbaar door het doorzichtige plastic venster aan de achterkant.

![De lichtsensor aan de achterkant van de Wio Terminal](../../../../../translated_images/nl/wio-light-sensor.b1f529f3c95f5165.webp)

## De lichtsensor programmeren

Het apparaat kan nu worden geprogrammeerd om de ingebouwde lichtsensor te gebruiken.

### Taak

Programmeer het apparaat.

1. Open in VS Code het nachtlampjesproject dat je in het vorige deel van deze opdracht hebt gemaakt

1. Voeg de volgende regel toe aan het einde van de `setup` functie:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Deze regel configureert de pinnen die worden gebruikt om met de sensorhardware te communiceren.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Verwijder de inhoud van de `loop` functie.

1. Voeg de volgende code toe aan de nu lege `loop` functie.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Deze code leest een analoge waarde van de `WIO_LIGHT` pin. Hiermee wordt een waarde van 0 tot 1.023 van de ingebouwde lichtsensor gelezen. Deze waarde wordt vervolgens naar de seriële poort gestuurd, zodat je deze in de Serial Monitor kunt lezen terwijl deze code wordt uitgevoerd. `Serial.print` schrijft de tekst zonder een nieuwe regel aan het einde, zodat elke regel begint met `Light value:` en eindigt met de daadwerkelijke lichtwaarde.

1. Voeg een korte vertraging van één seconde toe (1.000 ms) aan het einde van de `loop` omdat de lichtniveaus niet voortdurend hoeven te worden gecontroleerd. Een vertraging verlaagt het stroomverbruik van het apparaat.

    ```cpp
    delay(1000);
    ```

1. Sluit de Wio Terminal opnieuw aan op je computer en upload de nieuwe code zoals je eerder hebt gedaan.

1. Verbind de Serial Monitor. De lichtwaarden worden in de terminal weergegeven. Bedek de lichtsensor aan de achterkant van de Wio Terminal en haal hem weer tevoorschijn; de waarden veranderen.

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

> 💁 Je vindt deze code in de map [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Het is gelukt om een sensor aan je nachtlampjesprogramma toe te voegen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->