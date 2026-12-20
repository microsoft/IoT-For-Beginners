# Navidezni enoploščni računalnik

Namesto nakupa naprave IoT skupaj s senzorji in aktuatorji lahko za simulacijo strojne opreme IoT uporabite svoj računalnik. Projekt [projekt CounterFit](https://github.com/CounterFit-IoT/CounterFit) vam omogoča lokalno izvajanje aplikacije, ki simulira strojno opremo IoT, kot so senzorji in aktuatorji, ter dostop do senzorjev in aktuatorjev iz lokalne kode Python, napisane enako kot koda, ki bi jo napisali za Raspberry Pi z uporabo fizične strojne opreme.

## Nastavitev

Za uporabo CounterFit morate v računalnik namestiti nekaj brezplačne programske opreme.

### Naloga

Namestite zahtevano programsko opremo.

1. Namestite Python. Navodila za namestitev najnovejše različice Pythona najdete na strani [za prenos Pythona](https://www.python.org/downloads/) .

1. Namestite Visual Studio Code (VS Code). To je urejevalnik, ki ga boste uporabljali za pisanje kode za navidezno napravo v Pythonu. Navodila za namestitev VS Code najdete v [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Za te lekcije lahko uporabljate kateri koli IDE ali urejevalnik za Python, če imate priljubljeno orodje, vendar bodo navodila v lekcijah temeljila na uporabi VS Code.

1. Namestite razširitev Pylance za VS Code. Gre za razširitev za VS Code, ki omogoča podporo za jezik Python. Navodila za namestitev te razširitve v VS Code najdete v [dokumentaciji za razširitev Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

Navodila za namestitev in konfiguracijo aplikacije CounterFit boste prejeli ob ustreznem času v navodilih za nalogo, saj se namesti posebej za vsak projekt.

## Pozdravljen, svet

Ob začetku učenja novega programskega jezika ali tehnologije je običajno ustvariti aplikacijo »Pozdravljen, svet« – majhno aplikacijo, ki izpiše nekaj takega kot besedilo `"Hello World"` in tako pokaže, da so vsa orodja pravilno nastavljena.

Aplikacija »Pozdravljen, svet« za navidezno strojno opremo IoT bo zagotovila, da sta Python in Visual Studio Code pravilno nameščena. Povezala se bo tudi s CounterFit za navidezne senzorje in aktuatorje IoT. Ne bo uporabljala nobene strojne opreme, ampak se bo zgolj povezala in potrdila, da vse deluje.

Ta aplikacija bo v mapi z imenom `nightlight`, njena koda pa bo ponovno uporabljena v poznejših delih te naloge za izdelavo nočne lučke.

### Konfiguracija navideznega okolja Python

Ena od zmogljivih funkcij Pythona je možnost nameščanja [paketov Pip](https://pypi.org) – to so paketi kode, ki so jih napisali drugi in objavili v internetu. Paket Pip lahko z enim ukazom namestite v računalnik in ga nato uporabite v svoji kodi. S Pippom boste namestili paket za komunikacijo s CounterFit.

Privzeto je nameščeni paket na voljo povsod v računalniku, kar lahko povzroči težave z različicami paketov – na primer, če je ena aplikacija odvisna od določene različice paketa, ki preneha delovati, ko za drugo aplikacijo namestite novejšo različico. Tej težavi se lahko izognete z uporabo [navideznega okolja Python](https://docs.python.org/3/library/venv.html), ki je v bistvu kopija Pythona v namenski mapi; ko namestite pakete Pip, se namestijo samo v to mapo.

> 💁 Če uporabljate Raspberry Pi, v tej napravi niste nastavili navideznega okolja za upravljanje paketov Pip, temveč uporabljate globalne pakete, saj namestitveni skript pakete Grove namesti globalno.

#### Naloga – konfiguracija navideznega okolja Python

Konfigurirajte navidezno okolje Python in namestite pakete Pip za CounterFit.

1. V terminalu ali ukazni vrstici na poljubnem mestu zaženite naslednji ukaz, da ustvarite nov imenik in se vanj premaknete:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Zdaj zaženite naslednji ukaz, da v mapi `.venv` ustvarite navidezno okolje

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Izrecno morate poklicati `python3` za ustvarjanje navideznega okolja, če imate poleg Pythona 3 nameščen tudi Python 2 (najnovejša različica). Če imate nameščen Python 2 in zaženete `python` , bo uporabljen Python 2 namesto Pythona 3

1. Aktivirajte navidezno okolje:

    * V sistemu Windows:
        * Če uporabljate ukazno vrstico ali ukazno vrstico v programu Windows Terminal, zaženite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Če uporabljate PowerShell, zaženite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Če se prikaže napaka, da je izvajanje skriptov v tem sistemu onemogočeno, morate izvajanje skriptov omogočiti tako, da nastavite ustrezen pravilnik izvajanja. To storite tako, da zaženete PowerShell kot skrbnik in nato zaženete naslednji ukaz:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Ob pozivu vnesite `Y` za potrditev. Nato znova zaženite PowerShell in poskusite znova.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te ukaze zaženite na istem mestu, kjer ste zagnali ukaz za ustvarjanje navideznega okolja. Nikoli se vam ne bo treba premakniti v mapo `.venv` , ukaz za aktivacijo ter vse ukaze za namestitev paketov ali izvajanje kode pa vedno zaženite iz mape, v kateri ste ustvarili navidezno okolje.

1. Ko aktivirate navidezno okolje, bo privzeti ukaz `python` zagnal različico Pythona, s katero je bilo ustvarjeno navidezno okolje. Za prikaz različice zaženite:

    ```sh
    python --version
    ```

    Izhod bi moral vsebovati naslednje:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Vaša različica Pythona je lahko drugačna – če je različica 3.6 ali novejša, je vse v redu. Če ni, izbrišite to mapo, namestite novejšo različico Pythona in poskusite znova.

1. Za namestitev paketov Pip za CounterFit zaženite naslednje ukaze. Ti paketi vključujejo glavno aplikacijo CounterFit in prilagoditvene module za strojno opremo Grove. Ti moduli vam omogočajo pisanje kode, kot da bi programirali fizične senzorje in aktuatorje iz ekosistema Grove, povezane z navideznimi napravami IoT.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Ti paketi Pip bodo nameščeni samo v navideznem okolju in zunaj njega ne bodo na voljo.

### Napišite kodo

Ko je navidezno okolje Python pripravljeno, lahko napišete kodo za aplikacijo »Pozdravljen, svet«

#### Naloga – napišite kodo

Ustvarite aplikacijo Python, ki v konzolo izpiše `"Hello World"` .

1. V terminalu ali ukazni vrstici v navideznem okolju zaženite naslednji ukaz, da ustvarite datoteko Python z imenom `app.py`:

    * V sistemu Windows zaženite:

        ```cmd
        type nul > app.py
        ```

    * V sistemu macOS ali Linux zaženite:

        ```cmd
        touch app.py
        ```

1. Odprite trenutno mapo v VS Code:

    ```sh
    code .
    ```

    > 💁 Če terminal izpiše `command not found` v sistemu macOS, to pomeni, da VS Code ni bil dodan v PATH. VS Code lahko dodate v PATH tako, da upoštevate navodila v razdelku [Zagon iz ukazne vrstice v dokumentaciji za VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) in nato zaženete ukaz. V sistemih Windows in Linux se VS Code privzeto namesti v PATH.

1. Ko se zažene VS Code, bo aktiviral navidezno okolje Python. Izbrano navidezno okolje bo prikazano v spodnji vrstici stanja:

    ![VS Code s prikazanim izbranim navideznim okoljem](../../../../../translated_images/sl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Če se Terminal v VS Code že izvaja, ko zaženete VS Code, navidezno okolje v njem ne bo aktivirano. Najlažje je končati terminal z gumbom **Končaj aktivni primerek terminala** :

    ![Gumb »Končaj aktivni primerek terminala« v VS Code](../../../../../translated_images/sl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Ali je navidezno okolje aktivirano v terminalu, lahko preverite tako, da pogledate poziv terminala: pred njim bo ime navideznega okolja. Na primer:

    ```sh
    (.venv) ➜  nightlight
    ```

    Če se `.venv` ne prikaže kot predpona poziva, navidezno okolje v terminalu ni aktivno.

1. Odprite nov terminal v VS Code tako, da izberete *Terminal –> Nov terminal ali pritisnete `` CTRL+` ``. V novem terminalu se bo naložilo navidezno okolje, v terminalu pa bo prikazan ukaz za njegovo aktivacijo. Poziv bo vseboval tudi ime navideznega okolja (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Odprite datoteko `app.py` v raziskovalcu VS Code in dodajte naslednjo kodo:

    ```python
    print('Hello World!')
    ```

    Funkcija `print` izpiše v konzolo vse, kar ji posredujete.

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python app.py
    ```

    V izhodu bo prikazano naslednje:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Vaš program »Pozdravljen, svet« je uspešno deloval!

### Povežite »strojno opremo«

V drugem koraku »Pozdravljen, svet« boste zagnali aplikacijo CounterFit in vanjo povezali svojo kodo. To je navidezni ekvivalent priključitve strojne opreme IoT na razvojni komplet.

#### Naloga – povežite »strojno opremo«

1. V terminalu VS Code zaženite aplikacijo CounterFit z naslednjim ukazom:

    ```sh
    counterfit
    ```

    Aplikacija se bo zagnala in odprla v spletnem brskalniku:

    ![The Counter Fit app running in a browser](../../../../../translated_images/sl/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Na vrh datoteke dodajte naslednjo kodo `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Ta koda uvozi razred `CounterFitConnection` iz modula `counterfit_connection` , ki izhaja iz paketa Pip, `counterfit-connection` ki ste ga namestili prej. Nato vzpostavi povezavo z aplikacijo CounterFit, ki se izvaja na naslovu `127.0.0.1`, to je naslov IP, ki ga lahko vedno uporabite za dostop do svojega lokalnega računalnika (in se pogosto imenuje *localhost*), na vratih 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Nov terminal VS Code odprete tako, da izberete gumb **Ustvari nov integrirani terminal** . To je potrebno, ker se aplikacija CounterFit izvaja v trenutnem terminalu.

    ![Gumb »Ustvari nov integrirani terminal« v VS Code](../../../../../translated_images/sl/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. V tem novem terminalu zaženite datoteko `app.py` kot prej. Stanje CounterFit se bo spremenilo v **Povezano** in lučka LED bo zasvetila.

    ![CounterFit prikazuje vzpostavljeno povezavo](../../../../../translated_images/sl/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 To kodo najdete v mapi [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Povezava s strojno opremo je bila uspešna!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->