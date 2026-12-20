# Leitfaden zur Fehlerbehebung bei Raspberry Pi

Dieser Leitfaden bietet Lösungen für häufige Probleme beim Ausführen von IoT-Projekten auf Raspberry-Pi-Geräten.  
Er richtet sich an Anfänger, die dem Lehrplan IoT-For-Beginners folgen, ist aber auch für die allgemeine Entwicklung mit dem Pi hilfreich.

---

## 1. Installations- und Abhängigkeitsfehler

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Dies passiert, wenn erforderliche Python-Module nicht installiert sind.

**Lösung:**
```bash
pip3 install <module_name>
```

### ❗ Beim Ausführen von Skripten wird der Zugriff verweigert
Oft wird dies dadurch verursacht, dass auf GPIO, I2C oder Systemhardware ohne erhöhte Berechtigungen zugegriffen wird.

**Schnelle Lösung:**
```bash
sudo python3 script.py
```

**Empfohlene Lösung (vermeidet die Verwendung von `sudo` jedes Mal):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI funktioniert nicht

### ❗ `RuntimeError: No access to GPIO`

Benutzer zur GPIO-Gruppe hinzufügen:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI-Geräte werden nicht erkannt

1. Schnittstellen aktivieren:
   ```bash
   sudo raspi-config
   ```
   → **Schnittstellenoptionen**
   
   → **I2C aktivieren** / **SPI aktivieren**
2. Prüfen, ob das I2C-Gerät angezeigt wird:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Videoprobleme
❗ Kamera wird nicht erkannt oder kann nicht gestartet werden

1. Kameraschnittstelle aktivieren:
   ```bash
   sudo raspi-config
   ```
   → **Schnittstellenoptionen** → **Kamera** → **Aktivieren**
2. System neu starten:
   ```bash
   sudo reboot
   ```
3. Prüfen, ob die Kamera angezeigt wird:
   ```bash
   vcgencmd get_camera
   ```

4. WLAN / SSH / Verbindungsprobleme

| Problem                          | Lösung                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-Verbindung abgelehnt           | `sudo raspi-config → Interface Options → SSH` |
| Gerät wird im Netzwerk nicht angezeigt    | IP-Adresse überprüfen mit: `hostname -I`                 |
| Langsames WLAN / instabile Verbindung | 2,4-GHz-Band bevorzugen, Betriebssystem aktualisieren                |
| Headless-Zugriff auf den Pi nicht möglich     | Fügen Sie `ssh` die Datei zur Bootpartition hinzu              |

---

## 5. Leistungsprobleme

### ❗ Raspberry Pi läuft langsam / ruckelig

Nicht verwendete Anwendungen schließen

Hintergrunddienste reduzieren

Lite OS verwenden, wenn keine Desktopumgebung benötigt wird

Für ausreichende Stromversorgung sorgen (5 V/3 A oder mehr)

* **CPU-Auslastung prüfen / Speicherauslastung:** 
  ```bash
  top
  htop
  ```
* **Speicherprobleme:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->