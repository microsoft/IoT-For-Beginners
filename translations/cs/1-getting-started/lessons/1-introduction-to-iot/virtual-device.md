# Virtuální jednodeskový počítač

Místo nákupu zařízení IoT spolu se senzory a akčními členy můžete pomocí počítače simulovat hardware IoT. Projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit) umožňuje spouštět lokálně aplikaci, která simuluje hardware IoT, například senzory a akční členy, a přistupovat k senzorům a akčním členům z místního kódu v Pythonu. Ten se píše stejně jako kód, který byste napsali pro Raspberry Pi s fyzickým hardwarem.

## Nastavení

Abyste mohli používat CounterFit, budete si muset do počítače nainstalovat několik bezplatných programů.

### Úloha

Nainstalujte požadovaný software.

1. Nainstalujte Python. Pokyny najdete na stránce [ke stažení Pythonu](https://www.python.org/downloads/) . Najdete tam pokyny k instalaci nejnovější verze Pythonu.

1. Nainstalujte Visual Studio Code (VS Code). V tomto editoru budete psát kód virtuálního zařízení v Pythonu. Pokyny najdete v [dokumentaci k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) . Najdete tam pokyny k instalaci VS Code.

    > 💁 Pokud dáváte přednost jinému nástroji, můžete v těchto lekcích použít libovolné IDE nebo editor pro Python. Pokyny v lekcích ale vycházejí z používání VS Code.

1. Nainstalujte rozšíření Pylance pro VS Code. Toto rozšíření poskytuje podporu jazyka Python ve VS Code. Pokyny najdete v [dokumentaci k rozšíření Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) . Najdete tam pokyny k instalaci tohoto rozšíření ve VS Code.

Pokyny k instalaci a konfiguraci aplikace CounterFit budou uvedeny v příslušné části zadání, protože se instaluje zvlášť pro každý projekt.

## Hello world

Při seznamování s novým programovacím jazykem nebo technologií je zvykem vytvořit aplikaci „Hello World“ – malou aplikaci, která vypíše například text `"Hello World"` a ověřit tak, že jsou všechny nástroje správně nakonfigurovány.

Aplikace Hello World pro virtuální hardware IoT ověří, že máte správně nainstalovaný Python a Visual Studio Code. Připojí se také k aplikaci CounterFit pro virtuální senzory a akční členy IoT. Nebude používat žádný hardware; pouze se připojí, aby ověřila, že vše funguje.

Tato aplikace bude ve složce pojmenované `nightlight`a v dalších částech tohoto zadání ji znovu použijete s jiným kódem k vytvoření nočního světla.

### Nastavení virtuálního prostředí Pythonu

Jednou z výkonných funkcí Pythonu je možnost instalovat [balíčky Pip](https://pypi.org) – tedy balíčky kódu, které napsali jiní lidé a zveřejnili na internetu. Balíček Pip můžete nainstalovat do počítače jediným příkazem a pak ho použít ve svém kódu. Pomocí Pip nainstalujete balíček pro komunikaci s CounterFit.

Ve výchozím nastavení je nainstalovaný balíček dostupný všude v počítači, což může vést k problémům s verzemi balíčků – například když aplikace závisí na jedné verzi balíčku, která přestane fungovat po instalaci novější verze pro jinou aplikaci. Tento problém můžete obejít pomocí [virtuálního prostředí Pythonu](https://docs.python.org/3/library/venv.html), což je v podstatě kopie Pythonu ve vyhrazené složce. Nainstalované balíčky Pip se pak ukládají pouze do této složky.

> 💁 Pokud používáte Raspberry Pi, nenastavovali jste na tomto zařízení virtuální prostředí pro správu balíčků Pip. Místo toho používáte globální balíčky, protože balíčky Grove instaluje globálně instalační skript.

#### Úloha – nastavení virtuálního prostředí Pythonu

Nastavte virtuální prostředí Pythonu a nainstalujte balíčky Pip pro CounterFit.

1. V terminálu nebo příkazovém řádku spusťte na libovolném místě následující příkaz, kterým vytvoříte nový adresář a přejdete do něj:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Pak spusťte následující příkaz a vytvořte virtuální prostředí ve složce `.venv` složce

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Je třeba explicitně zavolat `python3` a vytvořit tak virtuální prostředí, pro případ, že máte vedle Pythonu 3 nainstalovaný také Python 2 (nejnovější verzi). Pokud máte nainstalovaný Python2 a zavoláte `python` , použije se Python 2 místo Pythonu 3

1. Aktivujte virtuální prostředí:

    * V systému Windows:
        * Pokud používáte příkazový řádek nebo příkazový řádek v terminálu Windows, spusťte:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Pokud používáte PowerShell, spusťte:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Pokud se zobrazí chyba, že jsou v tomto systému zakázány skripty, budete muset jejich spouštění povolit nastavením příslušných zásad spouštění. Uděláte to tak, že spustíte PowerShell jako správce a pak zadáte následující příkaz:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Zadejte `Y` po zobrazení výzvy k potvrzení. Potom znovu spusťte PowerShell a zkuste to znovu.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Tyto příkazy spouštějte ze stejného umístění, ve kterém jste zadali příkaz pro vytvoření virtuálního prostředí. Do složky `.venv` nemusíte nikdy přecházet; příkaz pro aktivaci i příkazy k instalaci balíčků nebo spuštění kódu byste měli vždy zadávat ve složce, ve které jste virtuální prostředí vytvořili.

1. Po aktivaci virtuálního prostředí bude výchozí příkaz `python` spouštět verzi Pythonu, pomocí které bylo virtuální prostředí vytvořeno. Verzi zjistíte spuštěním následujícího příkazu:

    ```sh
    python --version
    ```

    Výstup by měl obsahovat následující:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Vaše verze Pythonu se může lišit – pokud je to verze 3.6 nebo novější, je vše v pořádku. Pokud ne, odstraňte tuto složku, nainstalujte novější verzi Pythonu a zkuste to znovu.

1. Spuštěním následujících příkazů nainstalujte balíčky Pip pro CounterFit. Tyto balíčky zahrnují hlavní aplikaci CounterFit i adaptéry pro hardware Grove. Díky těmto adaptérům můžete psát kód, jako byste programovali fyzické senzory a akční členy z ekosystému Grove, které jsou ale připojené k virtuálním zařízením IoT.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Tyto balíčky Pip se nainstalují pouze do virtuálního prostředí a mimo něj nebudou dostupné.

### Napište kód

Jakmile bude virtuální prostředí Pythonu připravené, můžete napsat kód aplikace „Hello World“.

#### Úloha – napsání kódu

Vytvořte aplikaci v Pythonu, která vypíše `"Hello World"` do konzole.

1. V terminálu nebo příkazovém řádku spusťte ve virtuálním prostředí následující příkaz a vytvořte soubor Pythonu s názvem `app.py`:

    * V systému Windows spusťte:

        ```cmd
        type nul > app.py
        ```

    * V systému macOS nebo Linux spusťte:

        ```cmd
        touch app.py
        ```

1. Otevřete aktuální složku ve VS Code:

    ```sh
    code .
    ```

    > 💁 Pokud terminál vypíše `command not found` v systému macOS, znamená to, že VS Code nebylo přidáno do vaší PATH. VS Code můžete do PATH přidat podle pokynů v části [Spuštění z příkazového řádku v dokumentaci k VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) a potom příkaz spusťte znovu. V systémech Windows a Linux se VS Code do PATH nainstaluje ve výchozím nastavení.

1. Po spuštění VS Code se aktivuje virtuální prostředí Pythonu. Vybrané virtuální prostředí se zobrazí ve stavovém řádku dole:

    ![VS Code se zobrazeným vybraným virtuálním prostředím](../../../../../translated_images/cs/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Pokud je terminál VS Code při spuštění VS Code už otevřený, virtuální prostředí v něm nebude aktivní. Nejjednodušší je terminál ukončit pomocí tlačítka **Ukončit aktivní instanci terminálu** :

    ![Tlačítko VS Code „Ukončit aktivní instanci terminálu“](../../../../../translated_images/cs/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Podle názvu virtuálního prostředí na začátku příkazového řádku poznáte, že je v terminálu aktivní. Může například vypadat takto:

    ```sh
    (.venv) ➜  nightlight
    ```

    Pokud na začátku příkazového řádku nemáte `.venv` , virtuální prostředí není v terminálu aktivní.

1. Otevřete nový terminál VS Code výběrem možnosti *Terminál –> Nový terminál nebo stisknutím `` CTRL+` ``. V novém terminálu se načte virtuální prostředí a v terminálu se zobrazí příkaz pro jeho aktivaci. Na začátku příkazového řádku se také objeví název virtuálního prostředí (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otevřete soubor `app.py` v průzkumníku VS Code a přidejte následující kód:

    ```python
    print('Hello World!')
    ```

    Funkce `print` vypíše do konzole vše, co jí předáte.

1. Spusťte aplikaci Pythonu z terminálu VS Code následujícím příkazem:

    ```sh
    python app.py
    ```

    Ve výstupu se zobrazí následující:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Program „Hello World“ se úspěšně spustil!

### Připojení „hardwaru“

Ve druhém kroku „Hello World“ spustíte aplikaci CounterFit a připojíte k ní svůj kód. Jde o virtuální obdobu připojení hardwaru IoT k vývojové sadě.

#### Úloha – připojení „hardwaru“

1. Spusťte aplikaci CounterFit z terminálu VS Code pomocí následujícího příkazu:

    ```sh
    counterfit
    ```

    Aplikace se spustí a otevře ve webovém prohlížeči:

    ![The Counter Fit app running in a browser](../../../../../translated_images/cs/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Přidejte následující kód na začátek souboru `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Tento kód importuje třídu `CounterFitConnection` z modulu `counterfit_connection` , který pochází z balíčku Pip `counterfit-connection` nainstalovaného dříve. Potom naváže připojení k aplikaci CounterFit spuštěné na adrese `127.0.0.1`, což je IP adresa, kterou můžete vždy použít pro přístup k místnímu počítači (často označovaná jako *localhost*), na portu 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Otevřete nový terminál VS Code výběrem tlačítka **Vytvořit nový integrovaný terminál** . Je to proto, že aplikace CounterFit běží v aktuálním terminálu.

    ![Tlačítko VS Code „Vytvořit nový integrovaný terminál“](../../../../../translated_images/cs/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. V tomto novém terminálu spusťte `app.py` soubor jako předtím. Stav CounterFit se změní na **Připojeno** a LED se rozsvítí.

    ![CounterFit zobrazuje stav připojení](../../../../../translated_images/cs/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Tento kód najdete ve složce [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Připojení k hardwaru se zdařilo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->