# Raspberry Pi tõrkeotsingu juhend

See juhend pakub lahendusi levinud probleemidele, mis tekivad IoT-projektide käitamisel Raspberry Pi seadmetes.  
See on mõeldud algajatele, kes järgivad IoT-For-Beginnersi õppekava, kuid on kasulik ka üldiseks Pi arenduseks.

---

## 1. Paigaldus- ja sõltuvusvead

### ❗ `ModuleNotFoundError: No module named 'xyz'`
See juhtub siis, kui vajalikke Pythoni mooduleid pole installitud.

**Lahendus:**
```bash
pip3 install <module_name>
```

### ❗ Skriptide käivitamisel kuvatakse teade „Permission denied”
Sageli on selle põhjuseks GPIO, I2C või süsteemi riistvara kasutamine kõrgendatud õigusteta.

**Kiirlahendus:**
```bash
sudo python3 script.py
```

**Soovitatav lahendus (väldib käsu `sudo` kasutamist iga kord):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI ei tööta

### ❗ `RuntimeError: No access to GPIO`

Lisa kasutaja GPIO rühma:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI-seadmeid ei tuvastata

1. Luba liidesed:
   ```bash
   sudo raspi-config
   ```
   → **Liidese valikud**
   
   → **Luba I2C** / **Luba SPI**
2. Kontrolli, kas I2C-seade kuvatakse:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kaamera / Videoprobleemid
❗ Kaamerat ei tuvastata või see ei käivitu

1. Luba kaamera liides:
   ```bash
   sudo raspi-config
   ```
   → **Liidese valikud** → **Kaamera** → **Luba**
2. Taaskäivita süsteem:
   ```bash
   sudo reboot
   ```
3. Kontrolli, kas kaamera on nähtav:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Ühenduvusprobleemid

| Probleem                          | Lahendus                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-ühendusest keelduti           | `sudo raspi-config → Interface Options → SSH` |
| Seadet ei kuvata võrgus    | Kontrolli IP-aadressi käsuga: `hostname -I`                 |
| Aeglane Wi-Fi / ebastabiilne ühendus | Eelista 2,4 GHz sagedusriba, uuenda operatsioonisüsteemi                |
| Pi-le ei pääse ligi ilma monitorita     | Lisa `ssh` fail alglaadimispartitsiooni              |

---

## 5. Jõudlusprobleemid

### ❗ Raspberry Pi töötab aeglaselt / viivitab

Sulge kasutamata rakendused

Vähenda taustateenuste arvu

Kui graafilist töölauda pole vaja, kasuta Lite OS-i

Veendu, et toiteallikas oleks piisav (5 V/3 A või rohkem)

* **Kontrolli protsessori / ja mälu koormust:** 
  ```bash
  top
  htop
  ```
* **Salvestusruumiga seotud probleemid:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->