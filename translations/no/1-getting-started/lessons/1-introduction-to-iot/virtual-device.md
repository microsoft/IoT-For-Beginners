# Virtuell énkortsdatamaskin

I stedet for å kjøpe en IoT-enhet med sensorer og aktuatorer kan du bruke datamaskinen til å simulere IoT-maskinvare. Prosjektet [CounterFit](https://github.com/CounterFit-IoT/CounterFit) lar deg kjøre en app lokalt som simulerer IoT-maskinvare, for eksempel sensorer og aktuatorer, og få tilgang til sensorene og aktuatorene fra lokal Python-kode skrevet på samme måte som kode du ville skrevet på en Raspberry Pi med fysisk maskinvare.

## Oppsett

For å bruke CounterFit må du installere noe gratis programvare på datamaskinen.

### Oppgave

Installer den nødvendige programvaren.

1. Installer Python. Se [nedlastingssiden for Python](https://www.python.org/downloads/) for instruksjoner om hvordan du installerer den nyeste versjonen av Python.

1. Installer Visual Studio Code (VS Code). Dette er redigeringsprogrammet du skal bruke til å skrive koden for den virtuelle enheten din i Python. Se [dokumentasjonen for VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instruksjoner om hvordan du installerer VS Code.

    > 💁 Du kan gjerne bruke et hvilket som helst Python-IDE eller redigeringsprogram til disse leksjonene hvis du foretrekker et bestemt verktøy, men instruksjonene i leksjonene tar utgangspunkt i at du bruker VS Code.

1. Installer VS Code-utvidelsen Pylance. Dette er en utvidelse for VS Code som gir støtte for Python-språket. Se [dokumentasjonen for Pylance-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instruksjoner om hvordan du installerer denne utvidelsen i VS Code.

Instruksjoner for å installere og konfigurere CounterFit-appen blir gitt når du trenger dem i oppgaveinstruksjonene, siden den installeres separat for hvert prosjekt.

## Hello world

Det er tradisjon å begynne med en ny programmeringsspråksteknologi ved å lage en «Hello World»-applikasjon – en liten applikasjon som skriver ut noe som `"Hello World"` for å vise at alle verktøyene er riktig konfigurert.

Hello World-appen for den virtuelle IoT-maskinvaren sørger for at Python og Visual Studio Code er riktig installert. Den kobler seg også til CounterFit for de virtuelle IoT-sensorene og -aktuatorene. Den bruker ingen maskinvare; den kobler seg bare til for å bekrefte at alt fungerer.

Denne appen ligger i en mappe som heter `nightlight`, og den brukes på nytt med annen kode i senere deler av denne oppgaven for å bygge nattlysapplikasjonen.

### Konfigurer et virtuelt Python-miljø

En av de kraftige funksjonene i Python er muligheten til å installere [Pip-pakker](https://pypi.org) – dette er kodepakker som andre har skrevet og publisert på Internett. Du kan installere en Pip-pakke på datamaskinen med én kommando og deretter bruke pakken i koden din. Du skal bruke Pip til å installere en pakke som lar deg kommunisere med CounterFit.

Som standard er en pakke tilgjengelig overalt på datamaskinen når du installerer den. Dette kan føre til problemer med pakkeversjoner – for eksempel hvis en applikasjon er avhengig av en bestemt versjon av en pakke som slutter å fungere når du installerer en nyere versjon for en annen applikasjon. For å løse dette problemet kan du bruke et [virtuelt Python-miljø](https://docs.python.org/3/library/venv.html), som i praksis er en kopi av Python i en egen mappe. Når du installerer Pip-pakker, blir de installert bare i denne mappen.

> 💁 Hvis du bruker en Raspberry Pi, konfigurerte du ikke et virtuelt miljø på enheten for å håndtere Pip-pakker. I stedet bruker du globale pakker, siden Grove-pakkene installeres globalt av installasjonsskriptet.

#### Oppgave – konfigurer et virtuelt Python-miljø

Konfigurer et virtuelt Python-miljø og installer Pip-pakkene for CounterFit.

1. Kjør følgende kommando i terminalen eller på kommandolinjen, på et sted du selv velger, for å opprette en ny mappe og gå til den:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Kjør nå følgende for å opprette et virtuelt miljø i mappen `.venv` mappe

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du må kalle `python3` uttrykkelig for å opprette det virtuelle miljøet, i tilfelle du har Python 2 installert i tillegg til Python 3 (nyeste versjon). Hvis du har Python2 installert, vil kall av `python` bruke Python 2 i stedet for Python 3

1. Aktiver det virtuelle miljøet:

    * På Windows:
        * Hvis du bruker Ledetekst, eller Ledetekst via Windows Terminal, kjør:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Hvis du bruker PowerShell, kjør:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Hvis du får en feilmelding om at kjøring av skript er deaktivert på dette systemet, må du tillate kjøring av skript ved å angi en passende kjøringspolicy. Dette kan du gjøre ved å starte PowerShell som administrator og deretter kjøre følgende kommando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Skriv inn `Y` når du blir bedt om å bekrefte. Start deretter PowerShell på nytt, og prøv igjen.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Disse kommandoene må kjøres fra samme sted som du kjørte kommandoen for å opprette det virtuelle miljøet. Du trenger aldri å gå inn i `.venv` mappen. Du skal alltid kjøre aktiveringskommandoen og eventuelle kommandoer for å installere pakker eller kjøre kode fra mappen du befant deg i da du opprettet det virtuelle miljøet.

1. Når det virtuelle miljøet er aktivert, vil standardkommandoen `python` kjøre versjonen av Python som ble brukt til å opprette det virtuelle miljøet. Kjør følgende for å finne versjonen:

    ```sh
    python --version
    ```

    Utdataene skal inneholde følgende:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Python-versjonen din kan være en annen – så lenge det er versjon 3.6 eller nyere, går det bra. Hvis ikke, slett denne mappen, installer en nyere versjon av Python og prøv igjen.

1. Kjør følgende kommandoer for å installere Pip-pakkene for CounterFit. Disse pakkene omfatter hovedappen CounterFit samt tilpasningslag for Grove-maskinvare. Med disse tilpasningslagene kan du skrive kode som om du programmerte med fysiske sensorer og aktuatorer fra Grove-økosystemet, men som i stedet er koblet til virtuelle IoT-enheter.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Disse pip-pakkene installeres bare i det virtuelle miljøet, og vil ikke være tilgjengelige utenfor det.

### Skriv koden

Når det virtuelle Python-miljøet er klart, kan du skrive koden for «Hello World»-applikasjonen

#### Oppgave – skriv koden

Opprett en Python-applikasjon som skriver ut `"Hello World"` i konsollen.

1. Kjør følgende i det virtuelle miljøet fra terminalen eller kommandolinjen for å opprette en Python-fil som heter `app.py`:

    * Kjør følgende i Windows:

        ```cmd
        type nul > app.py
        ```

    * På macOS eller Linux, kjør:

        ```cmd
        touch app.py
        ```

1. Åpne den gjeldende mappen i VS Code:

    ```sh
    code .
    ```

    > 💁 Hvis terminalen viser `command not found` på macOS, betyr det at VS Code ikke er lagt til i PATH. Du kan legge VS Code til i PATH ved å følge instruksjonene i [delen om å starte fra kommandolinjen i dokumentasjonen for VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) og kjøre kommandoen etterpå. VS Code legges som standard til i PATH på Windows og Linux.

1. Når VS Code starter, aktiverer det det virtuelle Python-miljøet. Det valgte virtuelle miljøet vises i statuslinjen nederst:

    ![VS Code med det valgte virtuelle miljøet vist](../../../../../translated_images/no/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Hvis VS Code-terminalen allerede kjører når VS Code starter, er ikke det virtuelle miljøet aktivert i den. Det enkleste er å avslutte terminalen med knappen **Avslutt den aktive terminalforekomsten** knappen:

    ![VS Code-knappen «Avslutt den aktive terminalforekomsten»](../../../../../translated_images/no/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Du kan se om terminalen har det virtuelle miljøet aktivert ved at navnet på miljøet står som et prefiks i terminalledeteksten. Den kan for eksempel se slik ut:

    ```sh
    (.venv) ➜  nightlight
    ```

    Hvis du ikke har `.venv` som prefiks i ledeteksten, er det virtuelle miljøet ikke aktivt i terminalen.

1. Åpne en ny VS Code-terminal ved å velge *Terminal –> Ny terminal, eller trykke `` CTRL+` ``. Den nye terminalen laster inn det virtuelle miljøet, og kommandoen for å aktivere det vises i terminalen. Navnet på det virtuelle miljøet vises også i ledeteksten (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Åpne filen `app.py` i VS Code-utforskeren, og legg til følgende kode:

    ```python
    print('Hello World!')
    ```

    Funksjonen `print` skriver utdataene som sendes til den, i konsollen.

1. Kjør følgende i VS Code-terminalen for å kjøre Python-appen:

    ```sh
    python app.py
    ```

    Følgende vises i utdataene:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 «Hello World»-programmet fungerte!

### Koble til «maskinvaren»

Som et andre «Hello World»-trinn skal du kjøre CounterFit-appen og koble koden din til den. Dette tilsvarer virtuelt å koble IoT-maskinvare til et utviklersett.

#### Oppgave – koble til «maskinvaren»

1. Start CounterFit-appen fra VS Code-terminalen med følgende kommando:

    ```sh
    counterfit
    ```

    Appen starter og åpnes i nettleseren:

    ![The Counter Fit app running in a browser](../../../../../translated_images/no/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Legg til følgende kode øverst i `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Denne koden importerer `CounterFitConnection` klassen fra `counterfit_connection` modulen, som kommer fra Pip-pakken du installerte tidligere. Deretter oppretter den en tilkobling til CounterFit-appen som kjører på `counterfit-connection` , som er en IP-adresse du alltid kan bruke for å få tilgang til den lokale datamaskinen din `127.0.0.1`( (ofte kalt *localhost*)), på port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Du må åpne en ny VS Code-terminal ved å velge knappen **Opprett en ny integrert terminal** . Dette er fordi CounterFit-appen kjører i den gjeldende terminalen.

    ![VS Code-knappen «Opprett en ny integrert terminal»](../../../../../translated_images/no/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Kjør `app.py` filen i denne nye terminalen på samme måte som før. Statusen til CounterFit endres til **Tilkoblet** og LED-lampen tennes.

    ![CounterFit vist som tilkoblet](../../../../../translated_images/no/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Du finner denne koden i mappen [kode/virtuell-enhet](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Tilkoblingen til maskinvaren fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->