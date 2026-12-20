# Raspberry Pi

Računalo [Raspberry Pi](https://raspberrypi.org) je jednopločno računalo. Senzore i aktuatore možete dodavati pomoću širokog raspona uređaja i ekosustava, a u ovim lekcijama koristit ćete hardverski ekosustav pod nazivom [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Programirat ćete svoj Pi i pristupati senzorima Grove pomoću Pythona.

![Raspberry Pi 4](../../../../../translated_images/hr/raspberry-pi-4.fd4590d308c3d456.webp)

## Postavljanje

Ako Raspberry Pi koristite kao IoT hardver, imate dvije mogućnosti: možete proći kroz sve ove lekcije i programirati izravno na Piju ili se možete daljinski povezati s Pijem bez monitora i tipkovnice te programirati s računala.

Prije početka trebate povezati i Grove Base Hat s Pijem.

### Zadatak – postavljanje

Instalirajte Grove Base Hat na Pi i konfigurirajte Pi

1. Povežite Grove Base Hat s Pijem. Utičnica na pločici postavlja se preko svih GPIO pinova na Piju i klizi niz njih dok čvrsto ne sjedne na osnovnu pločicu. Postavlja se iznad Pi uređaja i prekriva ga.

    ![Postavljanje Grove Hata](../../../../../images/pi-grove-hat-fitting.gif)

1. Odlučite kako želite programirati Pi i otvorite odgovarajući odjeljak u nastavku:

    * [Rad izravno na Piju](#work-directly-on-your-pi)
    * [Daljinski pristup za programiranje Pi uređaja](#remote-access-to-code-the-pi)

### Rad izravno na Piju

Ako želite raditi izravno na Piju, možete upotrijebiti stolnu verziju Raspberry Pi OS-a i instalirati sve potrebne alate.

#### Zadatak – rad izravno na Piju

Pripremite Pi za razvoj.

1. Slijedite upute u [vodiču za postavljanje Raspberry Pi uređaja](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) kako biste postavili Pi, povezali ga s tipkovnicom,/mišem/i monitorom, povezali ga s Wi-Fi ili Ethernet mrežom te ažurirali softver.

Za programiranje Pi uređaja pomoću Grove senzora i aktuatora trebat ćete instalirati uređivač za pisanje koda uređaja te razne biblioteke i alate za rad s hardverom Grove.

1. Kad se Pi ponovno pokrene, pokrenite Terminal klikom na ikonu **Terminal** na gornjoj traci izbornika ili odabirom stavke *Izbornik –> Pribor –> Terminal*

1. Pokrenite sljedeću naredbu kako biste provjerili jesu li OS i instalirani softver ažurni:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Pokrenite sljedeće naredbe kako biste instalirali sve potrebne biblioteke za hardver Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najprije se instalira Git, kao i Pip za instaliranje Python paketa.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Ponovno pokrenite Pi putem izbornika ili pokretanjem sljedeće naredbe u Terminalu:

    ```sh
    sudo reboot
    ```

1. Kad se Pi ponovno pokrene, ponovno pokrenite Terminal i pokrenite sljedeću naredbu da biste instalirali [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – uređivač koji ćete koristiti za pisanje koda uređaja u Pythonu.

    ```sh
    sudo apt install code
    ```

    Nakon instalacije, VS Code bit će dostupan na gornjem izborniku.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Instalirajte Pylance. To je proširenje za VS Code koje omogućuje podršku za jezik Python. Upute za instalaciju ovog proširenja u VS Codeu potražite u [dokumentaciji proširenja Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Daljinski pristup za programiranje Pi uređaja

Umjesto da programirate izravno na Piju, možete ga pokretati bez monitora i tipkovnice te ga konfigurirati i programirati s računala pomoću Visual Studio Codea./miša/i monitora, te ga konfigurirati i programirati s računala pomoću Visual Studio Codea.

#### Postavljanje Pi OS-a

Za daljinsko programiranje Pi OS mora biti instaliran na SD kartici.

##### Zadatak – postavljanje Pi OS-a

Postavite Pi OS za rad bez monitora i tipkovnice.

1. Preuzmite **Raspberry Pi Imager** sa stranice sa softverom za [Raspberry Pi OS](https://www.raspberrypi.org/software/) i instalirajte ga

1. Aseta SD kartica tietokoneeseesi tarvittaessa sovittimen avulla

1. Pokrenite Raspberry Pi Imager

1. U Raspberry Pi Imagerissa odaberite painike **ODABERI OS** ja valitse sitten *Raspberry Pi OS (Muut)*, ja sitten *Raspberry Pi OS Lite (32-bittinen)*

    ![Raspberry Pi Imager, jossa Raspberry Pi OS Lite on valittuna](../../../../../translated_images/hr/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite on Raspberry Pi OS -versio, jossa ei ole työpöydän käyttöliittymää eikä käyttöliittymään perustuvia työkaluja. Niitä ei tarvita ilman näyttöä ja näppäimistöä käytettävässä Pi-laitteessa, joten asennus on pienempi ja käynnistysaika lyhyempi.

1. Odaberite painike **ODABERI TALLENNUS** ja valitse sitten SD-korttisi

1. Käynnistä **Lisäasetukset** painamalla `Ctrl+Shift+X`. Näiden asetusten avulla voit määrittää Raspberry Pi OS:n asetuksia ennalta ennen sen kirjoittamista SD-kortille.

    1. Valitse **Ota SSH käyttöön** -valintaruutu ja aseta salasana `pi` käyttäjälle. Tätä salasanaa käytät myöhemmin Pi-laitteeseen kirjautumiseen.

    1. Jos aiot muodostaa yhteyden Pi-laitteeseen Wi-Fi-yhteyden kautta, valitse **Määritä Wi-Fi** -valintaruutu, anna Wi-Fi-verkkosi SSID ja salasana sekä valitse Wi-Fi-maasi. Tätä ei tarvitse tehdä, jos käytät Ethernet-kaapelia. Varmista, että yhdistät samaan verkkoon kuin tietokoneesi.

    1. Valitse **Määritä alueasetukset** -valintaruutu ja aseta maa sekä aikavyöhyke

    1. Valitse **TALLENNA** -painike

1. Valitse **KIRJOITA** -painike kirjoittaaksesi käyttöjärjestelmän SD-kortille. Jos käytät macOS:ää, sinua pyydetään antamaan salasanasi, koska levykuvia kirjoittava taustalla toimiva työkalu tarvitsee järjestelmänvalvojan oikeudet.

Käyttöjärjestelmä kirjoitetaan SD-kortille. Kun kirjoitus on valmis, käyttöjärjestelmä poistaa kortin ja ilmoittaa siitä. Poista SD-kortti tietokoneesta, aseta se Pi-laitteeseen, käynnistä Pi ja odota noin kaksi minuuttia, jotta se käynnistyy kunnolla.

#### Yhdistä Pi-laitteeseen

Seuraavaksi muodostetaan etäyhteys Pi-laitteeseen. Voit tehdä sen käyttämällä `ssh`, joka on saatavilla macOS:ssä, Linuxissa ja Windowsin uusimmissa versioissa.

##### Zadatak – povezivanje s Pi uređajem

Pristupite Piju daljinski.

1. Pokrenite Terminal ili naredbeni redak i unesite sljedeću naredbu za povezivanje s Pi uređajem:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Ako koristite stariju verziju sustava Windows koja nema instaliran `ssh` , možete upotrijebiti OpenSSH. Upute za instalaciju potražite u [dokumentaciji za instalaciju OpenSSH-a](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Time biste se trebali povezati s Pijem i dobiti upit za lozinku.

    Mogućnost pronalaženja računala na mreži pomoću `<hostname>.local` relativno je nova značajka u Linuxu i Windowsu. Ako koristite Linux ili Windows i dobijete pogrešku da se naziv glavnog računala ne može pronaći, trebat ćete instalirati dodatni softver da biste omogućili umrežavanje ZeroConf (koje Apple naziva i Bonjour):

    1. Ako koristite Linux, instalirajte Avahi pomoću sljedeće naredbe:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Ako koristite Windows, najjednostavniji način da omogućite ZeroConf jest instalirati [Bonjour Print Services za Windows](http://support.apple.com/kb/DL999). Možete instalirati i [iTunes za Windows](https://www.apple.com/itunes/download/) kako biste dobili noviju verziju uslužnog programa (koja nije dostupna samostalno).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Unesite lozinku koju ste postavili u naprednim opcijama Raspberry Pi Imagera

#### Konfiguriranje softvera na Piju

Nakon povezivanja s Pijem trebate provjeriti je li OS ažuran te instalirati razne biblioteke i alate za rad s hardverom Grove.

##### Zadatak – konfiguriranje softvera na Piju

Konfigurirajte instalirani softver na Piju i instalirajte biblioteke Grove.

1. U svojoj `ssh` sesiji pokrenite sljedeću naredbu za ažuriranje Pi uređaja, a zatim ga ponovno pokrenite:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi će se ažurirati i ponovno pokrenuti. Vaša `ssh` sesija završit će kada se Pi ponovno pokrene, stoga pričekajte oko 30 sekundi pa se ponovno povežite.

1. U ponovno uspostavljenoj `ssh` sesiji pokrenite sljedeće naredbe kako biste instalirali sve potrebne biblioteke za hardver Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najprije se instalira Git, kao i Pip za instaliranje Python paketa.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Ponovno pokrenite Pi pokretanjem sljedeće naredbe:

    ```sh
    sudo reboot
    ```

    Sesija `ssh` završit će kada se Pi ponovno pokrene. Nema potrebe za ponovnim povezivanjem.

#### Konfiguriranje VS Codea za daljinski pristup

Kad je Pi konfiguriran, možete se povezati s njim pomoću Visual Studio Codea (VS Code) na računalu. Riječ je o besplatnom uređivaču teksta za razvojne programere koji ćete koristiti za pisanje koda uređaja u Pythonu.

##### Zadatak – konfiguriranje VS Codea za daljinski pristup

Instalirajte potreban softver i povežite se s Pijem daljinski.

1. Instalirajte VS Code na računalo slijedeći upute u [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Slijedite upute u [dokumentaciji za udaljeni razvoj u VS Codeu putem SSH-a](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) kako biste instalirali potrebne komponente

1. Slijedeći iste upute, povežite VS Code s Pijem

1. Nakon povezivanja slijedite upute za [upravljanje proširenjima](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) kako biste instalirali proširenje [Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) daljinski na Pi

## Pozdrav, svijete

Uobičajeno je na početku rada s novim programskim jezikom ili tehnologijom izraditi aplikaciju »Pozdrav, svijete« – malu aplikaciju koja ispisuje nešto poput teksta `"Hello World"` kako bi se pokazalo da su svi alati ispravno konfigurirani.

Aplikacija »Pozdrav, svijete« za Pi provjerit će jesu li Python i Visual Studio Code ispravno instalirani.

Ova će se aplikacija nalaziti u mapi pod nazivom `nightlight`, a ponovno će se upotrebljavati s drugim kodom u kasnijim dijelovima ovog zadatka za izradu noćne svjetiljke.

### Zadatak – pozdrav svijete

Izradite aplikaciju »Pozdrav, svijete«.

1. Pokrenite VS Code izravno na Piju ili na računalu koje je povezano s Pijem pomoću proširenja Remote SSH

1. Pokrenite terminal u VS Codeu tako da odaberete *Terminal -> Novi terminal ili pritisnete `` CTRL+` ``. Otvorit će se u `pi` korisničkom početnom direktoriju.

1. Pokrenite sljedeće naredbe da biste stvorili direktorij za svoj kod i Pythonovu datoteku pod nazivom `app.py` unutar tog direktorija:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Otvorite ovu mapu u VS Codeu tako da odaberete *Datoteka -> Otvori...* i odaberete mapu *nightlight* , a zatim odaberite **U redu**

    ![Dijaloški okvir za otvaranje u VS Codeu koji prikazuje mapu nightlight](../../../../../translated_images/hr/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Otvorite datoteku `app.py` u pregledniku VS Codea i dodajte sljedeći kod:

    ```python
    print('Hello World!')
    ```

    Funkcija `print` ispisuje u konzolu sve što joj se proslijedi.

1. U terminalu VS Codea pokrenite sljedeću naredbu da biste pokrenuli aplikaciju Python:

    ```sh
    python app.py
    ```

    > 💁 Možda ćete morati izričito pozvati `python3` da biste pokrenuli ovaj kod ako uz Python 3 imate instaliran i Python 2 (najnovija verzija). Ako imate instaliran Python 2, pozivom `python` pokrenut će se Python 2 umjesto Pythona 3. Prema zadanim postavkama, u najnovijim verzijama Raspberry Pi OS-a instaliran je samo Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Ovaj kod možete pronaći u mapi [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Vaš je program 'Hello World' uspješno pokrenut!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->