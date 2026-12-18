# Raspberry Pi -vianmääritysopas

Tämä opas tarjoaa ratkaisuja yleisiin ongelmiin, joita esiintyy IoT-projekteja suoritettaessa Raspberry Pi -laitteilla.  
Se on suunniteltu IoT-For-Beginners-opetusohjelmaa seuraaville aloittelijoille, mutta siitä on hyötyä myös yleisessä Pi-kehityksessä.

---

## 1. Asennus- ja riippuvuusvirheet

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Näin käy, kun tarvittavia Python-moduuleja ei ole asennettu.

**Korjaus:**
```bash
pip3 install <module_name>
```

### ❗ Käyttö estetty komentosarjoja suoritettaessa
Syynä on usein GPIO:n, I2C:n tai järjestelmälaitteiston käyttäminen ilman korotettuja käyttöoikeuksia.

**Nopea korjaus:**
```bash
sudo python3 script.py
```

**Suositeltu korjaus (välttää `sudo` joka kerta):**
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

❗ I2C / SPI-laitteita ei tunnisteta

1. Ota rajapinnat käyttöön:
   ```bash
   sudo raspi-config
   ```
   → **Rajapinta-asetukset**
   
   → **Ota I2C käyttöön** / **Ota SPI käyttöön**
2. Tarkista, näkyykö I2C-laite:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Video-ongelmat
❗ Kameraa ei tunnisteta tai se ei käynnisty

1. Ota kamerarajapinta käyttöön:
   ```bash
   sudo raspi-config
   ```
   → **Rajapinta-asetukset** → **Kamera** → **Ota käyttöön**
2. Käynnistä järjestelmä uudelleen:
   ```bash
   sudo reboot
   ```
3. Tarkista, näkyykö kamera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Yhteysongelmat

| Ongelma                          | Korjaus                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-yhteys estetty           | `sudo raspi-config → Interface Options → SSH` |
| Laitetta ei näy verkossa    | Tarkista IP-osoite komennolla: `hostname -I`                 |
| Hidas Wi-Fi / epävakaa yhteys | Suosi 2,4 GHz:n taajuusaluetta ja päivitä käyttöjärjestelmä                |
| Pi:tä ei voi käyttää ilman näyttöä     | Lisää `ssh` tiedosto käynnistysosioon              |

---

## 5. Suorituskykyongelmat

### ❗ Raspberry Pi toimii hitaasti / nykivä

Sulje käyttämättömät sovellukset

Vähennä taustapalveluita

Käytä Lite-käyttöjärjestelmää, jos työpöytää ei tarvita

Varmista, että virtalähde on riittävä (5 V/3 A tai enemmän)

* **Tarkista suorittimen / ja muistin kuormitus:** 
  ```bash
  top
  htop
  ```
* **Tallennusongelmat:**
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