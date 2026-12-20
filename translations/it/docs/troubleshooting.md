# Guida alla risoluzione dei problemi di Raspberry Pi

Questa guida offre soluzioni ai problemi più comuni che si verificano quando si eseguono progetti IoT su dispositivi Raspberry Pi.  
È pensata per chi è alle prime armi e segue il programma IoT-For-Beginners, ma è utile anche per lo sviluppo generico su Pi.

---

## 1. Errori di installazione e dipendenze

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Succede quando i moduli Python necessari non sono installati.

**Soluzione:**
```bash
pip3 install <module_name>
```

### ❗ Autorizzazione negata durante l'esecuzione degli script
Spesso è dovuto all'accesso a GPIO, I2C o all'hardware di sistema senza privilegi elevati.

**Soluzione rapida:**
```bash
sudo python3 script.py
```

**Soluzione consigliata (evita di usare `sudo` ogni volta):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI non funzionanti

### ❗ `RuntimeError: No access to GPIO`

Aggiungi l'utente al gruppo GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Dispositivi I2C / SPI non rilevati

1. Abilita le interfacce:
   ```bash
   sudo raspi-config
   ```
   → **Opzioni interfaccia**
   
   → **Abilita I2C** / **Abilita SPI**
2. Verifica se il dispositivo I2C viene rilevato:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Fotocamera / Problemi video
❗ Fotocamera non rilevata o impossibile da avviare

1. Abilita l'interfaccia della fotocamera:
   ```bash
   sudo raspi-config
   ```
   → **Opzioni interfaccia** → **Fotocamera** → **Abilita**
2. Riavvia il sistema:
   ```bash
   sudo reboot
   ```
3. Verifica se la fotocamera è visibile:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemi di connettività

| Problema                          | Soluzione                                           |
| -------------------------------- | --------------------------------------------- |
| Connessione SSH rifiutata           | `sudo raspi-config → Interface Options → SSH` |
| Dispositivo non visibile in rete    | Verifica l'indirizzo IP con: `hostname -I`                 |
| Wi-Fi lento / connessione instabile | Preferisci la banda a 2,4 GHz e aggiorna il sistema operativo                |
| Impossibile accedere al Pi senza monitor     | Aggiungi `ssh` file alla partizione di avvio              |

---

## 5. Problemi di prestazioni

### ❗ Raspberry Pi lento / con ritardi

Chiudi le applicazioni inutilizzate

Riduci i servizi in background

Usa il sistema operativo Lite se non serve l'ambiente desktop

Assicurati che l'alimentazione sia sufficiente (5 V/3 A o superiore)

* **Controlla CPU / carico della memoria:** 
  ```bash
  top
  htop
  ```
* **Problemi di archiviazione:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->