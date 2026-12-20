# Virtuálny počítač s jednou doskou

Namiesto kúpy zariadenia IoT spolu so senzormi a akčnými členmi môžete použiť počítač na simuláciu hardvéru IoT. Projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit) vám umožňuje spustiť lokálne aplikáciu, ktorá simuluje hardvér IoT, napríklad senzory a akčné členy, a pristupovať k senzorom a akčným členom z lokálneho kódu Pythonu napísaného rovnakým spôsobom ako kód, ktorý by ste napísali pre Raspberry Pi s fyzickým hardvérom.

## Nastavenie

Ak chcete používať CounterFit, budete si musieť do počítača nainštalovať bezplatný softvér.

### Úloha

Nainštalujte požadovaný softvér.

1. Nainštalujte Python. Pokyny nájdete na stránke [na stiahnutie Pythonu](https://www.python.org/downloads/) s pokynmi na inštaláciu najnovšej verzie Pythonu.

1. Nainštalujte Visual Studio Code (VS Code). Je to editor, ktorý budete používať na písanie kódu virtuálneho zariadenia v Pythone. Pokyny na inštaláciu VS Code nájdete v [dokumentácii k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Ak uprednostňujete iný nástroj, na tieto lekcie môžete použiť ľubovoľné IDE alebo editor Pythonu. Pokyny v lekciách však vychádzajú z používania VS Code.

1. Nainštalujte rozšírenie Pylance pre VS Code. Toto rozšírenie poskytuje podporu jazyka Python vo VS Code. Pokyny na inštaláciu tohto rozšírenia nájdete v [dokumentácii k rozšíreniu Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

Pokyny na inštaláciu a konfiguráciu aplikácie CounterFit dostanete v príslušnej časti zadania, pretože sa inštaluje osobitne pre každý projekt.

## Hello world

Pri začiatkoch s novým programovacím jazykom alebo technológiou je zvykom vytvoriť aplikáciu „Hello World“ – malú aplikáciu, ktorá vypíše napríklad text `"Hello World"` a overí tak, že sú všetky nástroje správne nakonfigurované.

Aplikácia Hello World pre virtuálny hardvér IoT overí, či máte správne nainštalované Python a Visual Studio Code. Pripojí sa aj k aplikácii CounterFit, ktorá simuluje senzory a akčné členy IoT. Nebude používať žiadny hardvér, iba sa pripojí, aby overila, že všetko funguje.

Táto aplikácia bude v priečinku s názvom `nightlight`, ktorý sa v ďalších častiach tohto zadania znovu použije na vytvorenie aplikácie nočného svetla pomocou iného kódu.

### Konfigurácia virtuálneho prostredia Pythonu

Jednou z výkonných funkcií Pythonu je možnosť inštalovať [balíky Pip](https://pypi.org) – ide o balíky kódu, ktoré napísali iní ľudia a zverejnili na internete. Balík Pip si môžete nainštalovať do počítača jediným príkazom a potom ho použiť vo svojom kóde. Pomocou Pip nainštalujete balík na komunikáciu s CounterFit.

Štandardne je balík po nainštalovaní dostupný všade v počítači, čo môže viesť k problémom s verziami balíkov – napríklad ak jedna aplikácia závisí od konkrétnej verzie balíka, ktorá prestane fungovať po nainštalovaní novej verzie pre inú aplikáciu. Tomuto problému sa môžete vyhnúť použitím [virtuálneho prostredia Pythonu](https://docs.python.org/3/library/venv.html), čo je v podstate kópia Pythonu v samostatnom priečinku. Nainštalované balíky Pip sa potom ukladajú iba do tohto priečinka.

> 💁 Ak používate Raspberry Pi, na tomto zariadení ste nenastavovali virtuálne prostredie na správu balíkov Pip. Namiesto toho používate globálne balíky, pretože balíky Grove sa inštalujú globálne pomocou inštalačného skriptu.

#### Úloha – konfigurácia virtuálneho prostredia Pythonu

Nakonfigurujte virtuálne prostredie Pythonu a nainštalujte balíky Pip pre CounterFit.

1. V termináli alebo príkazovom riadku spustite na ľubovoľnom mieste nasledujúci príkaz, ktorý vytvorí nový priečinok a prejde doň:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Teraz spustite nasledujúci príkaz a vytvorte virtuálne prostredie v priečinku `.venv` priečinok

    ```sh
    python3 -m venv .venv
    ```

    > Musíte výslovne zavolať `python3` na vytvorenie virtuálneho prostredia pre prípad, že máte okrem Pythonu 3 nainštalovaný aj Python 2 (najnovšiu verziu). Ak máte nainštalovaný Python 2, zavolaním `python` sa použije Python 2 namiesto Pythonu 3

1. Aktivujte virtuálne prostredie:

    * V systéme Windows:
        * Ak používate príkazový riadok alebo príkazový riadok v aplikácii Windows Terminal, spustite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ak používate PowerShell, spustite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Ak sa zobrazí chyba, že spúšťanie skriptov je v tomto systéme zakázané, povoľte spúšťanie skriptov nastavením vhodnej politiky vykonávania. Urobíte to tak, že spustíte PowerShell ako správca a potom zadáte nasledujúci príkaz:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Zadajte `Y` po zobrazení výzvy na potvrdenie. Potom znova spustite PowerShell a skúste to znova.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Tieto príkazy spustite z rovnakého umiestnenia, v ktorom ste zadali príkaz na vytvorenie virtuálneho prostredia. Nikdy nebudete musieť prejsť do priečinka `.venv` . Príkaz na aktiváciu, ako aj všetky príkazy na inštaláciu balíkov alebo spúšťanie kódu, vždy spúšťajte z priečinka, v ktorom ste vytvorili virtuálne prostredie.

1. Po aktivácii virtuálneho prostredia sa pri použití predvoleného príkazu `python` spustí verzia Pythonu, ktorá bola použitá na vytvorenie virtuálneho prostredia. Verziu zistíte spustením nasledujúceho príkazu:

    ```sh
    python --version
    ```

    Výstup by mal obsahovať:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Vaša verzia Pythonu sa môže líšiť – ak je to verzia 3.6 alebo novšia, všetko je v poriadku. Ak nie, odstráňte tento priečinok, nainštalujte novšiu verziu Pythonu a skúste to znova.

1. Spustením nasledujúcich príkazov nainštalujete balíky Pip pre CounterFit. Tieto balíky zahŕňajú hlavnú aplikáciu CounterFit aj adaptéry pre hardvér Grove. Vďaka týmto adaptérom môžete písať kód tak, akoby ste programovali fyzické senzory a akčné členy z ekosystému Grove, ktoré sú však pripojené k virtuálnym zariadeniam IoT.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Tieto balíky Pip sa nainštalujú iba do virtuálneho prostredia a mimo neho nebudú dostupné.

### Napíšte kód

Keď je virtuálne prostredie Pythonu pripravené, môžete napísať kód aplikácie „Hello World“.

#### Úloha – napíšte kód

Vytvorte aplikáciu Pythonu, ktorá vypíše `"Hello World"` do konzoly.

1. V termináli alebo príkazovom riadku spustite vo virtuálnom prostredí nasledujúci príkaz a vytvorte súbor Pythonu s názvom `app.py`:

    * V systéme Windows spustite:

        ```cmd
        type nul > app.py
        ```

    * V systéme macOS alebo Linux spustite:

        ```cmd
        touch app.py
        ```

1. Otvorte aktuálny priečinok vo VS Code:

    ```sh
    code .
    ```

    > 💁 Ak terminál vypíše `command not found` v systéme macOS, znamená to, že VS Code nebol pridaný do premennej PATH. VS Code môžete pridať do PATH podľa pokynov v časti [Spúšťanie z príkazového riadka v dokumentácii k VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) a potom spustiť príkaz. V systémoch Windows a Linux sa VS Code predvolene pridáva do PATH.

1. Po spustení VS Code sa aktivuje virtuálne prostredie Pythonu. Vybrané virtuálne prostredie sa zobrazí na stavovom riadku v dolnej časti:

    ![VS Code so zobrazeným vybraným virtuálnym prostredím](../../../../../translated_images/sk/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ak je terminál VS Code spustený už pri spustení VS Code, virtuálne prostredie v ňom nebude aktivované. Najjednoduchšie je ukončiť terminál pomocou tlačidla **Ukončiť aktívnu inštanciu terminálu** :

    ![Tlačidlo VS Code na ukončenie aktívnej inštancie terminálu](../../../../../translated_images/sk/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Aktiváciu virtuálneho prostredia v termináli spoznáte podľa toho, že názov prostredia sa zobrazí ako predpona výzvy terminálu. Môže to vyzerať napríklad takto:

    ```sh
    (.venv) ➜  nightlight
    ```

    Ak sa na začiatku výzvy nezobrazuje predpona `.venv` , virtuálne prostredie nie je v termináli aktívne.

1. Spustite nový terminál VS Code výberom položky *Terminál –> Nový terminál alebo stlačením `` CTRL+` ``. V novom termináli sa načíta virtuálne prostredie a v termináli sa zobrazí príkaz na jeho aktiváciu. Vo výzve sa zobrazí aj názov virtuálneho prostredia (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otvorte súbor `app.py` v Prieskumníkovi VS Code a pridajte nasledujúci kód:

    ```python
    print('Hello World!')
    ```

    Funkcia `print` vypíše do konzoly všetko, čo jej odovzdáte.

1. Aplikáciu Pythonu spustíte z terminálu VS Code nasledujúcim príkazom:

    ```sh
    python app.py
    ```

    Vo výstupe sa zobrazí:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Váš program „Hello World“ funguje!

### Pripojenie „hardvéru“

V druhej časti úlohy „Hello World“ spustíte aplikáciu CounterFit a pripojíte k nej svoj kód. Ide o virtuálny ekvivalent pripojenia hardvéru IoT k vývojovej súprave.

#### Úloha – pripojenie „hardvéru“

1. Spustite aplikáciu CounterFit z terminálu VS Code pomocou nasledujúceho príkazu:

    ```sh
    counterfit
    ```

    Aplikácia sa spustí a otvorí vo webovom prehliadači:

    ![The Counter Fit app running in a browser](../../../../../translated_images/sk/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Pridajte nasledujúci kód na začiatok súboru `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Tento kód importuje triedu `CounterFitConnection` z modulu `counterfit_connection` , ktorý pochádza z balíka `counterfit-connection` Pip, ktorý ste nainštalovali predtým. Potom inicializuje pripojenie k aplikácii CounterFit spustenej na adrese `127.0.0.1`, čo je adresa IP, ktorú môžete vždy použiť na prístup k svojmu lokálnemu počítaču (často označovanej ako *localhost*), na porte 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Nový terminál VS Code spustíte výberom tlačidla **Vytvoriť nový integrovaný terminál** . Urobte to preto, že aplikácia CounterFit beží v aktuálnom termináli.

    ![Tlačidlo VS Code na vytvorenie nového integrovaného terminálu](../../../../../translated_images/sk/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. V tomto novom termináli spustite súbor `app.py` rovnako ako predtým. Stav CounterFit sa zmení na **Pripojené** a LED dióda sa rozsvieti.

    ![Counter Fit so zobrazeným pripojením](../../../../../translated_images/sk/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Tento kód nájdete v priečinku [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Pripojenie k hardvéru bolo úspešné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->