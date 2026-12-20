# Calculator virtual cu o singură placă

În loc să cumperi un dispozitiv IoT, împreună cu senzori și actuatoare, poți folosi computerul pentru a simula hardware IoT. Proiectul [CounterFit](https://github.com/CounterFit-IoT/CounterFit) îți permite să rulezi local o aplicație care simulează hardware IoT, precum senzori și actuatoare, și să accesezi senzorii și actuatoarele din cod Python local, scris în același mod ca și codul pe care l-ai scrie pentru un Raspberry Pi cu hardware fizic.

## Configurare

Pentru a folosi CounterFit, va trebui să instalezi pe computer câteva programe gratuite.

### Sarcină

Instalează software-ul necesar.

1. Instalează Python. Consultă [pagina de descărcări Python](https://www.python.org/downloads/) pentru instrucțiuni despre instalarea celei mai recente versiuni de Python.

1. Instalează Visual Studio Code (VS Code). Acesta este editorul pe care îl vei folosi pentru a scrie în Python codul dispozitivului virtual. Consultă [documentația VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pentru instrucțiuni despre instalarea VS Code.

    > 💁 Poți folosi orice IDE sau editor Python preferi pentru aceste lecții, dar instrucțiunile lecțiilor se bazează pe utilizarea VS Code.

1. Instalează extensia Pylance pentru VS Code. Aceasta este o extensie pentru VS Code care oferă suport pentru limbajul Python. Consultă [documentația extensiei Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pentru instrucțiuni despre instalarea acestei extensii în VS Code.

Instrucțiunile pentru instalarea și configurarea aplicației CounterFit vor fi prezentate la momentul potrivit în instrucțiunile temei, deoarece aceasta se instalează separat pentru fiecare proiect.

## Hello world

În mod tradițional, când începi să folosești un nou limbaj de programare sau o nouă tehnologie, creezi o aplicație „Hello World” - o aplicație mică ce afișează un text precum `"Hello World"` pentru a arăta că toate instrumentele sunt configurate corect.

Aplicația Hello World pentru hardware-ul IoT virtual se va asigura că ai instalat corect Python și Visual Studio Code. De asemenea, se va conecta la CounterFit pentru senzorii și actuatoarele IoT virtuale. Nu va folosi niciun hardware, ci doar se va conecta pentru a confirma că totul funcționează.

Această aplicație va fi într-un folder numit `nightlight`, iar acesta va fi reutilizat cu cod diferit în părțile următoare ale acestei teme pentru a crea aplicația de lumină de veghe.

### Configurează un mediu virtual Python

Una dintre caracteristicile puternice ale Python este posibilitatea de a instala [pachete Pip](https://pypi.org) - acestea sunt pachete de cod scrise de alte persoane și publicate pe internet. Poți instala un pachet Pip pe computer cu o singură comandă, apoi poți folosi acel pachet în codul tău. Vei folosi Pip pentru a instala un pachet cu care să comunici cu CounterFit.

În mod implicit, când instalezi un pachet, acesta este disponibil peste tot pe computer, ceea ce poate cauza probleme legate de versiunile pachetelor - de exemplu, o aplicație poate depinde de o versiune a unui pachet care nu mai funcționează după ce instalezi o versiune nouă pentru o altă aplicație. Pentru a evita această problemă, poți folosi un [mediu virtual Python](https://docs.python.org/3/library/venv.html), adică, în esență, o copie a Python într-un folder dedicat; când instalezi pachete Pip, acestea sunt instalate doar în acel folder.

> 💁 Dacă folosești un Raspberry Pi, nu ai configurat un mediu virtual pe acel dispozitiv pentru a gestiona pachetele Pip; în schimb, folosești pachete globale, deoarece pachetele Grove sunt instalate global de scriptul de instalare.

#### Sarcină - configurează un mediu virtual Python

Configurează un mediu virtual Python și instalează pachetele Pip pentru CounterFit.

1. Din terminal sau din linia de comandă, rulează următoarea comandă într-o locație la alegere pentru a crea un director nou și a naviga în el:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Acum rulează următoarea comandă pentru a crea un mediu virtual în folderul `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Trebuie să apelezi explicit `python3` pentru a crea mediul virtual, în cazul în care ai instalat Python 2 pe lângă Python 3 (cea mai recentă versiune). Dacă ai instalat Python2, apelarea comenzii `python` va folosi Python 2 în loc de Python 3

1. Activează mediul virtual:

    * Pe Windows:
        * Dacă folosești Command Prompt sau Command Prompt prin Windows Terminal, rulează:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Dacă folosești PowerShell, rulează:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Dacă primești o eroare care spune că rularea scripturilor este dezactivată pe acest sistem, va trebui să activezi rularea scripturilor setând o politică de execuție adecvată. Poți face acest lucru lansând PowerShell ca administrator, apoi rulând următoarea comandă:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Introdu `Y` când ți se cere confirmarea. Apoi repornește PowerShell și încearcă din nou.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Aceste comenzi trebuie rulate din aceeași locație în care ai rulat comanda pentru crearea mediului virtual. Nu va trebui niciodată să navighezi în folderul `.venv` ; ar trebui să rulezi întotdeauna comanda de activare și orice comandă pentru instalarea pachetelor sau rularea codului din folderul în care te aflai când ai creat mediul virtual.

1. După activarea mediului virtual, comanda implicită `python` va rula versiunea de Python folosită pentru crearea mediului virtual. Rulează următoarea comandă pentru a afla versiunea:

    ```sh
    python --version
    ```

    Rezultatul ar trebui să conțină următoarele:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Versiunea ta de Python poate fi diferită - dacă este versiunea 3.6 sau una mai nouă, este în regulă. Dacă nu, șterge acest folder, instalează o versiune mai nouă de Python și încearcă din nou.

1. Rulează următoarele comenzi pentru a instala pachetele Pip pentru CounterFit. Aceste pachete includ aplicația principală CounterFit, precum și module adaptoare pentru hardware-ul Grove. Aceste module adaptoare îți permit să scrii cod ca și cum ai programa senzori și actuatoare fizice din ecosistemul Grove, dar conectate la dispozitive IoT virtuale.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Aceste pachete pip vor fi instalate doar în mediul virtual și nu vor fi disponibile în afara acestuia.

### Scrie codul

După ce mediul virtual Python este gata, poți scrie codul aplicației „Hello World”.

#### Sarcină - scrie codul

Creează o aplicație Python care afișează `"Hello World"` în consolă.

1. Din terminal sau din linia de comandă, rulează următoarea comandă în mediul virtual pentru a crea un fișier Python numit `app.py`:

    * În Windows, rulează:

        ```cmd
        type nul > app.py
        ```

    * Pe macOS sau Linux, rulează:

        ```cmd
        touch app.py
        ```

1. Deschide folderul curent în VS Code:

    ```sh
    code .
    ```

    > 💁 Dacă terminalul afișează `command not found` pe macOS, înseamnă că VS Code nu a fost adăugat la PATH. Poți adăuga VS Code la PATH urmând instrucțiunile din secțiunea [Lansarea din linia de comandă din documentația VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) și apoi rulând comanda. În Windows și Linux, VS Code este adăugat implicit la PATH.

1. Când se lansează VS Code, acesta va activa mediul virtual Python. Mediul virtual selectat va apărea în bara de stare de jos:

    ![VS Code afișând mediul virtual selectat](../../../../../translated_images/ro/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Dacă terminalul VS Code era deja deschis la pornirea VS Code, mediul virtual nu va fi activat în el. Cel mai simplu este să închizi terminalul folosind butonul **Închide instanța activă a terminalului** :

    ![Butonul VS Code „Închide instanța activă a terminalului”](../../../../../translated_images/ro/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Îți poți da seama dacă mediul virtual este activ în terminal deoarece numele acestuia va apărea ca prefix în promptul terminalului. De exemplu, ar putea fi:

    ```sh
    (.venv) ➜  nightlight
    ```

    Dacă nu ai `.venv` ca prefix în prompt, mediul virtual nu este activ în terminal.

1. Deschide un terminal VS Code nou selectând *Terminal -> Terminal nou sau apăsând `` CTRL+` ``. Noul terminal va încărca mediul virtual, iar comanda de activare va apărea în terminal. Numele mediului virtual va apărea și în prompt (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Deschide fișierul `app.py` din exploratorul VS Code și adaugă următorul cod:

    ```python
    print('Hello World!')
    ```

    Funcția `print` afișează în consolă orice valoare transmisă acesteia.

1. Din terminalul VS Code, rulează următoarea comandă pentru a rula aplicația Python:

    ```sh
    python app.py
    ```

    În rezultat va apărea următoarele:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Programul tău „Hello World” a funcționat cu succes!

### Conectează „hardware-ul”

Ca al doilea pas al aplicației „Hello World”, vei rula aplicația CounterFit și îți vei conecta codul la aceasta. Acesta este echivalentul virtual al conectării unui hardware IoT la un kit de dezvoltare.

#### Sarcină - conectează „hardware-ul”

1. Din terminalul VS Code, lansează aplicația CounterFit cu următoarea comandă:

    ```sh
    counterfit
    ```

    Aplicația va porni și se va deschide în browserul web:

    ![The Counter Fit app running in a browser](../../../../../translated_images/ro/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Adaugă următorul cod la începutul fișierului `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Acest cod importă clasa `CounterFitConnection` din modulul `counterfit_connection` , care provine din pachetul `counterfit-connection` pip instalat anterior. Apoi inițializează o conexiune la aplicația CounterFit care rulează la adresa `127.0.0.1`, o adresă IP pe care o poți folosi oricând pentru a accesa computerul local (denumită adesea *localhost*), pe portul 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Va trebui să deschizi un terminal VS Code nou selectând butonul **Creează un terminal integrat nou** . Acest lucru este necesar deoarece aplicația CounterFit rulează în terminalul curent.

    ![Butonul VS Code „Creează un terminal integrat nou”](../../../../../translated_images/ro/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. În acest terminal nou, rulează fișierul `app.py` ca mai înainte. Starea CounterFit se va schimba în **Conectat** iar LED-ul se va aprinde.

    ![CounterFit indică starea de conectare](../../../../../translated_images/ro/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Poți găsi acest cod în folderul [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Conectarea la hardware a reușit!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->