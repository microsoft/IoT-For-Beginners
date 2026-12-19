# Raspberry Pi

Kyseinen [Raspberry Pi](https://raspberrypi.org) on yksipiirinen tietokone. Voit lisätä antureita ja toimilaitteita useiden eri laitteiden ja ekosysteemien avulla. Näissä oppitunneissa käytämme laitteistoekosysteemiä nimeltä [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Ohjelmoit Pi:tä ja käytät Grove-antureita Pythonilla.

![Raspberry Pi 4](../../../../../translated_images/fi/raspberry-pi-4.fd4590d308c3d456.webp)

## Käyttöönotto

Jos käytät Raspberry Pi:tä IoT-laitteistona, sinulla on kaksi vaihtoehtoa: voit käydä läpi kaikki nämä oppitunnit ja kirjoittaa koodia suoraan Pi:llä tai muodostaa etäyhteyden näppäimistöttömään Pi:hin ja kirjoittaa koodia tietokoneellasi.

Ennen aloittamista sinun on myös liitettävä Grove Base Hat Pi:hin.

### Tehtävä – käyttöönotto

Asenna Grove Base Hat Pi:hin ja määritä Pi

1. Liitä Grove Base Hat Pi:hin. Hatun liitin asettuu kaikkien Pi:n GPIO-nastojen päälle. Liu'uta se kokonaan nastojen päälle, jotta se kiinnittyy tukevasti alustaan. Se asettuu Pi:n päälle ja peittää sen.

    ![Grove-hatun kiinnittäminen](../../../../../images/pi-grove-hat-fitting.gif)

1. Päätä, miten haluat ohjelmoida Pi:täsi, ja siirry alla olevaan sopivaan osioon:

    * [Työskentele suoraan Pi:llä](#work-directly-on-your-pi)
    * [Pi:n etäkäyttö ohjelmointia varten](#remote-access-to-code-the-pi)

### Työskentele suoraan Pi:llä

Jos haluat työskennellä suoraan Pi:llä, voit käyttää Raspberry Pi OS:n työpöytäversiota ja asentaa kaikki tarvitsemasi työkalut.

#### Tehtävä – työskentely suoraan Pi:llä

Ota Pi käyttöön kehitystyötä varten.

1. Noudata [Raspberry Pi:n käyttöönotto-opasta](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ottaaksesi Pi:n käyttöön ja liittääksesi siihen näppäimistön/hiiren/ja näytön. Yhdistä se Wi-Fi- tai Ethernet-verkkoon ja päivitä ohjelmisto.

Jotta voit ohjelmoida Pi:tä Grove-antureiden ja -toimilaitteiden avulla, sinun on asennettava editori laitekoodin kirjoittamista varten sekä erilaisia Grove-laitteiston kanssa toimivia kirjastoja ja työkaluja.

1. Kun Pi on käynnistynyt uudelleen, avaa Pääte napsauttamalla **Pääte** -kuvaketta ylävalikkopalkissa tai valitsemalla *Valikko –> Apuohjelmat –> Pääte*

1. Varmista käyttöjärjestelmän ja asennettujen ohjelmistojen ajantasaisuus suorittamalla seuraava komento:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Asenna kaikki Grove-laitteiston tarvitsemat kirjastot suorittamalla seuraavat komennot:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Tämä aloittaa Gitin asentamisella sekä Pipillä, jolla asennetaan Python-paketteja.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Käynnistä Pi uudelleen joko valikosta tai suorittamalla seuraava komento Päätteessä:

    ```sh
    sudo reboot
    ```

1. Kun Pi on käynnistynyt uudelleen, avaa Pääte uudelleen ja asenna seuraavalla komennolla [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – tämä on editori, jolla kirjoitat laitekoodia Pythonilla.

    ```sh
    sudo apt install code
    ```

    Asennuksen jälkeen VS Code löytyy ylävalikosta.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Asenna Pylance. Se on VS Coden laajennus, joka tarjoaa Python-kielituen. Katso ohjeet [Pylance-laajennuksen dokumentaatiosta](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) laajennuksen asentamiseen VS Codeen.

### Pi:n etäkäyttö ohjelmointia varten

Sen sijaan, että kirjoittaisit koodia suoraan Pi:llä, voit käyttää sitä näppäimistöttömässä tilassa eli ilman näppäimistöä,/hiirtä/ja näyttöä. Voit määrittää Pi:n asetukset ja kirjoittaa sille koodia tietokoneeltasi Visual Studio Codella.

#### Pi OS:n käyttöönotto

Etäohjelmointia varten Pi OS on asennettava SD-kortille.

##### Tehtävä – Pi OS:n käyttöönotto

Ota käyttöön näppäimistötön Pi OS.

1. Lataa **Raspberry Pi Imager** Raspberry Pi OS -ohjelmistosivulta [Raspberry Pi OS -ohjelmistosivulta](https://www.raspberrypi.org/software/) ja asenna se

1. Aseta SD-kortti tietokoneeseesi ja käytä tarvittaessa sovitinta

1. Käynnistä Raspberry Pi Imager

1. Valitse Raspberry Pi Imagerissa **CHOOSE OS** -painike ja valitse sitten *Raspberry Pi OS (Other)*, ja sen jälkeen *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager, jossa Raspberry Pi OS Lite on valittuna](../../../../../translated_images/fi/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite on Raspberry Pi OS:n versio, jossa ei ole työpöytäkäyttöliittymää eikä käyttöliittymään perustuvia työkaluja. Niitä ei tarvita näppäimistöttömässä Pi:ssä, ja niiden puuttuminen pienentää asennusta ja nopeuttaa käynnistymistä.

1. Valitse **CHOOSE STORAGE** -painike ja valitse sitten SD-korttisi

1. Avaa **Advanced Options** painamalla `Ctrl+Shift+X`. Näillä asetuksilla voit määrittää Raspberry Pi OS:n asetuksia etukäteen ennen sen tallentamista SD-kortille.

    1. Valitse **Enable SSH** -valintaruutu ja aseta salasana `pi` käyttäjälle. Tätä salasanaa käytät kirjautuessasi myöhemmin Pi:hin.

    1. Jos aiot muodostaa yhteyden Pi:hin Wi-Fi-verkon kautta, valitse **Configure WiFi** -valintaruutu, anna Wi-Fi-verkkosi SSID ja salasana sekä valitse Wi-Fi-verkkosi maa. Tätä ei tarvitse tehdä, jos käytät Ethernet-kaapelia. Varmista, että yhdistät samaan verkkoon, jossa tietokoneesikin on.

    1. Valitse **Set locale settings** -valintaruutu ja aseta maa ja aikavyöhyke

    1. Valitse **SAVE** -painike

1. Valitse **WRITE** -painike tallentaaksesi käyttöjärjestelmän SD-kortille. Jos käytät macOS:ää, sinua pyydetään antamaan salasanasi, koska levykuvia kirjoittava työkalu tarvitsee laajennetut käyttöoikeudet.

Käyttöjärjestelmä kirjoitetaan SD-kortille. Kun kirjoitus on valmis, käyttöjärjestelmä poistaa kortin ja ilmoittaa siitä. Poista SD-kortti tietokoneestasi, aseta se Pi:hin, käynnistä Pi ja odota noin kaksi minuuttia, jotta se ehtii käynnistyä kunnolla.

#### Yhdistä Pi:hin

Seuraavaksi muodostat etäyhteyden Pi:hin. Voit tehdä sen käyttämällä `ssh`, joka on saatavilla macOS:ssä, Linuxissa ja Windowsin uusissa versioissa.

##### Tehtävä – yhdistä Pi:hin

Muodosta etäyhteys Pi:hin.

1. Avaa Pääte tai komentokehote ja yhdistä Pi:hin antamalla seuraava komento:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Jos käytät vanhempaa Windows-versiota, jossa ei ole asennettuna `ssh` , voit käyttää OpenSSH:ta. Asennusohjeet löytyvät [OpenSSH:n asennusohjeista](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Tämän pitäisi muodostaa yhteys Pi:hin ja pyytää salasanaa.

    Tietokoneiden etsiminen verkosta käyttämällä `<hostname>.local` on tullut Linuxiin ja Windowsiin melko hiljattain. Jos käytät Linuxia tai Windowsia ja saat virheilmoituksia, joiden mukaan isäntänimeä ei löydy, sinun on asennettava lisäohjelmisto, jotta ZeroConf-verkkoyhteydet otetaan käyttöön (tunnetaan myös Applen nimellä Bonjour):

    1. Jos käytät Linuxia, asenna Avahi seuraavalla komennolla:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Jos käytät Windowsia, helpoin tapa ottaa ZeroConf käyttöön on asentaa [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Voit asentaa myös [iTunes for Windows](https://www.apple.com/itunes/download/) saadaksesi työkalusta uudemman version (jota ei ole saatavilla erillisenä asennuksena).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Anna salasana, jonka asetit Raspberry Pi Imagerin Advanced Options -asetuksissa

#### Määritä Pi:n ohjelmistot

Kun olet muodostanut yhteyden Pi:hin, varmista käyttöjärjestelmän ajantasaisuus ja asenna erilaisia Grove-laitteiston kanssa toimivia kirjastoja ja työkaluja.

##### Tehtävä – Pi:n ohjelmistojen määrittäminen

Määritä asennetut Pi-ohjelmistot ja asenna Grove-kirjastot.

1. Suorita `ssh` -istunnossasi seuraava komento Pi:n päivittämiseksi ja uudelleenkäynnistämiseksi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi päivitetään ja käynnistetään uudelleen. Kun Pi käynnistyy uudelleen, `ssh` -istunto päättyy. Odota siis noin 30 sekuntia ja muodosta sitten yhteys uudelleen.

1. Suorita uudelleen muodostetussa `ssh` -istunnossa seuraavat komennot asentaaksesi kaikki Grove-laitteiston tarvitsemat kirjastot:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Tämä aloittaa Gitin asentamisella sekä Pipillä, jolla asennetaan Python-paketteja.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Käynnistä Pi uudelleen suorittamalla seuraava komento:

    ```sh
    sudo reboot
    ```

    -istunto `ssh` päättyy, kun Pi käynnistyy uudelleen. Yhteyttä ei tarvitse muodostaa uudelleen.

#### Määritä VS Code etäkäyttöä varten

Kun Pi on määritetty, voit muodostaa siihen yhteyden tietokoneeltasi Visual Studio Codella (VS Code) – tämä on ilmainen kehittäjille tarkoitettu tekstieditori, jolla kirjoitat laitekoodia Pythonilla.

##### Tehtävä – VS Coden määrittäminen etäkäyttöä varten

Asenna tarvittavat ohjelmistot ja muodosta etäyhteys Pi:hin.

1. Asenna VS Code tietokoneeseesi noudattamalla [VS Coden dokumentaatiota](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Noudata [VS Coden SSH-etäkehitystä käsittelevän dokumentaation](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ohjeita tarvittavien osien asentamiseen

1. Muodosta samoja ohjeita noudattamalla VS Codesta yhteys Pi:hin

1. Kun yhteys on muodostettu, noudata [laajennusten hallinnan](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ohjeita asentaaksesi [Pylance-laajennuksen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) etäyhteyden kautta Pi:hin

## Hei maailma

Uudella ohjelmointikielellä tai teknologialla aloitettaessa on perinteistä luoda ”Hello World” -sovellus – pieni sovellus, joka tulostaa esimerkiksi tekstin `"Hello World"` ja osoittaa, että kaikki työkalut on määritetty oikein.

Pi:n Hello World -sovelluksella varmistat, että Python ja Visual Studio Code on asennettu oikein.

Tämä sovellus tulee kansioon nimeltä `nightlight`, ja sitä käytetään uudelleen tämän tehtävän myöhemmissä osissa eri koodin kanssa yövalosovelluksen rakentamiseen.

### Tehtävä – Hello World

Luo Hello World -sovellus.

1. Avaa VS Code joko suoraan Pi:llä tai tietokoneellasi ja yhdistä Pi:hin Remote SSH -laajennuksen avulla

1. Käynnistä VS Coden pääte valitsemalla *Pääte -> Uusi pääte tai painamalla `` CTRL+` ``. Se avautuu `pi` käyttäjän kotihakemistoon.

1. Suorita seuraavat komennot luodaksesi koodillesi hakemiston ja Python-tiedoston nimeltä `app.py` kyseisen hakemiston sisälle:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Avaa tämä kansio VS Codessa valitsemalla *Tiedosto -> Avaa...* ja valitsemalla *nightlight* -kansion ja valitse sitten **OK**

    ![VS Coden avausvalintaikkuna, jossa nightlight-kansio näkyy](../../../../../translated_images/fi/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Avaa `app.py` tiedosto VS Coden Resurssienhallinnasta ja lisää seuraava koodi:

    ```python
    print('Hello World!')
    ```

    Funktio `print` tulostaa konsoliin kaiken, mitä sille annetaan.

1. Suorita Python-sovelluksesi VS Coden päätteessä seuraavasti:

    ```sh
    python app.py
    ```

    > 💁 Sinun on ehkä kutsuttava nimenomaisesti `python3` suorittaaksesi tämän koodin, jos Python 2 on asennettu Python 3:n lisäksi (uusin versio). Jos Python2 on asennettuna, komennon `python` käyttää Python 2:ta Python 3:n sijaan. Raspberry Pi OS:n uusimmissa versioissa on oletusarvoisesti asennettuna vain Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Löydät tämän koodin [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) -kansiosta.

😀 'Hello World' -ohjelmasi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->