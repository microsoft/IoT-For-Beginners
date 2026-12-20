# Een nachtlampje bouwen - Virtuele IoT-hardware

In dit deel van de les voeg je een led toe aan je virtuele IoT-apparaat en gebruik je deze om een nachtlampje te maken.

## Virtuele hardware

Het nachtlampje heeft één actuator nodig, die je aanmaakt in de CounterFit-app.

De actuator is een **led**. In een fysiek IoT-apparaat zou dit een [lichtgevende diode](https://wikipedia.org/wiki/Light-emitting_diode) zijn die licht uitstraalt wanneer er stroom doorheen loopt. Dit is een digitale actuator met 2 toestanden: aan en uit. Door de waarde 1 te verzenden, gaat de led aan; met 0 gaat deze uit.

De logica van het nachtlampje in pseudocode is:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### De actuator toevoegen aan CounterFit

Als je een virtuele led wilt gebruiken, moet je deze toevoegen aan de CounterFit-app

#### Taak - de actuator toevoegen aan CounterFit

Voeg de led toe aan de CounterFit-app.

1. Zorg ervoor dat de CounterFit-webapp nog actief is vanuit het vorige deel van deze opdracht. Start de app zo nodig en voeg de lichtsensor opnieuw toe.

1. Een led aanmaken:

    1. In het *Actuator maken* vak in het deelvenster *Actuator* open je de vervolgkeuzelijst *Actuatortype* en selecteer je *Led*.

    1. Stel de *Pin* in op *5*

    1. Selecteer de knop **Toevoegen** om de led op pin 5 aan te maken

    ![De ledinstellingen](../../../../../translated_images/nl/counterfit-create-led.ba9db1c9b8c622a6.webp)

    De led wordt aangemaakt en verschijnt in de lijst met actuators.

    ![De aangemaakte led](../../../../../translated_images/nl/counterfit-led.c0ab02de6d256ad8.webp)

    Nadat de led is aangemaakt, kun je de kleur wijzigen met de *Kleur* kiezer. Selecteer de knop **Instellen** om de kleur te wijzigen nadat je deze hebt geselecteerd.

### Het nachtlampje programmeren

Je kunt het nachtlampje nu programmeren met de CounterFit-lichtsensor en de led.

#### Taak - het nachtlampje programmeren

Programmeer het nachtlampje.

1. Open in VS Code het nachtlampjesproject dat je in het vorige deel van deze opdracht hebt gemaakt. Sluit de terminal af en maak deze opnieuw aan, zodat je zeker weet dat deze zo nodig de virtuele omgeving gebruikt.

1. Open het `app.py` bestand

1. Voeg de volgende code toe aan het `app.py` bestand om verbinding te maken en een vereiste bibliotheek te importeren. Voeg deze bovenaan toe, onder de andere `import` regels.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    De `from counterfit_shims_grove.grove_led import GroveLed` instructie importeert de `GroveLed` uit de CounterFit Grove shim Python-bibliotheken. Deze bibliotheek bevat code voor interactie met een led die in de CounterFit-app is aangemaakt.

1. Voeg de volgende code na de `light_sensor` declaratie toe om een instantie aan te maken van de klasse die de led beheert:

    ```python
    led = GroveLed(5)
    ```

    De regel `led = GroveLed(5)` maakt een instantie aan van de `GroveLed` klasse en verbindt deze met pin **5** - de CounterFit Grove-pin waarmee de led is verbonden.

1. Voeg een controle toe binnen de `while` lus, vóór de `time.sleep` om het lichtniveau te controleren en de led aan of uit te zetten:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Deze code controleert de `light` waarde. Als deze lager is dan 300, wordt de `on` methode van de `GroveLed` klasse aangeroepen, die een digitale waarde van 1 naar de led stuurt en deze inschakelt. Als de lichtwaarde groter is dan of gelijk is aan 300, wordt de `off` methode aangeroepen, die een digitale waarde van 0 naar de led stuurt en deze uitschakelt.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Voer vanuit de VS Code-terminal het volgende uit om je Python-app te starten:

    ```sh
    python3 app.py
    ```

    De lichtwaarden worden weergegeven in de console.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Wijzig de *Waarde-* of de *Willekeurige* instellingen om het lichtniveau boven en onder 300 te variëren. De led gaat aan en uit.

![De led in de CounterFit-app die aan en uit gaat wanneer het lichtniveau verandert](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Je vindt deze code in de map [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Je programma voor het nachtlampje werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->