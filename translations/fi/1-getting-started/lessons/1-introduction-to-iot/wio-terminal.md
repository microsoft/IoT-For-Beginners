# Wio Terminal

Seeed Studiosin [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) on Arduino-yhteensopiva mikrokontrolleri, jossa on sisäänrakennettu WiFi sekä antureita ja toimilaitteita. Lisäksi siinä on portteja, joihin voi lisätä antureita ja toimilaitteita laitteistoekosysteemin avulla. Ekosysteemin nimi on [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studiosin Wio Terminal](../../../../../translated_images/fi/wio-terminal.b8299ee16587db9a.webp)

## Käyttöönotto

Wio Terminalin käyttämiseen sinun on asennettava tietokoneellesi maksuttomia ohjelmistoja. Sinun on myös päivitettävä Wio Terminalin laiteohjelmisto, ennen kuin voit yhdistää sen WiFi-verkkoon.

### Tehtävä – käyttöönotto

Asenna tarvittavat ohjelmistot ja päivitä laiteohjelmisto.

1. Asenna Visual Studio Code (VS Code). Tämä on editori, jolla kirjoitat laitteesi koodia kielellä C/C++. Katso ohjeet VS Coden asentamiseen [VS Coden dokumentaatiosta](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Toinen suosittu Arduino-kehitysympäristö on [Arduino IDE](https://www.arduino.cc/en/software). Jos tämä työkalu on sinulle jo tuttu, voit käyttää sitä VS Coden ja PlatformIO:n sijaan. Oppituntien ohjeissa kuitenkin käytetään VS Codea.

1. Asenna VS Codeen PlatformIO-laajennus. Tämä VS Coden laajennus tukee mikrokontrollerien ohjelmointia kielellä C/C++. Katso ohjeet tämän laajennuksen asentamiseen VS Codeen [PlatformIO-laajennuksen dokumentaatiosta](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . Laajennus edellyttää toimiakseen Microsoftin C/C++-laajennusta C- ja C++-koodin käsittelyyn. C/C++-laajennus asennetaan automaattisesti PlatformIO:n asennuksen yhteydessä.

1. Yhdistä Wio Terminal tietokoneeseesi. Wio Terminalin pohjassa on USB-C-portti, joka on yhdistettävä tietokoneen USB-porttiin. Wio Terminalin mukana tulee USB-C–USB-A-kaapeli, mutta jos tietokoneessasi on vain USB-C-portteja, tarvitset USB-C-kaapelin tai USB-A–USB-C-sovittimen.

1. Noudata ohjeita [Wio Terminal Wikin WiFi-yleiskatsausdokumentaatiossa](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) Wio Terminalin käyttöönottoon ja laiteohjelmiston päivittämiseen.

## Hello world

Uuden ohjelmointikielen tai teknologian käytön aloittamisen yhteydessä on perinteisesti luotu ”Hello World” -sovellus – pieni sovellus, joka tulostaa esimerkiksi tekstin `"Hello World"` osoittaakseen, että kaikki työkalut on määritetty oikein.

Wio Terminalin Hello World -sovelluksella varmistat, että Visual Studio Code ja PlatformIO on asennettu oikein ja määritetty mikrokontrollerikehitystä varten.

### PlatformIO-projektin luominen

Ensimmäiseksi luodaan uusi PlatformIO-projekti, joka on määritetty Wio Terminalille.

#### Tehtävä – PlatformIO-projektin luominen

Luo PlatformIO-projekti.

1. Yhdistä Wio Terminal tietokoneeseesi

1. Käynnistä VS Code

1. PlatformIO-kuvake näkyy sivupalkissa:

    ![PlatformIO-valikkovaihtoehto](../../../../../translated_images/fi/vscode-platformio-menu.297be26b9733e5c4.webp)

    Valitse tämä valikkokohta ja sitten *PIO Home -> Open*

    ![PlatformIO:n avausvaihtoehto](../../../../../translated_images/fi/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Valitse tervetulonäkymästä painike **+ New Project** -painike

    ![Uusi projekti -painike](../../../../../translated_images/fi/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Määritä projekti kohdassa *Project Wizard*:

    1. Anna projektille nimi `nightlight`

    1. Valitse avattavasta *Board* -valikosta kirjoittamalla `WIO` suodattaaksesi kortteja ja valitse *Seeeduino Wio Terminal*

    1. Jätä *Framework* asetukseksi *Arduino*

    1. Jätä joko valintaruutu *Use default location* valituksi tai poista valinta ja valitse projektillesi sijainti

    1. Valitse painike **Finish** .

    ![Valmis ohjattu projektinluontitoiminto](../../../../../translated_images/fi/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO lataa Wio Terminalin koodin kääntämiseen tarvittavat osat ja luo projektisi. Tämä voi kestää muutaman minuutin.

### PlatformIO-projektiin tutustuminen

VS Coden Resurssienhallinnassa näkyy useita PlatformIO-ohjatun toiminnon luomia tiedostoja ja kansioita.

#### Kansiot

* `.pio` – tämä kansio sisältää PlatformIO:n tarvitsemia väliaikaisia tietoja, kuten kirjastoja ja käännettyä koodia. Kansio luodaan automaattisesti uudelleen, jos se poistetaan. Sitä ei tarvitse lisätä lähdekoodinhallintaan, jos jaat projektisi esimerkiksi GitHubissa.
* `.vscode` – tämä kansio sisältää PlatformIO:n ja VS Coden käyttämät määritykset. Kansio luodaan automaattisesti uudelleen, jos se poistetaan. Sitä ei tarvitse lisätä lähdekoodinhallintaan, jos jaat projektisi esimerkiksi GitHubissa.
* `include` – tämä kansio on tarkoitettu ulkoisille otsikkotiedostoille, joita tarvitaan, kun koodiin lisätään kirjastoja. Et käytä tätä kansiota näissä oppitunneissa.
* `lib` – tämä kansio on tarkoitettu ulkoisille kirjastoille, joita haluat käyttää koodissasi. Et käytä tätä kansiota näissä oppitunneissa.
* `src` – tämä kansio sisältää sovelluksesi lähdekoodin. Aluksi siinä on yksi tiedosto – `main.cpp`.
* `test` – tähän kansioon voit sijoittaa koodisi yksikkötestit

#### Tiedostot

* `main.cpp` – tämä tiedosto `src` kansiossa sisältää sovelluksesi aloituspisteen. Avaa tiedosto, niin näet seuraavan koodin:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Kun laite käynnistyy, Arduino-kehys suorittaa funktion `setup` kerran ja suorittaa sen jälkeen funktion `loop` toistuvasti, kunnes laite sammutetaan.

* `.gitignore` – tässä tiedostossa luetellaan tiedostot ja hakemistot, jotka jätetään huomiotta, kun koodia lisätään Git-lähdekoodinhallintaan, esimerkiksi ladattaessa sitä GitHub-repositorioon.

* `platformio.ini` – tämä tiedosto sisältää laitteen ja sovelluksen määritykset. Avaa tiedosto, niin näet seuraavan koodin:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Osio `[env:seeed_wio_terminal]` sisältää Wio Terminalin määritykset. Voit lisätä useita `env` osioita, jotta koodisi voidaan kääntää useille korteille.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` määrittää Wio Terminalin käyttämän laitteiston (ATSAMD51-pohjaisen mikrokontrollerin)
  * `board = seeed_wio_terminal` määrittää mikrokontrollerikortin tyypin (Wio Terminalin)
  * `framework = arduino` määrittää, että projektissa käytetään Arduino-kehystä.

### Hello World -sovelluksen kirjoittaminen

Nyt olet valmis kirjoittamaan Hello World -sovelluksen.

#### Tehtävä – Hello World -sovelluksen kirjoittaminen

Kirjoita Hello World -sovellus.

1. Avaa tiedosto `main.cpp` VS Codessa

1. Muuta koodi vastaamaan seuraavaa:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Funktio `setup` alustaa yhteyden sarjaporttiin – tässä tapauksessa USB-porttiin, jolla Wio Terminal yhdistetään tietokoneeseesi. Parametri `9600` on [baudinopeus](https://wikipedia.org/wiki/Symbol_rate) (eli symbolinopeus), tai nopeus, jolla tietoa lähetetään sarjaportin kautta bitteinä sekunnissa. Tämä asetus tarkoittaa 9 600 bitin (0:ien ja 1:ien) lähettämistä sekunnissa. Sen jälkeen odotetaan, että sarjaportti on valmis.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Aseta Wio Terminal lataustilaan. Tämä on tehtävä joka kerta, kun lataat laitteeseen uutta koodia:

    1. Vedä virtakytkintä nopeasti kaksi kertaa alaspäin – se palautuu kummallakin kerralla takaisin päällä-asentoon.

    1. Tarkista USB-portin oikealla puolella oleva sininen tilan merkkivalo. Sen pitäisi sykkiä.
    
    [![Video, joka näyttää Wio Terminalin asettamisen lataustilaan](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Katso ohjevideo napsauttamalla yllä olevaa kuvaa.

1. Rakenna koodi ja lataa se Wio Terminaliin

    1. Avaa VS Coden komentopaletti

    1. Kirjoita `PlatformIO Upload` etsiäksesi latausvaihtoehtoa ja valitse *PlatformIO: Upload*

        ![PlatformIO:n latausvaihtoehto komentopaletissa](../../../../../translated_images/fi/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO rakentaa koodin tarvittaessa automaattisesti ennen sen lataamista.

    1. Koodi käännetään ja ladataan Wio Terminaliin

        > 💁 Jos käytät macOS:ää, näkyviin tulee ilmoitus *LEVYÄ EI POISTETTU OIKEIN* . Tämä johtuu siitä, että Wio Terminal liitetään levyasemana laiteohjelmiston latauksen ajaksi ja yhteys katkeaa, kun käännetty koodi kirjoitetaan laitteeseen. Voit sivuuttaa tämän ilmoituksen.

    ⚠️ Jos saat virheilmoituksia siitä, ettei latausportti ole käytettävissä, varmista ensin, että Wio Terminal on yhdistetty tietokoneeseen, että se on käynnissä näytön vasemmalla puolella olevasta kytkimestä ja että se on lataustilassa. Pohjassa olevan vihreän valon pitäisi palaa ja sinisen valon sykkiä. Jos virhe ei poistu, vedä virta-/kytkintä nopeasti kaksi kertaa alaspäin asettaaksesi Wio Terminalin uudelleen lataustilaan ja yritä latausta uudelleen.

PlatformIO:ssa on sarjamonitori, jolla voi seurata Wio Terminalista USB-kaapelin kautta lähetettyä dataa. Sen avulla voit tarkkailla komennon `Serial.println("Hello World");` lähettämää dataa.

1. Avaa VS Coden komentopaletti

1. Kirjoita `PlatformIO Serial` etsiäksesi sarjamonitorivaihtoehtoa ja valitse *PlatformIO: Serial Monitor*

    ![PlatformIO:n sarjamonitorivaihtoehto komentopaletissa](../../../../../translated_images/fi/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Uusi pääte avautuu, ja sarjaportin kautta lähetetty data näkyy siinä:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` tulostaa sarjamonitoriin viiden sekunnin välein.

> 💁 Löydät tämän koodin kansiosta [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 ”Hello World” -ohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->