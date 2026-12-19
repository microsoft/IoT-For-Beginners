# Raspberry Pi -vianmääritysopas

Tämä opas tarjoaa ratkaisuja yleisiin ongelmiin, joita esiintyy IoT-projekteja Raspberry Pi -laitteilla käytettäessä.  
Se on suunniteltu IoT-For-Beginners-opetussuunnitelmaa seuraaville aloittelijoille, mutta siitä on hyötyä myös yleisessä Pi-kehityksessä.

---

## 1. Asennus- ja riippuvuusvirheet

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Näin käy, kun tarvittavia Python-moduuleja ei ole asennettu.

**Korjaus:**
```bash
pip3 install <module_name>
```

### ❗ Käyttö estetty komentosarjoja suoritettaessa
Syynä on usein GPIO:n, I2C:n tai järjestelmälaitteiston käyttö ilman korotettuja käyttöoikeuksia.

**Pikakorjaus:**
```bash
sudo python3 script.py
```

**Suositeltu korjaus (välttää komennon `sudo` käyttämisen joka kerta):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI ei toimi

### ❗ `RuntimeError: No access to GPIO`

Lisää käyttäjä GPIO-ryhmään:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C- / SPI-laitteita ei tunnisteta

1. Ota liitännät käyttöön:
   ```bash
   sudo raspi-config
   ```
   → **Liitäntäasetukset**
   
   → **Ota I2C käyttöön** / **Ota SPI käyttöön**
2. Tarkista, näkyykö I2C-laite:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera- / video-ongelmat
❗ Kameraa ei tunnisteta tai se ei käynnisty

1. Ota kameraliitäntä käyttöön:
   ```bash
   sudo raspi-config
   ```
   → **Liitäntäasetukset** → **Kamera** → **Ota käyttöön**
2. Käynnistä järjestelmä uudelleen:
   ```bash
   sudo reboot
   ```
3. Tarkista, näkyykö kamera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi- / SSH- / yhteysongelmat

| Ongelma                          | Korjaus                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-yhteys evätty           | `sudo raspi-config → Interface Options → SSH` |
| Laite ei näy verkossa    | Tarkista IP-osoite komennolla: `hostname -I`                 |
| Hidas Wi-Fi / epävakaa yhteys | Suosi 2,4 GHz:n taajuutta ja päivitä käyttöjärjestelmä                |
| Pi:tä ei voi käyttää ilman näyttöä     | Lisää `ssh` tiedosto käynnistysosioon              |

---

## 5. Suorituskykyongelmat

### ❗ Raspberry Pi toimii hitaasti / tahmea

Sulje käyttämättömät sovellukset

Vähennä taustapalveluita

Käytä Lite-käyttöjärjestelmää, jos et tarvitse työpöytää

Varmista, että virtalähde on riittävä (5 V/3 A tai enemmän)

* **Tarkista suorittimen / ja muistin kuormitus:** 
  ```bash
  top
  htop
  ```
* **Tallennustilaongelmat:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->