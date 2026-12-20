# Virtuel enkeltkortcomputer

I stedet for at købe en IoT-enhed sammen med sensorer og aktuatorer kan du bruge din computer til at simulere IoT-hardware. Projektet [CounterFit](https://github.com/CounterFit-IoT/CounterFit) giver dig mulighed for at køre en app lokalt, som simulerer IoT-hardware såsom sensorer og aktuatorer, og få adgang til sensorerne og aktuatorerne fra lokal Python-kode, der er skrevet på samme måde som den kode, du ville skrive på en Raspberry Pi med fysisk hardware.

## Opsætning

For at bruge CounterFit skal du installere noget gratis software på din computer.

### Opgave

Installer den nødvendige software.

1. Installer Python. Se [Pythons downloads-side](https://www.python.org/downloads/) for vejledning i, hvordan du installerer den nyeste version af Python.

1. Installer Visual Studio Code (VS Code). Dette er den editor, du skal bruge til at skrive koden til din virtuelle enhed i Python. Se [dokumentationen til VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for vejledning i, hvordan du installerer VS Code.

    > 💁 Du kan frit bruge et hvilket som helst Python-IDE eller en hvilken som helst editor til disse lektioner, hvis du foretrækker et bestemt værktøj, men vejledningen i lektionerne tager udgangspunkt i VS Code.

1. Installer VS Code-udvidelsen Pylance. Dette er en udvidelse til VS Code, der giver understøttelse af Python-sproget. Se [dokumentationen til Pylance-udvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for vejledning i, hvordan du installerer denne udvidelse i VS Code.

Vejledningen til installation og konfiguration af CounterFit-appen gives på det relevante tidspunkt i opgavevejledningen, da den installeres separat for hvert projekt.

## Hej verden

Det er traditionelt, når man begynder at lære et nyt programmeringssprog eller en ny teknologi, at oprette et 'Hej verden'-program – et lille program, der udskriver noget i stil med teksten `"Hello World"` for at vise, at alle værktøjerne er konfigureret korrekt.

Hej verden-appen til den virtuelle IoT-hardware sikrer, at Python og Visual Studio Code er installeret korrekt. Den opretter også forbindelse til CounterFit for de virtuelle IoT-sensorer og -aktuatorer. Den bruger ikke hardware; den opretter blot forbindelse for at bekræfte, at alt fungerer.

Denne app ligger i en mappe kaldet `nightlight`, og den genbruges med forskellig kode i senere dele af denne opgave til at bygge natlampen.

### Konfigurer et virtuelt Python-miljø

En af Pythons stærke funktioner er muligheden for at installere [Pip-pakker](https://pypi.org) – det er kodepakker, som andre har skrevet og udgivet på internettet. Du kan installere en Pip-pakke på din computer med én kommando og derefter bruge pakken i din kode. Du skal bruge Pip til at installere en pakke, der kommunikerer med CounterFit.

Som standard er en pakke tilgængelig overalt på din computer, når du installerer den, og det kan føre til problemer med pakkeversioner – for eksempel hvis et program afhænger af en version af en pakke, der holder op med at fungere, når du installerer en ny version til et andet program. For at løse dette problem kan du bruge et [virtuelt Python-miljø](https://docs.python.org/3/library/venv.html), som i bund og grund er en kopi af Python i en særskilt mappe. Når du installerer Pip-pakker, installeres de kun i den mappe.

> 💁 Hvis du bruger en Raspberry Pi, har du ikke konfigureret et virtuelt miljø på den enhed til at administrere Pip-pakker. I stedet bruger du globale pakker, da Grove-pakkerne installeres globalt af installationsscriptet.

#### Opgave – konfigurer et virtuelt Python-miljø

Konfigurer et virtuelt Python-miljø, og installer Pip-pakkerne til CounterFit.

1. Kør følgende fra din terminal eller kommandolinje på et valgfrit sted for at oprette en ny mappe og navigere til den:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Kør nu følgende for at oprette et virtuelt miljø i mappen `.venv` mappe

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du skal kalde `python3` udtrykkeligt for at oprette det virtuelle miljø, hvis du har Python 2 installeret ud over Python 3 (den nyeste version). Hvis du har Python 2 installeret, vil kald af `python` bruge Python 2 i stedet for Python 3

1. Aktivér det virtuelle miljø:

    * På Windows:
        * Hvis du bruger Kommandoprompt eller Kommandoprompt via Windows Terminal, skal du køre:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Hvis du bruger PowerShell, skal du køre:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Hvis du får en fejl om, at kørsel af scripts er deaktiveret på dette system, skal du aktivere kørsel af scripts ved at angive en passende udførelsespolitik. Det gør du ved at starte PowerShell som administrator og derefter køre følgende kommando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Skriv `Y` , når du bliver bedt om at bekræfte. Start derefter PowerShell igen, og prøv igen.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Disse kommandoer skal køres fra det samme sted, hvor du kørte kommandoen for at oprette det virtuelle miljø. Du behøver aldrig at navigere ind i mappen `.venv` ; du skal altid køre aktiveringskommandoen samt alle kommandoer til installation af pakker eller kørsel af kode fra den mappe, hvor du oprettede det virtuelle miljø.

1. Når det virtuelle miljø er aktiveret, vil standardkommandoen `python` køre den version af Python, der blev brugt til at oprette det virtuelle miljø. Kør følgende for at få vist versionen:

    ```sh
    python --version
    ```

    Outputtet bør indeholde følgende:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Din Python-version kan være anderledes – så længe det er version 3.6 eller nyere, er alt i orden. Hvis ikke, skal du slette denne mappe, installere en nyere version af Python og prøve igen.

1. Kør følgende kommandoer for at installere Pip-pakkerne til CounterFit. Disse pakker omfatter både selve CounterFit-appen og shim-pakker til Grove-hardware. Shim-pakkerne giver dig mulighed for at skrive kode, som om du programmerede med fysiske sensorer og aktuatorer fra Grove-økosystemet, men tilsluttet virtuelle IoT-enheder.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Disse Pip-pakker installeres kun i det virtuelle miljø og er ikke tilgængelige uden for det.

### Skriv koden

Når det virtuelle Python-miljø er klar, kan du skrive koden til 'Hej verden'-programmet

#### Opgave – skriv koden

Opret et Python-program, der udskriver `"Hello World"` i konsollen.

1. Kør følgende fra din terminal eller kommandolinje i det virtuelle miljø for at oprette en Python-fil med navnet `app.py`:

    * Kør følgende i Windows:

        ```cmd
        type nul > app.py
        ```

    * Kør følgende i macOS eller Linux:

        ```cmd
        touch app.py
        ```

1. Åbn den aktuelle mappe i VS Code:

    ```sh
    code .
    ```

    > 💁 Hvis din terminal returnerer `command not found` i macOS, betyder det, at VS Code ikke er blevet føjet til din PATH. Du kan føje VS Code til din PATH ved at følge vejledningen i afsnittet [Start fra kommandolinjen i dokumentationen til VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) og derefter køre kommandoen. I Windows og Linux føjes VS Code som standard til din PATH.

1. Når VS Code starter, aktiverer det det virtuelle Python-miljø. Det valgte virtuelle miljø vises i statuslinjen nederst:

    ![VS Code med det valgte virtuelle miljø vist](../../../../../translated_images/da/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Hvis VS Code-terminalen allerede kører, når VS Code starter, er det virtuelle miljø ikke aktiveret i den. Det nemmeste er at lukke terminalen med knappen **Afslut den aktive terminalforekomst** knap:

    ![VS Code-knappen Afslut den aktive terminalforekomst](../../../../../translated_images/da/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Du kan se, om det virtuelle miljø er aktiveret i terminalen, ved at navnet på det virtuelle miljø står som præfiks i terminalprompten. Det kan for eksempel se sådan ud:

    ```sh
    (.venv) ➜  nightlight
    ```

    Hvis `.venv` ikke står som præfiks i prompten, er det virtuelle miljø ikke aktivt i terminalen.

1. Åbn en ny VS Code-terminal ved at vælge *Terminal –> Ny terminal eller trykke på `` CTRL+` ``. Den nye terminal indlæser det virtuelle miljø, og kommandoen til aktivering vises i terminalen. Navnet på det virtuelle miljø vises også i prompten (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Åbn filen `app.py` i VS Code-stifinderen, og tilføj følgende kode:

    ```python
    print('Hello World!')
    ```

    Funktionen `print` udskriver det, der gives til den, i konsollen.

1. Kør følgende i VS Code-terminalen for at starte dit Python-program:

    ```sh
    python app.py
    ```

    Følgende vises i outputtet:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Dit 'Hej verden'-program lykkedes!

### Tilslut 'hardwaren'

Som det andet 'Hej verden'-trin skal du køre CounterFit-appen og forbinde din kode til den. Dette er den virtuelle pendant til at tilslutte noget IoT-hardware til et udviklingssæt.

#### Opgave – tilslut 'hardwaren'

1. Start CounterFit-appen med følgende kommando fra VS Code-terminalen:

    ```sh
    counterfit
    ```

    Appen starter og åbnes i din webbrowser:

    ![The Counter Fit app running in a browser](../../../../../translated_images/da/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Tilføj følgende kode øverst i `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Denne kode importerer klassen `CounterFitConnection` fra modulet `counterfit_connection` , som kommer fra Pip-pakken `counterfit-connection` , du installerede tidligere. Derefter initialiseres en forbindelse til CounterFit-appen, der kører på `127.0.0.1`, hvilket er en IP-adresse, du altid kan bruge til at få adgang til din lokale computer (ofte kaldet *localhost*), på port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Du skal åbne en ny VS Code-terminal ved at vælge knappen **Opret en ny integreret terminal** . Det skyldes, at CounterFit-appen kører i den aktuelle terminal.

    ![VS Code-knappen Opret en ny integreret terminal](../../../../../translated_images/da/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Kør filen `app.py` i denne nye terminal som før. Status for CounterFit ændres til **Tilsluttet** , og LED'en lyser.

    ![CounterFit vist som tilsluttet](../../../../../translated_images/da/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Du kan finde denne kode i mappen [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Forbindelsen til hardwaren lykkedes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->