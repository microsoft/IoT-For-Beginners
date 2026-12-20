# Virtuele computer met één printplaat

In plaats van een IoT-apparaat en sensoren en actuatoren aan te schaffen, kun je je computer gebruiken om IoT-hardware te simuleren. Met het [CounterFit-project](https://github.com/CounterFit-IoT/CounterFit) kun je lokaal een app uitvoeren die IoT-hardware, zoals sensoren en actuatoren, simuleert. Je kunt de sensoren en actuatoren benaderen vanuit lokale Python-code die op dezelfde manier is geschreven als code die je op een Raspberry Pi met fysieke hardware zou schrijven.

## Installatie

Om CounterFit te gebruiken, moet je gratis software op je computer installeren.

### Taak

Installeer de vereiste software.

1. Installeer Python. Raadpleeg de [downloadpagina van Python](https://www.python.org/downloads/) voor instructies over het installeren van de nieuwste versie van Python.

1. Installeer Visual Studio Code (VS Code). Dit is de editor die je gebruikt om de code voor je virtuele apparaat in Python te schrijven. Raadpleeg de [documentatie van VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) voor instructies over het installeren van VS Code.

    > 💁 Je mag voor deze lessen elke Python-IDE of editor gebruiken als je een voorkeur hebt. De lessen bevatten echter instructies voor het gebruik van VS Code.

1. Installeer de VS Code-extensie Pylance. Deze extensie biedt Python-taalondersteuning voor VS Code. Raadpleeg de [documentatie van de Pylance-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) voor instructies over het installeren van deze extensie in VS Code.

De instructies voor het installeren en configureren van de CounterFit-app worden op het juiste moment in de opdrachtinstructies gegeven, omdat de app per project wordt geïnstalleerd.

## Hallo wereld

Het is gebruikelijk om bij het beginnen met een nieuwe programmeertaal of technologie een toepassing 'Hallo wereld' te maken: een kleine toepassing die bijvoorbeeld de tekst `"Hello World"` weergeeft om te laten zien dat alle hulpmiddelen correct zijn geconfigureerd.

Met de toepassing Hallo wereld voor virtuele IoT-hardware controleer je of Python en Visual Studio Code correct zijn geïnstalleerd. De toepassing maakt ook verbinding met CounterFit voor de virtuele IoT-sensoren en -actuatoren. Er wordt geen hardware gebruikt; de verbinding dient alleen om te controleren of alles werkt.

Deze toepassing staat in een map met de naam `nightlight`, en wordt in latere delen van deze opdracht opnieuw gebruikt met andere code om de nachtlampje-toepassing te bouwen.

### Een virtuele Python-omgeving configureren

Een van de krachtige functies van Python is de mogelijkheid om [Pip-pakketten](https://pypi.org) te installeren. Dit zijn codepakketten die door anderen zijn geschreven en op internet zijn gepubliceerd. Je kunt een Pip-pakket met één opdracht op je computer installeren en het vervolgens in je code gebruiken. Je gebruikt Pip om een pakket te installeren waarmee je met CounterFit kunt communiceren.

Standaard is een pakket na installatie overal op je computer beschikbaar. Dit kan problemen met pakketversies veroorzaken, bijvoorbeeld wanneer een toepassing afhankelijk is van een versie van een pakket die niet meer werkt nadat je voor een andere toepassing een nieuwere versie hebt geïnstalleerd. Je kunt dit probleem omzeilen met een [virtuele Python-omgeving](https://docs.python.org/3/library/venv.html): in feite een kopie van Python in een aparte map. Wanneer je Pip-pakketten installeert, worden ze alleen in die map geïnstalleerd.

> 💁 Als je een Raspberry Pi gebruikt, heb je op dat apparaat geen virtuele omgeving ingesteld voor het beheren van Pip-pakketten. In plaats daarvan gebruik je globale pakketten, omdat de Grove-pakketten door het installatiescript globaal worden geïnstalleerd.

#### Taak - een virtuele Python-omgeving configureren

Configureer een virtuele Python-omgeving en installeer de Pip-pakketten voor CounterFit.

1. Voer vanuit je terminal of opdrachtregel op een locatie naar keuze de volgende opdracht uit om een nieuwe map te maken en ernaartoe te gaan:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Voer nu het volgende uit om een virtuele omgeving te maken in de map `.venv` map

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Je moet expliciet `python3` aanroepen om de virtuele omgeving te maken, voor het geval je naast Python 3 ook Python 2 hebt geïnstalleerd (de nieuwste versie). Als je Python 2 hebt geïnstalleerd en `python` aanroept, wordt Python 2 gebruikt in plaats van Python 3

1. Activeer de virtuele omgeving:

    * In Windows:
        * Voer in de opdrachtprompt of de opdrachtprompt in Windows Terminal het volgende uit:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Voer in PowerShell het volgende uit:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Als je een foutmelding krijgt dat het uitvoeren van scripts op dit systeem is uitgeschakeld, moet je het uitvoeren van scripts toestaan door een geschikt uitvoeringsbeleid in te stellen. Dit doe je door PowerShell als beheerder te starten en vervolgens de volgende opdracht uit te voeren:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Voer `Y` in wanneer je om bevestiging wordt gevraagd. Start PowerShell daarna opnieuw en probeer het nogmaals.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Voer deze opdrachten uit vanaf dezelfde locatie als waar je de opdracht hebt uitgevoerd om de virtuele omgeving te maken. Je hoeft nooit naar de map `.venv` te navigeren. Voer de activeringsopdracht en alle opdrachten voor het installeren van pakketten of uitvoeren van code altijd uit vanuit de map waarin je de virtuele omgeving hebt gemaakt.

1. Nadat de virtuele omgeving is geactiveerd, voert de standaardopdracht `python` de versie van Python uit die is gebruikt om de virtuele omgeving te maken. Voer het volgende uit om de versie op te vragen:

    ```sh
    python --version
    ```

    De uitvoer moet het volgende bevatten:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Je Python-versie kan anders zijn; als het versie 3.6 of hoger is, is alles in orde. Zo niet, verwijder dan deze map, installeer een nieuwere versie van Python en probeer het opnieuw.

1. Voer de volgende opdrachten uit om de Pip-pakketten voor CounterFit te installeren. Deze pakketten omvatten de CounterFit-app zelf en shims voor Grove-hardware. Met deze shims kun je code schrijven alsof je fysieke sensoren en actuatoren uit het Grove-ecosysteem programmeert, maar dan verbonden met virtuele IoT-apparaten.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Deze Pip-pakketten worden alleen in de virtuele omgeving geïnstalleerd en zijn daarbuiten niet beschikbaar.

### De code schrijven

Wanneer de virtuele Python-omgeving klaar is, kun je de code voor de toepassing 'Hallo wereld' schrijven

#### Taak - de code schrijven

Maak een Python-toepassing die `"Hello World"` naar de console afdrukt.

1. Voer vanuit je terminal of opdrachtregel in de virtuele omgeving het volgende uit om een Python-bestand te maken met de naam `app.py`:

    * Voer in Windows het volgende uit:

        ```cmd
        type nul > app.py
        ```

    * Voer in macOS of Linux het volgende uit:

        ```cmd
        touch app.py
        ```

1. Open de huidige map in VS Code:

    ```sh
    code .
    ```

    > 💁 Als je terminal `command not found` teruggeeft in macOS, betekent dit dat VS Code niet aan je PATH is toegevoegd. Je kunt VS Code aan je PATH toevoegen door de instructies te volgen in het onderdeel [Starten vanaf de opdrachtregel van de VS Code-documentatie](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) en daarna de opdracht uit te voeren. In Windows en Linux wordt VS Code standaard aan je PATH toegevoegd.

1. Wanneer VS Code wordt gestart, activeert het de virtuele Python-omgeving. De geselecteerde virtuele omgeving wordt weergegeven in de statusbalk onderaan:

    ![VS Code met de geselecteerde virtuele omgeving](../../../../../translated_images/nl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Als de VS Code-terminal al actief is wanneer VS Code wordt gestart, is de virtuele omgeving daarin niet geactiveerd. De eenvoudigste oplossing is de terminal te beëindigen met de knop **Actieve terminalinstantie beëindigen** :

    ![Knop Actieve terminalinstantie beëindigen in VS Code](../../../../../translated_images/nl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Je kunt zien of de virtuele omgeving in de terminal is geactiveerd: de naam van de virtuele omgeving staat dan als voorvoegsel in de terminalprompt. Bijvoorbeeld:

    ```sh
    (.venv) ➜  nightlight
    ```

    Als `.venv` niet als voorvoegsel in de prompt staat, is de virtuele omgeving niet actief in de terminal.

1. Open een nieuwe VS Code-terminal door *Terminal -> Nieuwe terminal te selecteren of op `` CTRL+` ``te drukken. In de nieuwe terminal wordt de virtuele omgeving geladen en verschijnt de opdracht om deze te activeren. De naam van de virtuele omgeving staat ook in de prompt (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Open het `app.py` bestand in de VS Code-verkenner en voeg de volgende code toe:

    ```python
    print('Hello World!')
    ```

    De `print` functie drukt alles wat eraan wordt doorgegeven af naar de console.

1. Voer vanuit de VS Code-terminal het volgende uit om je Python-app uit te voeren:

    ```sh
    python app.py
    ```

    De uitvoer ziet er als volgt uit:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Je programma 'Hallo wereld' is geslaagd!

### De 'hardware' verbinden

Als tweede stap van 'Hallo wereld' voer je de CounterFit-app uit en verbind je je code ermee. Dit is het virtuele equivalent van het aansluiten van IoT-hardware op een ontwikkelbord.

#### Taak - de 'hardware' verbinden

1. Start de CounterFit-app vanuit de VS Code-terminal met de volgende opdracht:

    ```sh
    counterfit
    ```

    De app wordt gestart en geopend in je webbrowser:

    ![The Counter Fit app running in a browser](../../../../../translated_images/nl/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Voeg de volgende code bovenaan `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Deze code importeert de `CounterFitConnection` klasse uit de `counterfit_connection` module, die afkomstig is uit het `counterfit-connection` Pip-pakket dat je eerder hebt geïnstalleerd. Vervolgens wordt een verbinding gemaakt met de CounterFit-app, die actief is op `127.0.0.1`, een IP-adres dat je altijd kunt gebruiken om je lokale computer te benaderen (vaak aangeduid als *localhost*), op poort 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Je moet een nieuwe VS Code-terminal openen door de knop **Een nieuwe geïntegreerde terminal maken** te selecteren. Dit is nodig omdat de CounterFit-app in de huidige terminal wordt uitgevoerd.

    ![Knop Een nieuwe geïntegreerde terminal maken in VS Code](../../../../../translated_images/nl/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Voer in deze nieuwe terminal het `app.py` bestand opnieuw uit, zoals eerder. De status van CounterFit verandert in **Verbonden** en de led gaat branden.

    ![CounterFit geeft aan dat er verbinding is](../../../../../translated_images/nl/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Je vindt deze code in de map [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 De verbinding met de hardware is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->