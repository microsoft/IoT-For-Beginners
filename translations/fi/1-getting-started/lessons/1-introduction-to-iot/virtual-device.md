# Virtuaalinen yhden piirilevyn tietokone

Sen sijaan, että ostaisit IoT-laitteen sekä antureita ja toimilaitteita, voit simuloida IoT-laitteistoa tietokoneellasi. [CounterFit-projekti](https://github.com/CounterFit-IoT/CounterFit) mahdollistaa sovelluksen suorittamisen paikallisesti. Sovellus simuloi IoT-laitteistoa, kuten antureita ja toimilaitteita, ja voit käyttää antureita ja toimilaitteita paikallisesta Python-koodista, joka kirjoitetaan samalla tavalla kuin Raspberry Pi -laitteelle fyysistä laitteistoa käytettäessä.

## Asennus

CounterFitin käyttöä varten sinun on asennettava tietokoneellesi muutamia maksuttomia ohjelmistoja.

### Tehtävä

Asenna tarvittavat ohjelmistot.

1. Asenna Python. Katso ohjeet [Pythonin lataussivulta](https://www.python.org/downloads/) Pythonin uusimman version asentamiseen.

1. Asenna Visual Studio Code (VS Code). Tämä on editori, jolla kirjoitat virtuaalilaitteesi Python-koodin. Katso ohjeet [VS Coden dokumentaatiosta](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) VS Coden asentamiseen.

    > 💁 Voit käyttää näissä oppitunneissa haluamaasi Python-IDE:tä tai -editoria, mutta ohjeissa oletetaan, että käytät VS Codea.

1. Asenna VS Code Pylance -laajennus. Tämä VS Coden laajennus tarjoaa tuen Python-kielelle. Katso ohjeet [Pylance-laajennuksen dokumentaatiosta](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) laajennuksen asentamiseen VS Codeen.

CounterFit-sovelluksen asennus- ja määritysohjeet annetaan tehtävän ohjeissa silloin, kun niitä tarvitaan, sillä sovellus asennetaan projektikohtaisesti.

## Hello world

Uuden ohjelmointikielen tai teknologian käytön alkaessa on tapana luoda Hello World -sovellus – pieni sovellus, joka tulostaa esimerkiksi tekstin `"Hello World"` osoittaakseen, että kaikki työkalut on määritetty oikein.

Virtuaalista IoT-laitteistoa varten tehtävä Hello World -sovellus varmistaa, että Python ja Visual Studio Code on asennettu oikein. Se muodostaa myös yhteyden CounterFitiin virtuaalisia IoT-antureita ja -toimilaitteita varten. Se ei käytä laitteistoa, vaan muodostaa yhteyden varmistaakseen, että kaikki toimii.

Tämä sovellus sijoitetaan kansioon nimeltä `nightlight`, ja sitä käytetään uudelleen eri koodin kanssa tämän tehtävän myöhemmissä osissa yövalosovelluksen rakentamiseen.

### Python-virtuaaliympäristön määrittäminen

Yksi Pythonin tehokkaista ominaisuuksista on mahdollisuus asentaa [Pip-paketteja](https://pypi.org) – nämä ovat muiden ihmisten kirjoittamia ja Internetissä julkaisemia koodipaketteja. Voit asentaa Pip-paketin tietokoneellesi yhdellä komennolla ja käyttää sitä sitten koodissasi. Asennat Pipillä paketin, jolla voit kommunikoida CounterFitin kanssa.

Oletusarvoisesti asentamasi paketti on käytettävissä kaikkialla tietokoneellasi. Tämä voi aiheuttaa ongelmia pakettiversioiden kanssa – esimerkiksi jokin sovellus voi olla riippuvainen paketin versiosta, joka lakkaa toimimasta, kun asennat toista sovellusta varten uuden version. Voit kiertää tämän ongelman käyttämällä [Python-virtuaaliympäristöä](https://docs.python.org/3/library/venv.html), joka on käytännössä Pythonin kopio omassa kansiossaan. Kun asennat Pip-paketteja, ne asennetaan vain kyseiseen kansioon.

> 💁 Jos käytät Raspberry Pi:tä, et ole määrittänyt siihen virtuaaliympäristöä Pip-pakettien hallintaa varten, vaan käytät yleisiä paketteja, sillä asennuskomentosarja asentaa Grove-paketit yleisesti.

#### Tehtävä – Python-virtuaaliympäristön määrittäminen

Määritä Python-virtuaaliympäristö ja asenna CounterFitin Pip-paketit.

1. Luo uusi hakemisto ja siirry siihen suorittamalla päätelaitteessa tai komentorivillä seuraava komento haluamassasi sijainnissa:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Luo sitten virtuaaliympäristö kansioon `.venv` kansio

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Sinun on kutsuttava nimenomaisesti `python3` virtuaaliympäristön luomiseksi siltä varalta, että Python 3:n lisäksi sinulla on asennettuna Python 2 (uusin versio). Jos sinulla on asennettuna Python 2, komennon `python` käyttäminen käynnistää Python 2:n Python 3:n sijaan

1. Ota virtuaaliympäristö käyttöön:

    * Windowsissa:
        * Jos käytät komentokehotetta tai Windows Terminalin komentokehotetta, suorita:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jos käytät PowerShelliä, suorita:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Jos saat virheilmoituksen, jonka mukaan komentosarjojen suorittaminen on estetty tässä järjestelmässä, sinun on sallittava niiden suorittaminen asettamalla sopiva suorituskäytäntö. Voit tehdä tämän käynnistämällä PowerShellin järjestelmänvalvojana ja suorittamalla sitten seuraavan komennon:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Kirjoita `Y` kun sinua pyydetään vahvistamaan. Käynnistä sitten PowerShell uudelleen ja yritä uudelleen.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Nämä komennot on suoritettava samasta sijainnista, jossa suoritit virtuaaliympäristön luomiskomennon. Sinun ei tarvitse siirtyä `.venv` kansioon. Suorita aktivointikomento sekä kaikki pakettien asennus- ja koodin suorituskomennot aina kansiosta, jossa loit virtuaaliympäristön.

1. Kun virtuaaliympäristö on aktivoitu, oletusarvoinen `python` komento suorittaa sen Python-version, jolla virtuaaliympäristö luotiin. Tarkista versio suorittamalla seuraava komento:

    ```sh
    python --version
    ```

    Tulosteessa pitäisi näkyä seuraava:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Python-versiosi voi olla eri – kunhan se on versiota 3.6 tai uudempi, kaikki on kunnossa. Muussa tapauksessa poista tämä kansio, asenna Pythonin uudempi versio ja yritä uudelleen.

1. Asenna CounterFitin Pip-paketit suorittamalla seuraavat komennot. Näihin paketteihin kuuluvat CounterFit-sovellus sekä Grove-laitteiston sovittimet. Niiden avulla voit kirjoittaa koodia ikään kuin ohjelmoisit Grove-ekosysteemin fyysisiä antureita ja toimilaitteita, jotka on kuitenkin yhdistetty virtuaalisiin IoT-laitteisiin.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Nämä pip-paketit asennetaan vain virtuaaliympäristöön, eivätkä ne ole käytettävissä sen ulkopuolella.

### Kirjoita koodi

Kun Python-virtuaaliympäristö on valmis, voit kirjoittaa Hello World -sovelluksen koodin

#### Tehtävä – koodin kirjoittaminen

Luo Python-sovellus, joka tulostaa `"Hello World"` konsoliin.

1. Luo Python-tiedosto nimeltä suorittamalla seuraava komento päätelaitteessa tai komentorivillä virtuaaliympäristön sisällä: `app.py`:

    * Suorita Windowsissa:

        ```cmd
        type nul > app.py
        ```

    * Suorita macOS:ssä tai Linuxissa:

        ```cmd
        touch app.py
        ```

1. Avaa nykyinen kansio VS Codessa:

    ```sh
    code .
    ```

    > 💁 Jos päätelaitteessa näkyy `command not found` macOS:ssä, VS Codea ei ole lisätty PATH-muuttujaan. Voit lisätä VS Coden PATH-muuttujaan noudattamalla ohjeita kohdassa [VS Coden dokumentaation komentoriviltä käynnistämistä käsittelevässä osiossa](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) ja suorittamalla komennon sen jälkeen. Windowsissa ja Linuxissa VS Code lisätään PATH-muuttujaan oletusarvoisesti.

1. Kun VS Code käynnistyy, se aktivoi Python-virtuaaliympäristön. Valittu virtuaaliympäristö näkyy alareunan tilapalkissa:

    ![VS Codessa näkyy valittu virtuaaliympäristö](../../../../../translated_images/fi/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jos VS Code -pääte on jo käynnissä VS Coden käynnistyessä, virtuaaliympäristöä ei ole aktivoitu siinä. Helpoin tapa on sulkea pääte painamalla **Sulje aktiivinen pääteistunto** -painiketta:

    ![VS Coden Sulje aktiivinen pääteistunto -painike](../../../../../translated_images/fi/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Voit tarkistaa, onko virtuaaliympäristö aktivoitu päätteessä, katsomalla, näkyykö sen nimi päätteen kehotteen alussa. Esimerkiksi:

    ```sh
    (.venv) ➜  nightlight
    ```

    Jos kehotteen alussa ei ole `.venv` -merkintää, virtuaaliympäristö ei ole aktiivinen päätteessä.

1. Avaa uusi VS Code -pääte valitsemalla *Pääte –> Uusi pääte tai painamalla `` CTRL+` ``. Uusi pääte lataa virtuaaliympäristön, ja sen aktivointikutsu näkyy päätteessä. Myös kehotteessa näkyy virtuaaliympäristön nimi (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Avaa VS Coden Resurssienhallinnasta tiedosto `app.py` ja lisää siihen seuraava koodi:

    ```python
    print('Hello World!')
    ```

    Funktio `print` tulostaa sille välitetyn arvon konsoliin.

1. Suorita Python-sovellus VS Code -päätteestä seuraavalla komennolla:

    ```sh
    python app.py
    ```

    Tulosteessa näkyy seuraava:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Hello World -ohjelmasi toimi!

### Yhdistä ”laitteisto”

Toisena Hello World -vaiheena suoritat CounterFit-sovelluksen ja yhdistät koodisi siihen. Tämä vastaa virtuaalisesti IoT-laitteiston kytkemistä kehityssarjaan.

#### Tehtävä – ”laitteiston” yhdistäminen

1. Käynnistä CounterFit-sovellus VS Code -päätteestä seuraavalla komennolla:

    ```sh
    counterfit
    ```

    Sovellus käynnistyy ja avautuu verkkoselaimessasi:

    ![The Counter Fit app running in a browser](../../../../../translated_images/fi/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Lisää seuraava koodi tiedoston `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    alkuun. Tämä koodi tuo käyttöön `CounterFitConnection` luokan `counterfit_connection` moduulista. Moduuli sisältyy `counterfit-connection` pip-pakettiin, jonka asensit aiemmin. Koodi alustaa sitten yhteyden CounterFit-sovellukseen, joka on käynnissä osoitteessa `127.0.0.1`, joka on IP-osoite, jolla voit aina käyttää paikallista tietokonettasi (jota kutsutaan usein nimellä *localhost*), portissa 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Avaa uusi VS Code -pääte valitsemalla **Luo uusi integroitu pääte** -painike. Näin toimitaan, koska CounterFit-sovellus on käynnissä nykyisessä päätteessä.

    ![VS Coden Luo uusi integroitu pääte -painike](../../../../../translated_images/fi/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Suorita tässä uudessa päätteessä `app.py` tiedosto kuten aiemmin. CounterFitin tila muuttuu muotoon **Yhdistetty** ja LED syttyy.

    ![CounterFit näyttää olevan yhdistetty](../../../../../translated_images/fi/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Löydät tämän koodin [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) kansiosta.

😀 Yhteyden muodostaminen laitteistoon onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->