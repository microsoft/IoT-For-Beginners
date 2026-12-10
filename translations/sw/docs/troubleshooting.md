# Mwongozo wa Kutatua Matatizo ya Raspberry Pi

Mwongozo huu unatoa suluhisho kwa matatizo ya kawaida yanayotokea unapoendesha miradi ya IoT kwenye vifaa vya Raspberry Pi.  
Umeundwa kwa wanaoanza wanaofuata mtaala wa IoT-For-Beginners, lakini pia unafaa kwa uendelezaji wa jumla wa Pi.

---

## 1. Makosa ya Usakinishaji na Utegemezi

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Hili hutokea wakati moduli zinazohitajika za Python hazijasakinishwa.

**Suluhisho:**
```bash
pip3 install <module_name>
```

### ❗ Ruhusa imekataliwa wakati wa kuendesha hati
Mara nyingi husababishwa na kufikia GPIO, I2C au maunzi ya mfumo bila ruhusa za juu.

**Suluhisho la haraka:**
```bash
sudo python3 script.py
```

**Suluhisho linalopendekezwa (linaloepuka kutumia `sudo` kila mara):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI haifanyi kazi

### ❗ `RuntimeError: No access to GPIO`

Ongeza mtumiaji kwenye kikundi cha GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Vifaa vya SPI havijatambuliwa

1. Washa violesura:
   ```bash
   sudo raspi-config
   ```
   → **Chaguo za Kiolesura**
   
   → **Washa I2C** / **Washa SPI**
2. Angalia ikiwa kifaa cha I2C kinaonekana:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Matatizo ya Video
❗ Kamera haijatambuliwa au inashindwa kuwasha

1. Washa kiolesura cha kamera:
   ```bash
   sudo raspi-config
   ```
   → **Chaguo za Kiolesura** → **Kamera** → **Washa**
2. Washa upya mfumo:
   ```bash
   sudo reboot
   ```
3. Angalia ikiwa kamera inaonekana:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Matatizo ya Muunganisho

| Tatizo                          | Suluhisho                                           |
| -------------------------------- | --------------------------------------------- |
| Muunganisho wa SSH umekataliwa           | `sudo raspi-config → Interface Options → SSH` |
| Kifaa hakionekani kwenye mtandao    | Angalia anwani ya IP kwa kutumia: `hostname -I`                 |
| Wi-Fi ya polepole / muunganisho usiotulia | Pendelea bendi ya 2.4 GHz, sasisha mfumo wa uendeshaji                |
| Imeshindikana kufikia Pi bila skrini     | Ongeza `ssh` faili kwenye kizigeu cha boot              |

---

## 5. Matatizo ya Utendaji

### ❗ Raspberry Pi inafanya kazi polepole / inayokwama

Funga programu zisizotumika

Punguza huduma za chinichini

Tumia Lite OS ikiwa huhitaji eneo-kazi

Hakikisha usambazaji wa umeme unatosha (5V/3A au zaidi)

* **Angalia matumizi ya CPU / Matumizi ya kumbukumbu:** 
  ```bash
  top
  htop
  ```
* **Matatizo ya hifadhi:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->