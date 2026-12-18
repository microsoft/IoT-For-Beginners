# Guida alla risoluzione dei problemi di Raspberry Pi

Questa guida fornisce soluzioni ai problemi comuni riscontrati durante l'esecuzione di progetti IoT sui dispositivi Raspberry Pi.  
È pensata per i principianti che seguono il programma IoT-For-Beginners, ma è utile anche per lo sviluppo generico su Pi.

---

## 1. Errori di installazione e dipendenze

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Succede quando i moduli Python necessari non sono installati.

**Soluzione:**
```bash
pip3 install <module_name>
```

### ❗ Accesso negato durante l'esecuzione degli script
Spesso è causato dall'accesso a GPIO, I2C o all'hardware di sistema senza privilegi elevati.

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

## 2. GPIO / I2C / SPI non funziona

### ❗ `RuntimeError: No access to GPIO`

Aggiungi l'utente al gruppo GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Dispositivi SPI non rilevati

1. Abilita le interfacce:
   ```bash
   sudo raspi-config
   ```
   → **Opzioni interfaccia**
   
   → **Abilita I2C** / **Abilita SPI**
2. Verifica che il dispositivo I2C venga visualizzato:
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
3. Verifica che la fotocamera sia visibile:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemi di connettività

| Problema                          | Soluzione                                           |
| -------------------------------- | --------------------------------------------- |
| Connessione SSH rifiutata           | `sudo raspi-config → Interface Options → SSH` |
| Dispositivo non visibile in rete    | Verifica l'indirizzo IP con: `hostname -I`                 |
| Wi-Fi lento / connessione instabile | Preferisci la banda a 2,4 GHz e aggiorna il sistema operativo                |
| Impossibile accedere al Pi senza monitor e tastiera     | Aggiungi `ssh` file alla partizione di avvio              |

---

## 5. Problemi di prestazioni

### ❗ Raspberry Pi lento / con rallentamenti

Chiudi le applicazioni non utilizzate

Riduci i servizi in background

Usa il sistema operativo Lite se non serve un ambiente desktop

Assicurati che l'alimentatore fornisca potenza sufficiente (5 V/3 A o superiore)

* **CPU / Carico della memoria:** 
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