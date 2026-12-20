# Virtualno računalo s jednom pločom

Umjesto da kupite IoT uređaj zajedno sa senzorima i aktuatorima, možete upotrijebiti svoje računalo za simulaciju IoT hardvera. Projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit) omogućuje vam lokalno pokretanje aplikacije koja simulira IoT hardver, primjerice senzore i aktuatore, te pristup senzorima i aktuatorima iz lokalnog Python koda napisanog na isti način kao kod koji biste napisali za Raspberry Pi s fizičkim hardverom.

## Postavljanje

Da biste upotrebljavali CounterFit, na računalo ćete morati instalirati besplatan softver.

### Zadatak

Instalirajte potreban softver.

1. Instalirajte Python. Upute za instalaciju najnovije verzije Pythona potražite na stranici [za preuzimanje Pythona](https://www.python.org/downloads/) .

1. Instalirajte Visual Studio Code (VS Code). To je uređivač koji ćete upotrebljavati za pisanje koda za virtualni uređaj u Pythonu. Upute za instalaciju VS Codea potražite u [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Za ove lekcije možete upotrebljavati bilo koji Python IDE ili uređivač ako imate omiljeni alat, no upute će biti prilagođene upotrebi VS Codea.

1. Instalirajte proširenje Pylance za VS Code. To je proširenje za VS Code koje pruža podršku za programski jezik Python. Upute za instalaciju tog proširenja u VS Codeu potražite u [dokumentaciji za proširenje Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

Upute za instalaciju i konfiguraciju aplikacije CounterFit dobit ćete u odgovarajućem trenutku u uputama za zadatak jer se instalira zasebno za svaki projekt.

## Pozdrav svijete

Pri učenju novog programskog jezika ili tehnologije uobičajeno je započeti izradom aplikacije „Pozdrav svijete” – male aplikacije koja ispisuje nešto poput teksta `"Hello World"` kako biste provjerili jesu li svi alati ispravno konfigurirani.

Aplikacija „Pozdrav svijete” za virtualni IoT hardver omogućit će vam da provjerite jesu li Python i Visual Studio Code ispravno instalirani. Povezat će se i s CounterFitom za virtualne IoT senzore i aktuatore. Neće upotrebljavati nikakav hardver, već će se samo povezati kako bi se provjerilo radi li sve.

app `nightlight`, a ponovno ćete je upotrijebiti s drugim kodom u kasnijim dijelovima ovog zadatka za izradu noćnog svjetla.

### Konfigurirajte Pythonovo virtualno okruženje

Jedna od moćnih značajki Pythona jest mogućnost instaliranja [Pip paketa](https://pypi.org) – to su paketi koda koje su napisali drugi i objavili na internetu. Pip paket možete instalirati na računalo jednom naredbom, a zatim ga upotrijebiti u svom kodu. Pip ćete upotrijebiti za instalaciju paketa za komunikaciju s CounterFitom.

Prema zadanim postavkama, nakon instalacije paket je dostupan posvuda na računalu, što može dovesti do problema s verzijama paketa – primjerice, jedna aplikacija može ovisiti o određenoj verziji paketa koja prestane raditi nakon što instalirate noviju verziju za neku drugu aplikaciju. Da biste izbjegli taj problem, možete upotrijebiti [Pythonovo virtualno okruženje](https://docs.python.org/3/library/venv.html), koje je zapravo kopija Pythona u posebnoj mapi; instalirani Pip paketi instaliraju se samo u tu mapu.

> 💁 Ako upotrebljavate Raspberry Pi, na tom uređaju niste postavili virtualno okruženje za upravljanje Pip paketima, već upotrebljavate globalne pakete jer se Grove paketi globalno instaliraju skriptom za instalaciju.

#### Zadatak – konfigurirajte Pythonovo virtualno okruženje

Konfigurirajte Pythonovo virtualno okruženje i instalirajte Pip pakete za CounterFit.

1. U terminalu ili naredbenom retku pokrenite sljedeću naredbu na željenom mjestu da biste stvorili novi direktorij i prešli u njega:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Zatim pokrenite sljedeće da biste stvorili virtualno okruženje u mapi `.venv` mapi

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Morate izričito pozvati `python3` da biste stvorili virtualno okruženje, za slučaj da uz Python 3 imate instaliran i Python 2 (najnoviju verziju). Ako imate instaliran Python 2, pozivom naredbe `python` upotrijebit ćete Python 2 umjesto Pythona 3

1. Aktivirajte virtualno okruženje:

    * U sustavu Windows:
        * Ako upotrebljavate naredbeni redak ili naredbeni redak u sklopu Windows Terminala, pokrenite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ako upotrebljavate PowerShell, pokrenite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Ako se prikaže pogreška da je pokretanje skripti onemogućeno na ovom sustavu, morat ćete omogućiti pokretanje skripti postavljanjem odgovarajućih pravila izvršavanja. To možete učiniti tako da pokrenete PowerShell kao administrator, a zatim pokrenete sljedeću naredbu:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Unesite `Y` kada se zatraži potvrda. Zatim ponovno pokrenite PowerShell i pokušajte ponovo.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te naredbe trebate pokrenuti na istom mjestu na kojem ste pokrenuli naredbu za stvaranje virtualnog okruženja. Nikada nećete morati prelaziti u mapu `.venv` ; uvijek pokrenite naredbu za aktivaciju te sve naredbe za instalaciju paketa ili pokretanje koda iz mape u kojoj ste stvorili virtualno okruženje.

1. Nakon aktivacije virtualnog okruženja, zadana naredba `python` pokrenut će verziju Pythona koja je upotrijebljena za stvaranje virtualnog okruženja. Pokrenite sljedeće da biste saznali verziju:

    ```sh
    python --version
    ```

    U izlazu bi se trebalo prikazati sljedeće:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Vaša verzija Pythona može se razlikovati – sve dok je riječ o verziji 3.6 ili novijoj, sve je u redu. Ako nije, izbrišite ovu mapu, instalirajte noviju verziju Pythona i pokušajte ponovo.

1. Pokrenite sljedeće naredbe da biste instalirali Pip pakete za CounterFit. Ti paketi uključuju glavnu aplikaciju CounterFit i prilagodnike za Groveov hardver. Ti vam prilagodnici omogućuju pisanje koda kao da programirate fizičke senzore i aktuatore iz ekosustava Grove, ali povezane s virtualnim IoT uređajima.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Ti Pip paketi instalirat će se samo u virtualno okruženje i neće biti dostupni izvan njega.

### Napišite kod

Kad Pythonovo virtualno okruženje bude spremno, možete napisati kod za aplikaciju „Pozdrav svijete”.

#### Zadatak – napišite kod

Izradite Pythonovu aplikaciju koja će ispisati `"Hello World"` u konzolu.

1. U terminalu ili naredbenom retku pokrenite sljedeće unutar virtualnog okruženja da biste stvorili Pythonovu datoteku pod nazivom `app.py`:

    * U sustavu Windows pokrenite:

        ```cmd
        type nul > app.py
        ```

    * U sustavu macOS ili Linux pokrenite:

        ```cmd
        touch app.py
        ```

1. Otvorite trenutačnu mapu u VS Codeu:

    ```sh
    code .
    ```

    > 💁 Ako terminal vrati `command not found` u sustavu macOS, to znači da VS Code nije dodan u vaš PATH. VS Code možete dodati u svoj PATH slijedeći upute u odjeljku [Pokretanje iz naredbenog retka u dokumentaciji za VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) i zatim pokrenuti naredbu. U sustavima Windows i Linux VS Code se prema zadanim postavkama dodaje u PATH.

1. Kad se VS Code pokrene, aktivirat će Pythonovo virtualno okruženje. Odabrano virtualno okruženje prikazat će se na donjoj traci stanja:

    ![VS Code s prikazanim odabranim virtualnim okruženjem](../../../../../translated_images/hr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ako je terminal u VS Codeu već pokrenut pri pokretanju VS Codea, u njemu neće biti aktivirano virtualno okruženje. Najlakše je zatvoriti terminal pomoću gumba **Zatvori aktivnu instancu terminala** :

    ![Gumb „Zatvori aktivnu instancu terminala” u VS Codeu](../../../../../translated_images/hr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Možete provjeriti je li virtualno okruženje aktivirano u terminalu tako da pogledate pojavljuje li se naziv virtualnog okruženja kao prefiks u odzivniku terminala. Primjerice, moglo bi izgledati ovako:

    ```sh
    (.venv) ➜  nightlight
    ```

    Ako `.venv` nije prefiks u odzivniku, virtualno okruženje nije aktivno u terminalu.

1. Otvorite novi terminal u VS Codeu tako da odaberete *Terminal –> Novi terminal ili pritisnete `` CTRL+` ``. U novom će se terminalu učitati virtualno okruženje, a poziv za njegovu aktivaciju prikazat će se u terminalu. U odzivniku će se prikazivati i naziv virtualnog okruženja (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otvorite datoteku `app.py` u pregledniku VS Codea i dodajte sljedeći kod:

    ```python
    print('Hello World!')
    ```

    Funkcija `print` ispisuje u konzolu sve što joj se proslijedi.

1. U terminalu VS Codea pokrenite sljedeće da biste pokrenuli Pythonovu aplikaciju:

    ```sh
    python app.py
    ```

    U izlazu će se prikazati sljedeće:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Vaš program „Pozdrav svijete” uspješno je pokrenut!

### Povežite „hardver”

Kao drugi korak izrade aplikacije „Pozdrav svijete” pokrenut ćete aplikaciju CounterFit i povezati svoj kod s njom. To je virtualni ekvivalent priključivanja IoT hardvera na razvojni komplet.

#### Zadatak – povežite „hardver”

1. U terminalu VS Codea pokrenite aplikaciju CounterFit sljedećom naredbom:

    ```sh
    counterfit
    ```

    Aplikacija će se pokrenuti i otvoriti u vašem web-pregledniku:

    ![The Counter Fit app running in a browser](../../../../../translated_images/hr/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Dodajte sljedeći kod na početak datoteke `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Ovaj kod uvozi `CounterFitConnection` klasu iz modula `counterfit_connection` , koji dolazi iz `counterfit-connection` Pip paketa koji ste ranije instalirali. Zatim uspostavlja vezu s aplikacijom CounterFit koja je pokrenuta na adresi `127.0.0.1`, što je IP adresa koju uvijek možete upotrijebiti za pristup lokalnom računalu (koja se često naziva *localhost*), na priključku 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Morat ćete otvoriti novi terminal u VS Codeu tako da odaberete gumb **Stvori novi integrirani terminal** . To je zato što je aplikacija CounterFit pokrenuta u trenutačnom terminalu.

    ![Gumb „Stvori novi integrirani terminal” u VS Codeu](../../../../../translated_images/hr/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. U tom novom terminalu pokrenite datoteku `app.py` kao i prije. Stanje aplikacije CounterFit promijenit će se u **Povezano** i LED će zasvijetliti.

    ![Prikaz povezanog uređaja u aplikaciji CounterFit](../../../../../translated_images/hr/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Taj kod možete pronaći u mapi [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Uspješno ste se povezali s hardverom!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->