# Virtualus vienos plokštės kompiuteris

Užuot pirkę daiktų interneto įrenginį kartu su jutikliais ir vykdikliais, galite naudoti kompiuterį daiktų interneto aparatinei įrangai imituoti. Projektas [CounterFit](https://github.com/CounterFit-IoT/CounterFit) leidžia vietoje paleisti programą, kuri imituoja daiktų interneto aparatinę įrangą, pavyzdžiui, jutiklius ir vykdiklius, ir pasiekti jutiklius bei vykdiklius iš vietinio Python kodo, parašyto taip pat, kaip kodas, kurį rašytumėte naudodami fizinę aparatinę įrangą su Raspberry Pi.

## Parengimas

Norėdami naudoti CounterFit, turėsite kompiuteryje įdiegti nemokamą programinę įrangą.

### Užduotis

Įdiekite reikiamą programinę įrangą.

1. Įdiekite Python. Instrukcijas rasite [Python atsisiuntimų puslapyje](https://www.python.org/downloads/) kaip įdiegti naujausią Python versiją.

1. Įdiekite Visual Studio Code (VS Code). Tai redaktorius, kurį naudosite virtualaus įrenginio kodui Python kalba rašyti. Instrukcijas rasite [VS Code dokumentacijoje](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) kaip įdiegti VS Code.

    > 💁 Jei turite mėgstamą įrankį, šioms pamokoms galite naudoti bet kurią Python IDE arba redaktorių, tačiau instrukcijos bus pateikiamos darant prielaidą, kad naudojate VS Code.

1. Įdiekite VS Code skirtą Pylance plėtinį. Šis VS Code plėtinys suteikia Python kalbos palaikymą. Instrukcijas rasite [Pylance plėtinio dokumentacijoje](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) kaip įdiegti šį plėtinį VS Code.

CounterFit programos diegimo ir konfigūravimo instrukcijos bus pateiktos reikiamu metu užduotyje, nes ji diegiama kiekvienam projektui atskirai.

## Sveikas, pasauli

Pradedant naudoti naują programavimo kalbą ar technologiją įprasta sukurti programą „Hello World“ – nedidelę programą, kuri pateikia, pavyzdžiui, tekstą `"Hello World"` ir taip parodo, kad visi įrankiai tinkamai sukonfigūruoti.

Virtualios daiktų interneto aparatinės įrangos programa „Hello World“ padės įsitikinti, kad Python ir Visual Studio Code įdiegti tinkamai. Ji taip pat prisijungs prie CounterFit virtualių daiktų interneto jutiklių ir vykdiklių. Ji nenaudos jokios aparatinės įrangos – tik prisijungs ir patikrins, ar viskas veikia.

Ši programa bus aplanke, pavadintame `nightlight`, o vėlesnėse šios užduoties dalyse tas pats aplankas bus naudojamas su kitu kodu naktinės lemputės programai kurti.

### Sukonfigūruokite Python virtualiąją aplinką

Viena iš galingų Python funkcijų – galimybė įdiegti [Pip paketus](https://pypi.org) – tai kitų žmonių parašyti ir internete paskelbti kodo paketai. Pip paketą kompiuteryje galite įdiegti viena komanda, o tada naudoti jį savo kode. Naudosite Pip, kad įdiegtumėte paketą, skirtą ryšiui su CounterFit užmegzti.

Pagal numatytuosius nustatymus įdiegtas paketas pasiekiamas visame kompiuteryje, todėl gali kilti problemų dėl paketų versijų – pavyzdžiui, viena programa gali priklausyti nuo tam tikros paketo versijos, kuri nustoja veikti įdiegus naujesnę versiją kitai programai. Norėdami išvengti šios problemos, galite naudoti [Python virtualiąją aplinką](https://docs.python.org/3/library/venv.html), t. y. atskirame aplanke esančią Python kopiją. Įdiegti Pip paketai bus įrašomi tik į tą aplanką.

> 💁 Jei naudojate Raspberry Pi, šiame įrenginyje nesukūrėte virtualiosios aplinkos Pip paketams tvarkyti. Vietoj to naudojate visuotinius paketus, nes Grove paketus diegimo scenarijus įdiegia visuotinai.

#### Užduotis – sukonfigūruokite Python virtualiąją aplinką

Sukonfigūruokite Python virtualiąją aplinką ir įdiekite CounterFit skirtus Pip paketus.

1. Terminale arba komandinėje eilutėje pasirinktoje vietoje paleiskite šią komandą, kad sukurtumėte naują aplanką ir pereitumėte į jį:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Tada paleiskite šią komandą, kad aplanke `.venv` sukurtumėte virtualiąją aplinką

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Būtinai iškvieskite `python3` ir taip sukurkite virtualiąją aplinką, net jei kartu su Python 3 esate įdiegę Python 2 (naujausią versiją). Jei esate įdiegę Python2, iškvietus `python` bus naudojamas Python 2, o ne Python 3

1. Suaktyvinkite virtualiąją aplinką:

    * Windows sistemoje:
        * Jei naudojate komandų eilutę arba komandų eilutę per Windows Terminal, paleiskite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jei naudojate PowerShell, paleiskite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Jei gaunate klaidą, kad šioje sistemoje scenarijų vykdymas išjungtas, turėsite leisti vykdyti scenarijus nustatydami tinkamą vykdymo strategiją. Tai galite padaryti paleidę PowerShell administratoriaus teisėmis ir įvykdę šią komandą:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Įveskite `Y` kai būsite paprašyti patvirtinti. Tada iš naujo paleiskite PowerShell ir bandykite dar kartą.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Šias komandas reikia paleisti toje pačioje vietoje, kurioje vykdėte virtualiosios aplinkos kūrimo komandą. Niekada nereikės pereiti į aplanką `.venv` , komandos aktyvinimui ir bet kurioms paketų diegimo ar kodo vykdymo komandoms visada naudokite aplanką, kuriame sukūrėte virtualiąją aplinką.

1. Suaktyvinus virtualiąją aplinką, numatytoji komanda `python` paleis Python versiją, kuri buvo naudojama virtualiajai aplinkai sukurti. Norėdami sužinoti versiją, paleiskite:

    ```sh
    python --version
    ```

    Išvestyje turėtų būti:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Jūsų Python versija gali skirtis – svarbu, kad ji būtų 3.6 arba naujesnė. Jei taip nėra, panaikinkite šį aplanką, įdiekite naujesnę Python versiją ir bandykite dar kartą.

1. Paleiskite šias komandas, kad įdiegtumėte CounterFit skirtus Pip paketus. Šiuose paketuose yra pagrindinė CounterFit programa ir Grove aparatinės įrangos tarpiniai sluoksniai. Jie leidžia rašyti kodą taip, tarsi programuotumėte naudodami fizinius Grove ekosistemos jutiklius ir vykdiklius, tačiau prijungtus prie virtualių daiktų interneto įrenginių.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Šie Pip paketai bus įdiegti tik virtualiojoje aplinkoje ir už jos ribų nebus pasiekiami.

### Rašykite kodą

Parengę Python virtualiąją aplinką galite parašyti programos „Hello World“ kodą

#### Užduotis – parašykite kodą

Sukurkite Python programą, kuri konsolėje išvestų `"Hello World"` .

1. Terminale arba komandinėje eilutėje virtualiosios aplinkos viduje paleiskite šią komandą, kad sukurtumėte Python failą, pavadintą `app.py`:

    * Windows sistemoje paleiskite:

        ```cmd
        type nul > app.py
        ```

    * macOS arba Linux sistemoje paleiskite:

        ```cmd
        touch app.py
        ```

1. Atidarykite dabartinį aplanką VS Code:

    ```sh
    code .
    ```

    > 💁 Jei terminale rodoma `command not found` macOS sistemoje, tai reiškia, kad VS Code neįtrauktas į PATH. Galite įtraukti VS Code į PATH vadovaudamiesi instrukcijomis, pateiktomis [VS Code dokumentacijos skiltyje „Paleidimas iš komandinės eilutės“](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) ir po to paleisdami komandą. Windows ir Linux sistemoje VS Code pagal numatytuosius nustatymus įtraukiamas į PATH.

1. Paleidus VS Code, bus suaktyvinta Python virtualioji aplinka. Pasirinkta virtualioji aplinka rodoma apatinėje būsenos juostoje:

    ![VS Code su pasirinkta virtualiąja aplinka](../../../../../translated_images/lt/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jei paleidžiant VS Code jo terminalas jau veikia, virtualioji aplinka jame nebus suaktyvinta. Paprasčiausia uždaryti terminalą paspaudus mygtuką **Uždaryti aktyvų terminalo egzempliorių** :

    ![VS Code mygtukas „Uždaryti aktyvų terminalo egzempliorių“](../../../../../translated_images/lt/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Ar virtualioji aplinka suaktyvinta terminale, galite spręsti iš virtualiosios aplinkos pavadinimo, kuris pateikiamas terminalo eilutės pradžioje. Pavyzdžiui, jis gali atrodyti taip:

    ```sh
    (.venv) ➜  nightlight
    ```

    Jei terminalo eilutės pradžioje nėra `.venv` , virtualioji aplinka terminale neaktyvi.

1. Atidarykite naują VS Code terminalą pasirinkdami *Terminalas –> Naujas terminalas arba paspausdami `` CTRL+` ``. Naujame terminale bus įkelta virtualioji aplinka, o jos aktyvinimo komanda bus rodoma terminale. Komandinės eilutės pradžioje taip pat bus virtualiosios aplinkos pavadinimas (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Atidarykite failą `app.py` VS Code naršyklėje ir įrašykite šį kodą:

    ```python
    print('Hello World!')
    ```

    Funkcija `print` spausdina konsolėje viską, kas jai perduodama.

1. VS Code terminale paleiskite šią komandą, kad paleistumėte Python programą:

    ```sh
    python app.py
    ```

    Išvestyje bus rodoma:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Jūsų programa „Hello World“ sėkmingai įvykdyta!

### Prijunkite „aparatinę įrangą“

Atlikdami antrąjį „Hello World“ žingsnį paleisite CounterFit programą ir prijungsite prie jos savo kodą. Tai virtualus atitikmuo daiktų interneto aparatinės įrangos prijungimui prie kūrimo rinkinio.

#### Užduotis – prijunkite „aparatinę įrangą“

1. VS Code terminale paleiskite CounterFit programą šia komanda:

    ```sh
    counterfit
    ```

    Programa bus paleista ir atidaryta žiniatinklio naršyklėje:

    ![The Counter Fit app running in a browser](../../../../../translated_images/lt/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Failo pradžioje pridėkite šį kodą `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Šis kodas importuoja `CounterFitConnection` klasę iš `counterfit_connection` modulio, kuris yra pakete `counterfit-connection` anksčiau įdiegto Pip paketo. Tada užmezgamas ryšys su CounterFit programa, veikiančia adresu `127.0.0.1`, tai IP adresas, kurį visada galite naudoti vietiniam kompiuteriui pasiekti (dažnai vadinamam *localhost*), 5000 prievade.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Turėsite atidaryti naują VS Code terminalą pasirinkdami mygtuką **Sukurti naują integruotąjį terminalą** . Taip yra todėl, kad CounterFit programa veikia dabartiniame terminale.

    ![VS Code mygtukas „Sukurti naują integruotąjį terminalą“](../../../../../translated_images/lt/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Šiame naujame terminale paleiskite `app.py` failą kaip anksčiau. CounterFit būsena pasikeis į **Prisijungta** , o šviesos diodas užsidegs.

    ![Counter Fit rodomas kaip prisijungęs](../../../../../translated_images/lt/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Šį kodą rasite aplanke [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Ryšys su aparatine įranga užmegztas sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->