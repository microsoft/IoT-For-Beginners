# Virtuaalne üheplaadiarvuti

Selle asemel, et osta asjade interneti seade koos andurite ja täituritega, saate kasutada arvutit asjade interneti riistvara simuleerimiseks. [CounterFit projekt](https://github.com/CounterFit-IoT/CounterFit) võimaldab käitada kohalikult rakendust, mis simuleerib asjade interneti riistvara, näiteks andureid ja täitureid, ning kasutada andureid ja täitureid kohalikust Pythoni koodist, mis on kirjutatud samamoodi nagu füüsilise riistvaraga Raspberry Pi jaoks kirjutatav kood.

## Seadistamine

CounterFiti kasutamiseks peate installima arvutisse mõned tasuta tarkvarad.

### Ülesanne

Installige vajalik tarkvara.

1. Installige Python. Juhised leiate lehelt [Pythoni allalaadimiste leht](https://www.python.org/downloads/) Pythoni uusima versiooni installimiseks.

1. Installige Visual Studio Code (VS Code). See on redaktor, mida kasutate virtuaalseadme koodi kirjutamiseks Pythonis. Juhised leiate [VS Code'i dokumentatsioonist](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) VS Code'i installimiseks.

    > 💁 Kui eelistate mõnda muud tööriista, võite nende õppetundide jaoks vabalt kasutada mis tahes Pythoni IDE-d või redaktorit, kuid õppetundides antakse juhised VS Code'i kasutamise kohta.

1. Installige VS Code'i laiendus Pylance. See on VS Code'i laiendus, mis pakub Pythoni keele tuge. Juhised leiate [Pylance'i laienduse dokumentatsioonist](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) selle laienduse installimiseks VS Code'i.

Juhised CounterFiti rakenduse installimiseks ja konfigureerimiseks antakse vastava ülesande juhistes, kuna see installitakse iga projekti jaoks eraldi.

## Tere, maailm

Uue programmeerimiskeele või tehnoloogiaga alustamisel on tavaks luua rakendus „Tere, maailm” – väike rakendus, mis väljastab näiteks teksti `"Hello World"` näitamaks, et kõik tööriistad on õigesti konfigureeritud.

Virtuaalse asjade interneti riistvara rakendus „Tere, maailm” aitab veenduda, et Python ja Visual Studio Code on õigesti installitud. Samuti loob see ühenduse CounterFitiga, et kasutada virtuaalseid asjade interneti andureid ja täitureid. Riistvara ei kasutata, ühenduse loomise eesmärk on lihtsalt tõestada, et kõik töötab.

See rakendus asub kaustas nimega `nightlight`, ning seda kasutatakse selle ülesande hilisemates osades uuesti, et luua öölambi rakendus.

### Pythoni virtuaalkeskkonna seadistamine

Pythoni üks võimsaid omadusi on võimalus installida [Pipi pakette](https://pypi.org) – need on teiste inimeste kirjutatud koodipaketid, mis avaldatakse internetis. Pipi paketi saab ühe käsuga arvutisse installida ja seejärel oma koodis kasutada. Kasutate Pipi CounterFitiga suhtlemise paketi installimiseks.

Vaikimisi on installitud pakett saadaval kõikjal arvutis, mis võib tekitada probleeme pakettide versioonidega – näiteks võib üks rakendus sõltuda paketi versioonist, mis lakkab töötamast, kui installite teise rakenduse jaoks uuema versiooni. Selle probleemi vältimiseks võite kasutada [Pythoni virtuaalkeskkonda](https://docs.python.org/3/library/venv.html), mis on sisuliselt Pythoni koopia eraldi kaustas. Pipi paketid installitakse ainult sellesse kausta.

> 💁 Kui kasutate Raspberry Pi-d, ei seadistanud te selles seadmes Pipi pakettide haldamiseks virtuaalkeskkonda, vaid kasutate globaalseid pakette, kuna Grove'i paketid installitakse installiskriptiga globaalselt.

#### Ülesanne – Pythoni virtuaalkeskkonna seadistamine

Seadistage Pythoni virtuaalkeskkond ja installige CounterFiti Pipi paketid.

1. Käivitage terminalis või käsureal enda valitud asukohas järgmine käsk, et luua uus kataloog ja liikuda sinna:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Seejärel käivitage virtuaalkeskkonna loomiseks järgmine käsk kaustas `.venv` kaust

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Virtuaalkeskkonna loomiseks peate sõnaselgelt käivitama käsu `python3` juhuks, kui teil on lisaks Python 3-le installitud ka Python 2 (uusimat versiooni). Kui teil on installitud Python 2, siis käsu `python` käivitamisel kasutatakse Python 3 asemel Python 2

1. Aktiveerige virtuaalkeskkond:

    * Windowsis:
        * Kui kasutate käsuviipa või Windows Terminali käsuviipa, käivitage:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Kui kasutate PowerShelli, käivitage:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Kui kuvatakse tõrge, et skriptide käivitamine on selles süsteemis keelatud, peate skriptide käitamise lubama, määrates sobiva käitamispoliitika. Selleks käivitage PowerShell administraatorina ja seejärel käivitage järgmine käsk:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Sisestage `Y` kinnituse küsimisel. Seejärel käivitage PowerShell uuesti ja proovige uuesti.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Need käsud tuleb käivitada samast asukohast, kus käivitasite virtuaalkeskkonna loomise käsu. Te ei pea kunagi liikuma `.venv` kausta; aktiveerimiskäsk ning kõik pakettide installimise või koodi käivitamise käsud tuleb alati käivitada kaustast, kus virtuaalkeskkonna lõite.

1. Kui virtuaalkeskkond on aktiveeritud, käivitab vaikimisi käsk `python` virtuaalkeskkonna loomisel kasutatud Pythoni versiooni. Versiooni kontrollimiseks käivitage järgmine käsk:

    ```sh
    python --version
    ```

    Väljund peaks sisaldama järgmist:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Teie Pythoni versioon võib olla teistsugune – sobib iga versioon alates 3.6-st. Kui versioon on vanem, kustutage see kaust, installige uuem Pythoni versioon ja proovige uuesti.

1. CounterFiti Pipi pakettide installimiseks käivitage järgmised käsud. Need paketid sisaldavad nii CounterFiti põhirakendust kui ka Grove'i riistvara ühilduvusmooduleid. Need moodulid võimaldavad kirjutada koodi nii, nagu programmeeriksite Grove'i ökosüsteemi füüsilisi andureid ja täitureid, mis on ühendatud virtuaalsete asjade interneti seadmetega.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Need Pipi paketid installitakse ainult virtuaalkeskkonda ja väljaspool seda pole need saadaval.

### Koodi kirjutamine

Kui Pythoni virtuaalkeskkond on valmis, saate kirjutada rakenduse „Tere, maailm” koodi

#### Ülesanne – koodi kirjutamine

Looge Pythoni rakendus, mis väljastab `"Hello World"` konsooli.

1. Käivitage terminalis või käsureal virtuaalkeskkonnas järgmine käsk, et luua Pythoni fail nimega `app.py`:

    * Windowsis käivitage:

        ```cmd
        type nul > app.py
        ```

    * macOS-is või Linuxis käivitage:

        ```cmd
        touch app.py
        ```

1. Avage praegune kaust VS Code'is:

    ```sh
    code .
    ```

    > 💁 Kui terminal tagastab `command not found` macOS-is, tähendab see, et VS Code'i pole teie PATH-i lisatud. Saate VS Code'i PATH-i lisada, järgides juhiseid [VS Code'i dokumentatsiooni jaotises „Käivitamine käsurealt”](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) ning käivitades seejärel käsu. Windowsis ja Linuxis lisatakse VS Code vaikimisi PATH-i.

1. VS Code'i käivitamisel aktiveeritakse Pythoni virtuaalkeskkond. Valitud virtuaalkeskkond kuvatakse all olekuribal:

    ![VS Code, kus on näha valitud virtuaalkeskkond](../../../../../translated_images/et/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Kui VS Code'i käivitamisel on VS Code'i terminal juba avatud, pole virtuaalkeskkond seal aktiveeritud. Lihtsaim viis on terminal sulgeda, kasutades nuppu **Aktiivse terminali sulgemine** :

    ![VS Code'i nupp „Aktiivse terminali sulgemine”](../../../../../translated_images/et/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Saate aru, kas virtuaalkeskkond on terminalis aktiveeritud, kui virtuaalkeskkonna nimi on terminaliviiba eesliide. Näiteks võib see olla järgmine:

    ```sh
    (.venv) ➜  nightlight
    ```

    Kui terminaliviiba eesliitena ei kuvata `.venv` , siis pole virtuaalkeskkond terminalis aktiivne.

1. Avage uus VS Code'i terminal, valides *Terminal –> Uus terminal või vajutades klahve `` CTRL+` ``. Uues terminalis laaditakse virtuaalkeskkond ja selle aktiveerimise käsk kuvatakse terminalis. Viibal kuvatakse ka virtuaalkeskkonna nimi (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Avage VS Code'i failihalduris fail `app.py` ja lisage järgmine kood:

    ```python
    print('Hello World!')
    ```

    Funktsioon `print` väljastab konsooli kõik, mis sellele edastatakse.

1. Pythoni rakenduse käivitamiseks käivitage VS Code'i terminalis järgmine käsk:

    ```sh
    python app.py
    ```

    Väljundis kuvatakse järgmine:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Teie „Tere, maailm” programm töötas edukalt!

### „Riistvara” ühendamine

Teise sammuna „Tere, maailm” rakenduse juures käivitate CounterFiti rakenduse ja ühendate sellega oma koodi. See on virtuaalne vaste asjade interneti riistvara ühendamisele arenduskomplektiga.

#### Ülesanne – „riistvara” ühendamine

1. Käivitage VS Code'i terminalis CounterFiti rakendus järgmise käsuga:

    ```sh
    counterfit
    ```

    Rakendus käivitub ja avaneb veebibrauseris:

    ![The Counter Fit app running in a browser](../../../../../translated_images/et/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Lisage järgmine kood faili `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    See kood impordib `CounterFitConnection` klassi moodulist `counterfit_connection` , mis pärineb moodulist `counterfit-connection` Pipi paketist, mille varem installisite. Seejärel loob see ühenduse CounterFiti rakendusega, mis töötab aadressil `127.0.0.1`, mis on IP-aadress, mille kaudu pääsete alati ligi oma kohalikule arvutile (mida nimetatakse sageli *lokaalarvutiks*), pordil 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Uue VS Code'i terminali avamiseks peate valima nupu **Uue integreeritud terminali loomine** . Seda seetõttu, et CounterFiti rakendus töötab praeguses terminalis.

    ![VS Code'i nupp „Uue integreeritud terminali loomine”](../../../../../translated_images/et/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Käivitage selles uues terminalis fail `app.py` nagu varem. CounterFiti olekuks muutub **Ühendatud** ja LED süttib.

    ![CounterFit, mille olekuks on ühendatud](../../../../../translated_images/et/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Selle koodi leiate kaustast [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Ühendus riistvaraga loodi edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->