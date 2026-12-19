# Vianmääritysopas

Tämä opas auttaa ratkaisemaan yleisiä ongelmia, joita ilmenee työskenneltäessä IoT for Beginners -opetussuunnitelman parissa. Ongelmat on järjestetty luokittain, jotta niitä olisi helppo selata.

## Sisällysluettelo

- [Asennusongelmat](#installation-issues)
  - [Pythonin asennus](#python-installation)
  - [VS Code ja laajennukset](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove-kirjastot](#grove-libraries)
- [Laitteisto-ongelmat](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuaalilaite (CounterFit)](#virtual-device-counterfit)
- [Yhteysongelmat](#connectivity-issues)
  - [WiFi-yhteys](#wifi-connection)
  - [Pilvipalvelut](#cloud-services)
  - [MQTT](#mqtt)
- [Antureihin ja toimilaitteisiin liittyvät ongelmat](#sensor-and-actuator-issues)
  - [Grove-anturit](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofoni ja kaiutin](#microphone-and-speaker)
- [Kehitysympäristöön liittyvät ongelmat](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Pythonin virtuaaliympäristöt](#python-virtual-environments)
  - [Riippuvuudet](#dependencies)
- [Suorituskykyongelmat](#performance-issues)
- [Yleiset virheilmoitukset](#common-error-messages)
- [Ohjeen saaminen](#getting-help)

---

## Asennusongelmat

### Pythonin asennus

#### Ongelma: Python-versio on liian vanha
**Virhe:** `Python 3.6 or higher is required`

**Ratkaisu:**
1. Lataa uusin Python 3 -versio osoitteesta [python.org](https://www.python.org/downloads/)
2. Valitse Windows-asennuksen aikana kohta "Add Python to PATH"
3. Vahvista asennus:
   ```bash
   python3 --version
   ```

#### Ongelma: Useat Python-versiot aiheuttavat ristiriitoja
**Oireet:** Käynnistyy väärä Python-versio tai paketit asennetaan väärään sijaintiin

**Ratkaisu:**
- **Windows:** Käytä komentoa `py -3` komennon sijaan `python` kutsuaksesi nimenomaisesti Python 3:a
- **macOS/Linux:** Käytä komentoa `python3` komennon sijaan `python`
- Luo projekteille aina virtuaaliympäristö ja käytä sitä

#### Ongelma: pip-komentoa ei löydy
**Virhe:** `'pip' is not recognized as an internal or external command`

**Ratkaisu:**
1. Kokeile komentoa `pip3` komennon sijaan `pip`
2. Tai käytä komentoa `python -m pip` tai `python3 -m pip`
3. Varmista, että Python on lisätty PATH-muuttujaan (asenna Python uudelleen ja valitse asennuksen aikana tämä vaihtoehto)

### VS Code ja laajennukset

#### Ongelma: Pylance-laajennus ei toimi
**Oireet:** Pythonin IntelliSense, koodin täydennys tai tyyppitarkistus ei toimi

**Ratkaisu:**
1. Avaa VS Coden komentopaletti (`Ctrl+Shift+P` tai `Cmd+Shift+P`)
2. Suorita "Python: Select Interpreter"
3. Valitse oikea Python-tulkki (virtuaaliympäristö, jos käytät sellaista)
4. Lataa VS Code -ikkuna uudelleen

#### Ongelma: VS Code ei tunnista virtuaaliympäristöä
**Oireet:** Valittuna on väärä Python-tulkki

**Ratkaisu:**
1. Varmista, että virtuaaliympäristö on aktivoitu päätteessä
2. Avaa komentopaletti ja suorita "Python: Select Interpreter"
3. Valitse tulkki kansiosta `.venv` kansio
4. Tarkista tilariviltä (vasemmasta alakulmasta) että siinä näkyy oikea Python-versio

### PlatformIO (Wio Terminal)

#### Ongelma: PlatformIO-asennus epäonnistuu
**Virhe:** PlatformIO-asennuksen aikana ilmenee erilaisia virheitä

**Ratkaisu:**
1. Varmista, että VS Code on ajan tasalla
2. Asenna C/C++-laajennus ensin
3. Käynnistä VS Code uudelleen PlatformIO-asennuksen jälkeen
4. Tarkista internet-yhteytesi (PlatformIO lataa suuria tiedostoja)

#### Ongelma: PlatformIO ei tunnista korttia
**Oireet:** Koodia ei voi ladata Wio Terminaliin

**Ratkaisu:**
1. Kokeile toista USB-kaapelia (jotkin kaapelit on tarkoitettu vain lataamiseen)
2. Tarkista Laitehallinta (Windows) tai `ls /dev/tty*` (macOS/Linux)
3. Asenna USB-ajurit tai päivitä ne
4. Kokeile toista USB-porttia
5. Siirrä Wio Terminalin virtakytkintä nopeasti kahdesti käynnistyslataustilaan siirtymiseksi

#### Ongelma: Käännösvirheitä PlatformIOssa
**Virhe:** `fatal error: Arduino.h: No such file or directory`

**Ratkaisu:**
1. Poista `.pio` projektisi kansio
2. Suorita komentopaletista "PlatformIO: Rebuild"
3. Varmista, että `platformio.ini` sisältää oikean kortin määrityksen:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove-kirjastot

#### Ongelma: Grove-kirjaston tuonti epäonnistuu Raspberry Pi -laitteessa
**Virhe:** `ModuleNotFoundError: No module named 'grove'`

**Ratkaisu:**
1. Asenna Grove-kirjastot uudelleen:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Jos käytät virtuaaliympäristöä, kirjastot on ehkä asennettava järjestelmätasolla tai kopioitava
3. Varmista, että I2C on käytössä: `sudo raspi-config nonint do_i2c 0`

#### Ongelma: Grove-anturia ei tunnisteta
**Virhe:** `IOError: [Errno 121] Remote I/O error`

**Ratkaisu:**
1. Tarkista fyysiset liitännät (varmista, että Grove-kaapeli on työnnetty kokonaan paikalleen)
2. Varmista, että anturi on liitetty oikeaan porttiin (analogiseen, digitaaliseen, I2C- tai UART-porttiin)
3. Suorita komento `i2cdetect -y 1` nähdäksesi, näkyykö laite I2C-väylässä
4. Kokeile toista Grove-kaapelia
5. Varmista, että Grove Base Hat on asetettu kunnolla Raspberry Pi -laitteen GPIO-nastoihin

---

## Laitteisto-ongelmat

### Raspberry Pi

#### Ongelma: Raspberry Pi ei käynnisty
**Oireet:** Näyttö ei toimi, LED-valo ei syty tai näytössä näkyy sateenkaarikuvio

**Ratkaisu:**
1. **Tarkista virtalähde:** Käytä Pi 4:n kanssa virallista 5 V:n ja 3 A:n USB-C-virtalähdettä
2. **SD-korttiongelmat:** 
   - Alusta SD-kortti uudelleen ja asenna Raspberry Pi OS uudelleen
   - Kokeile toista SD-korttia (käytä suositeltuja merkkejä)
   - Varmista, että SD-kortti on asetettu kunnolla paikalleen
3. **Tarkista HDMI-liitäntä:** Kokeile Pi 4:n kumpaakin HDMI-porttia ja käytä virtaliitäntää lähimpänä olevaa porttia

#### Ongelma: Raspberry Pi -laitteeseen ei voi muodostaa SSH-yhteyttä
**Oireet:** Yhteys evättiin tai aikakatkaisu

**Ratkaisu:**
1. Ota SSH käyttöön:
   - Kun kirjoitat SD-kortille Raspberry Pi Imagerilla, määritä SSH lisäasetuksissa
   - Tai luo tyhjä tiedosto nimeltä `ssh` (ilman tiedostotunnistetta) käynnistysosioon
2. Etsi Pi-laitteen IP-osoite:
   - Tarkista reitittimeen yhdistetyt laitteet
   - Käytä komentoa `ping raspberrypi.local` (jos mDNS toimii)
   - Käytä verkon skannaustyökaluja, kuten `nmap` tai Angry IP Scanneria
3. Tarkista verkko:
   - Varmista, että Pi on samassa verkossa tietokoneesi kanssa
   - Kokeile WiFin sijaan Ethernet-yhteyttä
4. Tarkista käyttäjänimi/salasana (oletus: käyttäjänimi `pi`, salasana `raspberry`)

#### Ongelma: Grove Base Hatiä ei tunnisteta
**Oireet:** Anturit eivät toimi, I2C-virheitä

**Ratkaisu:**
1. Varmista, että Base Hat on asetettu kunnolla kaikkiin GPIO-nastoihin
2. Tarkista, onko Pi-laitteen tai Base Hatin nastoja taipunut
3. Ota I2C-liitäntä käyttöön:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Varmista, että I2C toimii: `i2cdetect -y 1`

#### Ongelma: Raspberry Pi toimii hitaasti
**Oireet:** Käyttöliittymä on hidas ja vasteajat pitkiä

**Ratkaisu:**
1. Tarkista SD-kortin nopeus (käytä vähintään Class 10 -korttia tai USB-liitännän kautta kytkettyä SSD-levyä)
2. Vapauta levytilaa: `df -h` tarkista tila ja poista tarpeettomat tiedostot
3. Pienennä GPU-muistin määrää tiedostossa `raspi-config` jos et käytä kameraa/paljon näyttöä kuormittavaan käyttöön
4. Sulje tarpeettomat sovellukset
5. Harkitse päivittämistä Pi 4:ään, jossa on enemmän RAM-muistia, jos käytössäsi on Pi 3 tai vanhempi malli

### Wio Terminal

#### Ongelma: Wio Terminalin näyttö pysyy tyhjänä
**Oireet:** Näyttö ei anna kuvaa koodin lataamisen jälkeen

**Ratkaisu:**
1. Tarkista, alustetaanko näyttö koodissa (TFT_eSPI kirjasto)
2. Päivitä Wio Terminalin laiteohjelmisto osoitteesta [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Lisää näytön alustus koodiin:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Testaa laitteisto lataamalla esimerkkiluonnos PlatformIOsta

#### Ongelma: WiFi ei toimi Wio Terminalissa
**Oireet:** WiFi-yhteyttä ei voi muodostaa, verkkovirheitä ilmenee

**Ratkaisu:**
1. **Päivitä WiFi-laiteohjelmisto:** Noudata ohjetta [Wio Terminalin WiFi-laiteohjelmiston päivitysohje](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Tarkista WiFi-tunnistetiedot:** Varmista, että SSID ja salasana ovat oikein
3. **WiFi-taajuusalue:** Wio Terminal tukee vain 2,4 GHz:n WiFiä (ei 5 GHz:n WiFiä)
4. **Signaalin voimakkuus:** Siirry lähemmäs reititintä
5. **Reitittimen asetukset:** Jotkin yritysverkot/WPA-Enterprise-verkot eivät ehkä toimi

#### Ongelma: Tietokone ei tunnista Wio Terminalia
**Oireet:** USB-laitetta ei tunnisteta

**Ratkaisu:**
1. **Kokeile toista USB-kaapelia:** Käytä tiedonsiirtokaapelia, älä pelkkää latauskaapelia
2. **Siirry käynnistyslataustilaan:** Siirrä virtakytkintä nopeasti kahdesti alaspäin
   - Sinisen LED-valon pitäisi sykkiä, ja laitteen pitäisi näkyä Laitehallinnassa nimellä "Arduino"
3. **Asenna ajurit (Windows):**
   - Lataa ja asenna [Seeedin USB-ajuri](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Kokeile toista USB-porttia:** Vältä USB-keskittimiä ja kytke laite suoraan
5. **Päivitä järjestelmän USB-ajurit**

#### Ongelma: Anturit eivät toimi Wio Terminalissa
**Oireet:** Grove-anturit eivät anna lukemia

**Ratkaisu:**
1. Tarkista Grove-kaapelien liitännät
2. Varmista, että käytät oikeaa Grove-porttia (vasenta tai oikeaa)
3. Lisää anturille oikeat kirjastot
4. Tarkista anturin virrantarve
5. Testaa anturi kirjaston esimerkkikoodilla

### Virtuaalilaite (CounterFit)

#### Ongelma: CounterFit-sovellus ei käynnisty
**Virhe:** CounterFitin käynnistyksen yhteydessä ilmenee erilaisia Python-virheitä

**Ratkaisu:**
1. Varmista, että virtuaaliympäristö on aktivoitu
2. Asenna/asenna CounterFit uudelleen:
   ```bash
   pip install CounterFit
   ```
3. Tarkista, ettei portti 5000 ole jo käytössä:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Lopeta porttia 5000 käyttävä prosessi tai käytä toista porttia:
   ```bash
   counterfit --port 5001
   ```

#### Ongelma: CounterFitiin ei voi muodostaa yhteyttä koodista
**Virhe:** Yhteys evättiin tai aikakatkaisu

**Ratkaisu:**
1. Varmista, että CounterFit on käynnissä: Avaa selaimessa osoite `http://127.0.0.1:5000`
2. Tarkista, että koodin yhteys-URL vastaa CounterFitin osoitetta
3. Varmista, ettei palomuuri estä yhteyttä
4. Kokeile käynnistää CounterFit-sovellus ja koodisi uudelleen

#### Ongelma: Anturit eivät näy CounterFitissä
**Oireet:** Luodut anturit eivät näy CounterFitin käyttöliittymässä

**Ratkaisu:**
1. Luo anturit CounterFitin käyttöliittymässä ennen koodin suorittamista
2. Päivitä selainikkuna
3. Tarkista, että anturin tyyppi vastaa koodin odottamaa tyyppiä
4. Tyhjennä selaimen välimuisti

---

## Yhteysongelmat

### WiFi-yhteys

#### Ongelma: Laite ei saa yhteyttä WiFiin
**Oireet:** Yhteyden aikakatkaisu, todennus epäonnistui

**Ratkaisu:**
1. **Tarkista SSID ja salasana:** Varmista, että tunnistetiedot ovat oikein
2. **WiFi-taajuusalue:** Useimmat IoT-laitteet tukevat vain 2,4 GHz:n taajuutta (eivät 5 GHz:n taajuutta)
3. **Reitittimen asetukset:**
   - Poista AP-eristys käytöstä, jos se on käytössä
   - Käytä WPA2-PSK-suojausta (vältä WPA3:a, WEPiä ja avoimia verkkoja)
   - Varmista, että DHCP on käytössä
4. **Piilotetut verkot:** Jos SSID on piilotettu, se on ehkä määritettävä erikseen
5. **Signaalin voimakkuus:** Siirrä laite lähemmäs reititintä
6. **Häiriöt:** Muut laitteet, mikroaaltouunit tai seinät voivat aiheuttaa häiriöitä

#### Ongelma: WiFi-yhteys katkeilee usein
**Oireet:** Yhteys toimii ajoittain

**Ratkaisu:**
1. Tarkista reitittimen vakaus ja harkitse sen uudelleenkäynnistystä
2. Päivitä laitteen laiteohjelmisto
3. Käytä DHCP:n sijaan kiinteää IP-osoitetta
4. Lyhennä etäisyyttä reitittimeen tai lisää WiFi-toistin
5. Tarkista muiden laitteiden aiheuttamat häiriöt
6. Varmista, että virtalähde on riittävä (erityisesti Raspberry Pi -laitteelle)

### Pilvipalvelut

#### Ongelma: Azure IoT Hubiin ei voi muodostaa yhteyttä
**Virhe:** Todennus epäonnistui, yhteys evättiin

**Ratkaisu:**
1. **Tarkista tunnistetiedot:**
   - Tarkista, että yhteysmerkkijono on oikein
   - Varmista, ettei yhteysmerkkijonossa ole ylimääräisiä välilyöntejä tai rivinvaihtoja
2. **Tarkista laitteen rekisteröinti:** Laite on rekisteröitävä IoT Hubiin
3. **Palomuuri/välityspalvelin:** Varmista, että lähtevän MQTT-liikenteen (portti 8883) tai HTTPS-liikenteen (portti 443) käyttö on sallittu
4. **IoT Hubin alue:** Varmista, että IoT Hub on käynnissä eikä eri alueella, mikä aiheuttaisi viivettä
5. **Kiintiörajoitukset:** Tarkista, ovatko maksuttoman tason rajat ylittyneet
6. **Testaa yhteys:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Ongelma: Azure Functions -toiminnot eivät käynnisty
**Oireet:** Viestit lähetetään, mutta funktiota ei suoriteta

**Ratkaisu:**
1. Tarkista, että Function App on käynnissä (eikä pysäytettynä)
2. Tarkista Function Appin asetuksissa oleva yhteysmerkkijono
3. Tarkista funktiolokit Azure Portalissa
4. Varmista, että Event Hub -yhteensopiva päätepiste on määritetty oikein
5. Varmista, että viestin muoto vastaa funktion odotuksia
6. Tarkista Function Appin palvelupaketti (kulutusperusteinen vai dedikoitu)

### MQTT

#### Ongelma: MQTT-yhteys ei muodostu
**Virhe:** Yhteys hylätty, todennus epäonnistui

**Ratkaisu:**
1. **Välittäjän osoite:** Varmista, että välittäjän URL-osoite/ja IP-osoite ovat oikein
2. **Portti:** Tarkista portin numero (1883 salaamattomalle yhteydelle, 8883 TLS:lle)
3. **Todennus:** Varmista käyttäjätunnus/ja tarvittaessa salasana
4. **TLS/SSL:** Varmista, että varmenteet ovat kelvollisia ja luotettuja
5. **Palomuuri:** Tarkista, ettei porttia ole estetty
6. **Testaa MQTT-asiakasohjelmalla:** Käytä MQTT Exploreria tai mosquitto_pub/subia testaamiseen

#### Ongelma: MQTT-viestejä ei vastaanoteta
**Oireet:** Viestejä julkaistaan, mutta tilaajat eivät vastaanota niitä

**Ratkaisu:**
1. **Aiheiden nimet:** Varmista, että tilaajan aihe vastaa täsmälleen julkaisijan aihetta
2. **QoS-taso:** Kokeile QoS-tasoa 1 tai 2 tason 0 sijaan
3. **Jokerimerkit:** Tarkista, että aiheen jokerimerkkejä käytetään oikein (`+` yhdelle tasolle, `#` usealle tasolle)
4. **Säilytetyt viestit:** Julkaisija voi asettaa retain-lipun viimeisen viestin säilyttämiseksi
5. **Yhteyden ajoitus:** Varmista, että tilaaja muodostaa yhteyden ennen viestien julkaisua

---

## Antureiden ja toimilaitteiden ongelmat

### Grove-anturit

#### Ongelma: Anturi palauttaa virheellisiä arvoja
**Oireet:** Lukemat ovat 0, -1 tai järjettömiä arvoja

**Ratkaisu:**
1. **Tarkista liitännät:** Varmista, että anturi on liitetty oikein
2. **Oikea portti:** Varmista, että anturi on oikeantyyppisessä portissa:
   - Analogiset anturit → analogiset portit (A0, A2, A4)
   - Digitaaliset anturit → digitaaliset portit (D5, D16, D18 jne.)
   - I2C-anturit → I2C-portit
3. **Kalibrointi:** Jotkin anturit on kalibroitava (maankosteus, valo)
4. **Käynnistä virta uudelleen:** Irrota anturi ja liitä se uudelleen
5. **Anturin tietolehti:** Tarkista anturin tekniset tiedot ja vaatimukset

#### Ongelma: Kapasitiivinen maankosteusanturi näyttää aina kosteaa
**Oireet:** Anturi näyttää suurta kosteutta, vaikka maa on kuivaa

**Ratkaisu:**
1. **Kalibrointi on tarpeen:** Maaperäanturit on kalibroitava:
   - Lue arvo ilmassa (kuivan maan perustaso)
   - Lue arvo vedessä (märän maan perustaso)
   - Sovita lukemat näiden arvojen välille
2. **Tarkista anturin pinnoite:** Kosteusanturit voivat heikentyä, jos pinnoite vaurioituu
3. **Sijoittaminen:** Varmista, että anturi on työnnetty kokonaan maahan

#### Ongelma: Lämpötila-/ja kosteusanturin lukemat ovat virheellisiä
**Oireet:** DHT11-/tai DHT22-anturi näyttää väärän lämpötilan tai kosteuden

**Ratkaisu:**
1. **Anturin sijoittelu:** Vältä suoraa auringonvaloa, lämmönlähteitä ja ilmavirtoja
2. **Lämpenemisaika:** Anna anturin lämmetä 2 sekuntia käynnistyksen jälkeen ennen lukemista
3. **Lukutiheys:** DHT-anturit tarvitsevat aikaa lukukertojen välillä (vähintään 2 sekuntia)
4. **Tarkista kondensaatio:** Se voi vaikuttaa lukemiin
5. **Anturin laatu:** DHT11 on epätarkempi kuin DHT22

### Kamera

#### Ongelma: Raspberry Pi ei tunnista kameraa
**Virhe:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Ratkaisu:**
1. **Ota kameraliitäntä käyttöön:**
   ```bash
   sudo raspi-config
   ```
   Siirry kohtaan Interface Options → Camera → Enable
2. **Tarkista lattakaapeli:** Varmista, että kameran kaapeli on liitetty oikein
   - Sininen puoli osoittaa Pi Zeron USB-portteihin päin
   - Sininen puoli osoittaa poispäin Pi 4:n USB-porteista
3. **Päivitä laiteohjelmisto:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Testaa kameraa:**
   ```bash
   raspistill -o test.jpg
   ```

#### Ongelma: Kameran kuvanlaatu on heikko
**Oireet:** Kuvat ovat sumeita, tummia tai ylivalottuneita

**Ratkaisu:**
1. **Tarkennus:** Poista objektiivin suojakalvo ja säädä tarkennusta, jos se on säädettävissä
2. **Valaistus:** Varmista, että valaistus on riittävä
3. **Kameran asetukset:** Säädä valotusta, ISO-arvoa ja valkotasapainoa koodissa
4. **Vakaus:** Pidä kamera vakaana ja käytä tarvittaessa jalustaa
5. **Tarkkuus:** Älä ylitä kameran enimmäistarkkuutta

### Mikrofoni ja kaiutin

#### Ongelma: Äänituloa ei ole/tai äänilähtöä
**Oireet:** Mikrofoni ei tallenna, kaiutin ei toista ääntä

**Ratkaisu:**
1. **Tarkista liitännät:** Varmista, että äänilaitteet on liitetty oikein
2. **Testaa laitteisto:**
   - Kaiutin: `speaker-test -t wav -c 2`
   - Mikrofoni: `arecord -l` laitteiden luetteloimiseksi, `arecord test.wav` tallentamiseksi
3. **Äänenvoimakkuuden asetukset:** Tarkista ja säädä äänenvoimakkuutta:
   ```bash
   alsamixer
   ```
4. **Valitse äänilaite:** Määritä koodissa oikea äänilaite
5. **Ajuriongelmat:** Päivitä ALSA tai asenna ääniajurit uudelleen

#### Ongelma: ReSpeaker HAT ei toimi
**Oireet:** Äänilaitetta ei tunnisteta

**Ratkaisu:**
1. **Asenna ajurit:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Tarkista asennus:** `arecord -l` ReSpeakerin pitäisi näkyä luettelossa
3. **Päivitä laiteohjelmisto:** Jotkin Pi OS -versiot vaativat ajuripäivityksiä
4. **Tarkista kiinnitys:** Varmista, että HAT on liitetty oikein GPIO-nastoihin

---

## Kehitysympäristön ongelmat

### VS Code

#### Ongelma: Pääte ei aktivoi virtuaaliympäristöä automaattisesti
**Oireet:** Pääte avautuu, mutta venv-ympäristöä ei aktivoida

**Ratkaisu:**
1. **Aseta Python-tulkki:** Komentopaletti → "Python: Select Interpreter" → Valitse venv
2. **Käynnistä VS Code uudelleen** tulkin valitsemisen jälkeen
3. **Tarkista asetukset:** Lisää tiedostoon `settings.json`:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Ongelma: Koodi ei toimi laitteessa
**Oireet:** Koodi suoritetaan, mutta laitteessa ei tapahdu mitään

**Ratkaisu:**
1. **Varmista, että koodi on tallennettu** (tarkista piste tiedoston välilehdessä)
2. **Tarkista, mitä Python-versiota suoritetaan:** `which python` tai `where python`
3. **Wio Terminal -laitteelle:** Varmista, että koodi ladataan PlatformIO:n kautta (napsauta latauspainiketta)
4. **Raspberry Pi -laitteelle:** Muodosta SSH-yhteys Pi-laitteeseen ja suorita koodi siellä
5. **Tarkista tulosikkuna** virheiden varalta

#### Ongelma: IntelliSense ei näytä kirjastojen funktioita
**Oireet:** Tuoduista moduuleista ei näytetä automaattisia täydennysehdotuksia

**Ratkaisu:**
1. Varmista, että kirjasto on asennettu nykyiseen ympäristöön
2. Lataa VS Code -ikkuna uudelleen
3. Tarkista, että Python-tulkki on oikea
4. Asenna tyyppimääritykset, jos niitä on saatavilla: `pip install types-<library-name>`

### Pythonin virtuaaliympäristöt

#### Ongelma: Virtuaaliympäristön luominen ei onnistu
**Virhe:** `The virtual environment was not created successfully`

**Ratkaisu:**
1. **Asenna venv-moduuli:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Pitäisi sisältyä Pythoniin
   - Windows: Asenna Python uudelleen kaikkine osineen
2. **Tarkista Python-asennus:** Varmista, että Python on asennettu oikein
3. **Käytä koko polkua:** Kokeile komentoa `python3 -m venv .venv` käyttämällä nimenomaisesti python3:a

#### Ongelma: Paketit on asennettu väärään sijaintiin
**Oireet:** Tuontivirhe paketin asentamisen jälkeen

**Ratkaisu:**
1. **Varmista, että venv on aktivoitu:** Komentokehotteessa pitäisi näkyä `(.venv)`
2. **Tarkista pipin sijainti:** `which pip` sen pitäisi osoittaa kohteeseen `.venv/bin/pip`
3. **Asenna uudelleen venv-ympäristöön:** Aktivoi venv ja suorita sitten komento `pip install <package>`
4. **Älä käytä pipin kanssa sudoa** virtuaaliympäristössä

#### Ongelma: Virtuaaliympäristö ei ole siirrettävä
**Oireet:** Venv ei toimi siirron tai toisella tietokoneella käytön jälkeen

**Ratkaisu:**
1. **Älä siirrä virtuaaliympäristöjä:** Poista ympäristö ja luo se uudelleen uudessa sijainnissa
2. **Käytä requirements.txt-tiedostoa:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Luo venv uudelleen:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Riippuvuudet

#### Ongelma: Paketin asennus epäonnistuu
**Virhe:** Asennuksen aikana ilmenee erilaisia pip-virheitä

**Ratkaisu:**
1. **Päivitä pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Asenna koontityökalut:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Asenna Visual Studio Build Tools
3. **Tarkista internet-yhteys**
4. **Kokeile toista paketti-indeksiä:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Asenna tietty versio:** `pip install <package>==<version>`

#### Ongelma: Riippuvuuksien ristiriidat
**Virhe:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Ratkaisu:**
1. **Käytä uutta virtuaaliympäristöä** kullekin projektille
2. **Päivitä paketit:** `pip install --upgrade <package>`
3. **Tarkista vaatimukset:** Käytä komentoa `pip check` ristiriitojen löytämiseen
4. **Asenna yhteensopivat versiot:** Määritä versioalueet requirements.txt-tiedostossa

---

## Suorituskykyongelmat

### Ongelma: Koodi toimii hitaasti
**Oireet:** Viiveet, aikakatkaisut tai reagoimattomuus

**Ratkaisu:**
1. **Harvenna anturien lukuväliä:** Älä lue antureita liian usein
2. **Optimoi silmukat:** Vältä aktiivista odotusta ja käytä sleep-komentoa() tai viiveitä
3. **Muistiongelmat:**
   - Sulje tarpeettomat sovellukset
   - Vapauta tallennustilaa
   - Seuraa käyttöä komennolla `top` tai `htop` Pi-laitteessa
4. **SD-kortin nopeus:** Käytä Raspberry Pi -laitteessa nopeampaa SD-korttia tai SSD-levyä
5. **Verkkoviiveet:** Käytä verkkokutsuissa asynkronisia toimintoja

### Ongelma: Muisti ei riitä -virheet
**Virhe:** `MemoryError` tai järjestelmä jumiutuu

**Ratkaisu:**
1. **Raspberry Pi -laitteelle:**
   - Sulje tarpeettomat sovellukset
   - Lisää sivutustilan kokoa
   - Käytä kevyempää käyttöjärjestelmää (Lite-versiota)
   - Lisää RAM-muistia (Pi 4:ssä on 2,/4/4 tai 8 Gt:n vaihtoehdot)
2. **Wio Terminal -laitteelle:**
   - Pienennä puskurien kokoa
   - Käytä pienempiä kuvia
   - Optimoi merkkijonojen käyttö
   - Tarkista muistivuodot (vapauttamaton muisti)

### Ongelma: Tietojen katoaminen tai vioittuminen
**Oireet:** Puuttuvia viestejä tai vioittuneita tiedostoja

**Ratkaisu:**
1. **SD-korttiongelmat:**
   - Käytä laadukkaita SD-kortteja (vältä halpoja/väärennöksiä)
   - Tee varmuuskopioita säännöllisesti
   - Sammuta laite oikein (älä irrota virtajohtoa)
2. **Puskurin ylivuoto:** Kasvata koodin puskurien kokoa
3. **Verkkoyhteyden luotettavuus:** Toteuta uudelleenyrityslogiikka ja virheenkäsittely
4. **Palvelun laatu:** Käytä tärkeissä viesteissä MQTT QoS -tasoa 1 tai 2

---

## Yleiset virheilmoitukset

### `ModuleNotFoundError: No module named 'X'`
**Syy:** Pakettia ei ole asennettu tai virtuaaliympäristöä ei ole aktivoitu

**Ratkaisu:**
```bash
pip install X
```
Varmista ensin, että virtuaaliympäristö on aktivoitu.

### `Permission denied` Linuxissa/macOS:ssä
**Syy:** Tarvitaan korotetut käyttöoikeudet tai tiedoston käyttöoikeuksissa on ongelma

**Ratkaisu:**
- Järjestelmätoiminnoissa: käytä komentoa `sudo`
- pipin kanssa: ÄLÄ käytä sudoa venv-ympäristössä, vaan aktivoi venv ensin
- Sarjaporttia varten: Lisää käyttäjä dialout-ryhmään komennolla: `sudo usermod -a -G dialout $USER`, kirjaudu sitten ulos/ja takaisin sisään

### `OSError: [Errno 98] Address already in use`
**Syy:** Jokin toinen prosessi käyttää jo porttia

**Ratkaisu:**
1. Etsi porttia käyttävä prosessi komennolla: `lsof -i :<port>` tai `netstat -ano | findstr :<port>`
2. Lopeta prosessi tai käytä koodissasi toista porttia

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Syy:** SSL-varmenteen vahvistus epäonnistuu

**Ratkaisu:**
1. Päivitä varmenteet: `pip install --upgrade certifi`
2. Tarkista, että järjestelmän aika on oikea: `date`
3. Vain kehityskäyttöön (ei tuotantokäyttöön): Poista vahvistus käytöstä koodissa

### `IndentationError: unexpected indent`
**Syy:** Python-koodin sisennyksissä on ongelmia (sarkainten/ja välilyöntien sekoittaminen)

**Ratkaisu:**
1. Käytä johdonmukaisia sisennyksiä (4 välilyöntiä on Pythonin käytäntö)
2. Määritä editori käyttämään välilyöntejä sarkainten sijaan
3. VS Code: Aseta `"editor.insertSpaces": true` ja `"editor.tabSize": 4`

### `UnicodeDecodeError` tai `UnicodeEncodeError`
**Syy:** Merkistökoodauksessa on ongelmia

**Ratkaisu:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Ohjeen pyytäminen

Jos olet kokeillut näitä vianmääritysvaiheita ja ongelmia esiintyy yhä:

### 1. Tarkista olemassa olevat resurssit
- **Dokumentaatio:** Tutustu tiedostoon [README](README.md) ja oppitunnin ohjeisiin
- **Laitteisto-oppaat:** Tarkista tiedosto [hardware.md](hardware.md) laitteistokohtaisia tietoja varten
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) Grove-komponentteja koskevia tietoja varten

### 2. Etsi samankaltaisia ongelmia
- **GitHub-ongelmat:** Etsi [olemassa olevista ongelmista](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Etsi virheilmoituksia
- **Laitefoorumit:** Tarkista Raspberry Pi- tai Arduino-foorumit

### 3. Luo GitHub-ongelma
Jos et löydä ratkaisua:
1. Siirry sivulle [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Napsauta "New Issue"
3. Ilmoita seuraavat tiedot:
   - Ongelman selkeä kuvaus
   - Ongelman toistamiseen tarvittavat vaiheet
   - Virheilmoitukset (koko teksti)
   - Laitteiston/ja ohjelmiston versiot
   - Mitä olet jo kokeillut
   - Kuvakaappaukset, jos niistä on hyötyä

### 4. Liity yhteisöön
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Laadi hyvät virheraportit
Hyvä virheraportti sisältää seuraavat tiedot:
- **Ympäristö:** Käyttöjärjestelmä, Python-versio ja käytetty laitteisto
- **Ongelman toistamiseen tarvittavat vaiheet:** Tarkat vaiheet, jotka aiheuttavat ongelman
- **Odotettu toiminta:** Mitä pitäisi tapahtua
- **Todellinen toiminta:** Mitä todella tapahtuu
- **Virheilmoitukset:** Koko virheteksti, ei kuvakaappauksia
- **Koodi:** Ongelman toistava minimaalinen koodiesimerkki

---

## Vinkkejä ongelmien ehkäisyyn

### Yleisiä parhaita käytäntöjä
1. **Pidä varmuuskopiot:** Toimivien SD-korttien säännölliset varmuuskopiot/koodin
2. **Dokumentoi muutokset:** Kirjaa kommentteihin, mikä toimii
3. **Versionhallinta:** Seuraa koodimuutoksia gitillä
4. **Testaa vaiheittain:** Testaa pienet muutokset ennen niiden yhdistämistä
5. **Lue virheilmoitukset:** Ne kertovat usein tarkalleen, mikä on vialla
6. **Päivitä säännöllisesti:** Pidä ohjelmisto/ja laiteohjelmisto ajan tasalla
7. **Käytä laadukkaita komponentteja:** Vältä halpoja kaapeleita/ja virtalähteitä
8. **Vakaa virransyöttö:** Käytä sopivaa virtalähdettä (erityisesti Pi:lle)

### Kehitystyönkulku
1. **Aloita yksinkertaisesti:** Aloita toimivalla esimerkkikoodilla
2. **Tee yksi muutos kerrallaan:** Rikkoutumisen syy on helpompi löytää
3. **Testaa usein:** Havaitse ongelmat varhain
4. **Pidä kokonaisuus siistinä:** Järjestä tiedostot ja koodi loogisesti
5. **Kommentoi koodia:** Myöhempi minäsi arvostaa sitä

---

*Yhteisö ylläpitää tätä vianmääritysopasta. Jos löydät ratkaisun ongelmaan, jota ei ole lueteltu täällä, harkitse [osallistumista](CONTRIBUTING.md) auttaaksesi muita!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->