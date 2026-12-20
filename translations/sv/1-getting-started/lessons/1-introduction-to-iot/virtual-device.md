# Virtuell enkortsdator

I stället för att köpa en IoT-enhet tillsammans med sensorer och aktuatorer kan du använda datorn för att simulera IoT-maskinvara. Projektet [CounterFit](https://github.com/CounterFit-IoT/CounterFit) låter dig köra en app lokalt som simulerar IoT-maskinvara, till exempel sensorer och aktuatorer, och komma åt sensorerna och aktuatorerna från lokal Python-kod som skrivs på samma sätt som koden du skulle skriva på en Raspberry Pi med fysisk maskinvara.

## Konfiguration

För att använda CounterFit behöver du installera några kostnadsfria program på datorn.

### Uppgift

Installera den programvara som behövs.

1. Installera Python. Se [Pythons nedladdningssida](https://www.python.org/downloads/) för instruktioner om hur du installerar den senaste versionen av Python.

1. Installera Visual Studio Code (VS Code). Det här är redigeraren du kommer att använda för att skriva koden till din virtuella enhet i Python. Se [VS Code-dokumentationen](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) för instruktioner om hur du installerar VS Code.

    > 💁 Du kan använda valfri Python-IDE eller redigerare för de här lektionerna om du föredrar ett visst verktyg, men instruktionerna i lektionerna utgår från att du använder VS Code.

1. Installera tillägget Pylance för VS Code. Det här är ett tillägg till VS Code som ger stöd för Python. Se [dokumentationen för Pylance-tillägget](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) för instruktioner om hur du installerar det här tillägget i VS Code.

Instruktioner för att installera och konfigurera CounterFit-appen ges vid rätt tillfälle i uppgiftsinstruktionerna, eftersom den installeras separat för varje projekt.

## Hello world

När man börjar med ett nytt programmeringsspråk eller en ny teknik är det tradition att skapa ett ”Hello World”-program – ett litet program som skriver ut något, till exempel texten `"Hello World"` för att visa att alla verktyg är korrekt konfigurerade.

Hello World-appen för den virtuella IoT-maskinvaran säkerställer att Python och Visual Studio Code är korrekt installerade. Den ansluter också till CounterFit för de virtuella IoT-sensorerna och aktuatorerna. Den använder ingen maskinvara, utan ansluter bara för att bekräfta att allt fungerar.

Den här appen kommer att finnas i en mapp som heter `nightlight`, och den kommer att återanvändas med annan kod i senare delar av den här uppgiften för att bygga nattlampan.

### Konfigurera en virtuell Python-miljö

En av Pythons kraftfulla funktioner är möjligheten att installera [Pip-paket](https://pypi.org) – det är kodpaket som skrivits av andra och publicerats på internet. Du kan installera ett Pip-paket på datorn med ett enda kommando och sedan använda paketet i din kod. Du kommer att använda Pip för att installera ett paket som kommunicerar med CounterFit.

Som standard är ett paket tillgängligt överallt på datorn när du installerar det, vilket kan leda till problem med paketversioner – till exempel om ett program är beroende av en viss version av ett paket som slutar fungera när du installerar en ny version för ett annat program. För att komma runt det här problemet kan du använda en [virtuell Python-miljö](https://docs.python.org/3/library/venv.html), som i praktiken är en kopia av Python i en särskild mapp. När du installerar Pip-paket installeras de bara i den mappen.

> 💁 Om du använder en Raspberry Pi har du inte konfigurerat en virtuell miljö på enheten för att hantera Pip-paket. I stället använder du globala paket, eftersom Grove-paketen installeras globalt av installationsskriptet.

#### Uppgift – konfigurera en virtuell Python-miljö

Konfigurera en virtuell Python-miljö och installera Pip-paketen för CounterFit.

1. Kör följande kommando från terminalen eller kommandoraden på en plats du själv väljer för att skapa en ny katalog och gå till den:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Kör sedan följande för att skapa en virtuell miljö i `.venv` mappen

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du måste uttryckligen anropa `python3` för att skapa den virtuella miljön, ifall du har Python 2 installerat utöver Python 3 (den senaste versionen). Om du har Python 2 installerat innebär det att `python` använder Python 2 i stället för Python 3

1. Aktivera den virtuella miljön:

    * I Windows:
        * Om du använder Kommandotolken, eller Kommandotolken via Windows Terminal, kör du:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Om du använder PowerShell kör du:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Om du får ett felmeddelande om att skriptkörning är inaktiverad på systemet måste du aktivera skriptkörning genom att ange en lämplig körningspolicy. Det gör du genom att starta PowerShell som administratör och sedan köra följande kommando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Skriv `Y` när du ombeds bekräfta. Starta sedan om PowerShell och försök igen.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Kör de här kommandona från samma plats som du körde kommandot för att skapa den virtuella miljön. Du behöver aldrig gå in i `.venv` mappen. Kör alltid aktiveringskommandot och eventuella kommandon för att installera paket eller köra kod från den mapp där du skapade den virtuella miljön.

1. När den virtuella miljön har aktiverats kör standardkommandot `python` den version av Python som användes för att skapa den virtuella miljön. Kör följande för att visa versionen:

    ```sh
    python --version
    ```

    Utdata ska innehålla följande:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Din Python-version kan skilja sig – så länge det är version 3.6 eller senare går det bra. Om inte, tar du bort mappen, installerar en nyare version av Python och försöker igen.

1. Kör följande kommandon för att installera Pip-paketen för CounterFit. Paketen innehåller både CounterFit-appen och anpassningslager för Grove-maskinvara. Med de här anpassningslagren kan du skriva kod som om du programmerade med fysiska sensorer och aktuatorer från Grove-ekosystemet, men i stället anslutna till virtuella IoT-enheter.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    De här Pip-paketen installeras bara i den virtuella miljön och är inte tillgängliga utanför den.

### Skriv koden

När den virtuella Python-miljön är klar kan du skriva koden till programmet ”Hello World”.

#### Uppgift – skriv koden

Skapa ett Python-program som skriver ut `"Hello World"` i konsolen.

1. Kör följande kommando inifrån den virtuella miljön i terminalen eller på kommandoraden för att skapa en Python-fil som heter `app.py`:

    * Kör följande i Windows:

        ```cmd
        type nul > app.py
        ```

    * Kör följande i macOS eller Linux:

        ```cmd
        touch app.py
        ```

1. Öppna den aktuella mappen i VS Code:

    ```sh
    code .
    ```

    > 💁 Om terminalen visar `command not found` i macOS betyder det att VS Code inte har lagts till i din PATH. Du kan lägga till VS Code i din PATH genom att följa instruktionerna i avsnittet [Starta från kommandoraden i VS Code-dokumentationen](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) och sedan köra kommandot. I Windows och Linux läggs VS Code till i din PATH som standard.

1. När VS Code startar aktiveras den virtuella Python-miljön. Den valda virtuella miljön visas i statusfältet längst ned:

    ![VS Code visar den valda virtuella miljön](../../../../../translated_images/sv/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Om VS Code-terminalen redan körs när VS Code startar är den virtuella miljön inte aktiverad där. Det enklaste är att stänga terminalen med knappen **Avsluta den aktiva terminalinstansen** :

    ![VS Code-knappen Avsluta den aktiva terminalinstansen](../../../../../translated_images/sv/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Du kan se om den virtuella miljön är aktiverad i terminalen genom att miljöns namn visas som ett prefix i terminalprompten. Det kan till exempel se ut så här:

    ```sh
    (.venv) ➜  nightlight
    ```

    Om du inte ser `.venv` som prefix i prompten är den virtuella miljön inte aktiv i terminalen.

1. Öppna en ny VS Code-terminal genom att välja *Terminal –> Ny terminal, eller genom att trycka på `` CTRL+` ``. Den nya terminalen läser in den virtuella miljön, och kommandot för att aktivera den visas i terminalen. Miljöns namn visas också i prompten (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Öppna filen `app.py` i VS Code-utforskaren och lägg till följande kod:

    ```python
    print('Hello World!')
    ```

    Funktionen `print` skriver ut det som skickas till den i konsolen.

1. Kör följande kommando i VS Code-terminalen för att köra Python-appen:

    ```sh
    python app.py
    ```

    Följande visas i utdata:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Ditt ”Hello World”-program lyckades!

### Anslut ”maskinvaran”

Som ett andra steg med ”Hello World” kör du CounterFit-appen och ansluter koden till den. Det här motsvarar virtuellt att ansluta IoT-maskinvara till ett utvecklingskort.

#### Uppgift – anslut ”maskinvaran”

1. Starta CounterFit-appen från VS Code-terminalen med följande kommando:

    ```sh
    counterfit
    ```

    Appen startar och öppnas i webbläsaren:

    ![The Counter Fit app running in a browser](../../../../../translated_images/sv/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Lägg till följande kod överst i `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Den här koden importerar `CounterFitConnection` klassen från `counterfit_connection` modulen, som kommer från Pip-paketet som du installerade tidigare. Därefter initierar den en anslutning till CounterFit-appen som körs på `counterfit-connection` , vilket är en IP-adress som du alltid kan använda för att komma åt din lokala dator `127.0.0.1`, som ofta (kallas *localhost*), på port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Du måste öppna en ny VS Code-terminal genom att välja knappen **Skapa en ny integrerad terminal** . Det beror på att CounterFit-appen körs i den aktuella terminalen.

    ![VS Code-knappen Skapa en ny integrerad terminal](../../../../../translated_images/sv/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Kör i den nya terminalen filen `app.py` som tidigare. CounterFits status ändras till **Ansluten** och LED-lampan tänds.

    ![CounterFit visas som ansluten](../../../../../translated_images/sv/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Du hittar koden i mappen [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Anslutningen till maskinvaran lyckades!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->