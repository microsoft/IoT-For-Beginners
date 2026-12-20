# Hardware

Das **T** in IoT steht für **Things** und bezeichnet Geräte, die mit der Welt um uns herum interagieren. Jedes Projekt basiert auf realer Hardware, die Studierenden und Hobbyisten zur Verfügung steht. Je nach persönlichen Vorlieben, Kenntnissen oder Vorlieben hinsichtlich der Programmiersprache, Lernzielen und Verfügbarkeit haben wir zwei IoT-Hardwareoptionen zur Auswahl. Für alle, die keinen Zugriff auf Hardware haben oder vor einem Kauf mehr lernen möchten, haben wir außerdem eine Version mit „virtueller Hardware“ bereitgestellt.

> 💁 Du musst keine IoT-Hardware kaufen, um die Aufgaben zu erledigen. Du kannst alles mit virtueller IoT-Hardware machen.

Bei der physischen Hardware kannst du zwischen Arduino und Raspberry Pi wählen. Beide Plattformen haben Vor- und Nachteile, die in einer der ersten Lektionen behandelt werden. Wenn du dich noch nicht für eine Hardwareplattform entschieden hast, kannst du dir [Lektion zwei des ersten Projekts](./1-getting-started/lessons/2-deeper-dive/README.md) ansehen, um zu entscheiden, welche Hardwareplattform dich am meisten interessiert.

Die konkrete Hardware wurde ausgewählt, um die Komplexität der Lektionen und Aufgaben zu verringern. Andere Hardware funktioniert möglicherweise auch, aber wir können nicht garantieren, dass alle Aufgaben ohne zusätzliche Hardware auf deinem Gerät unterstützt werden. Viele Arduino-Geräte haben beispielsweise kein WLAN, das für die Verbindung mit der Cloud erforderlich ist. Das Wio Terminal wurde ausgewählt, weil WLAN integriert ist.

Außerdem benötigst du ein paar nichttechnische Dinge, zum Beispiel Erde oder eine Topfpflanze sowie Obst oder Gemüse.

## Kits kaufen

![Das Logo von Seeed Studios](../../translated_images/de/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios hat freundlicherweise die gesamte Hardware in leicht erhältlichen Kits zusammengestellt:

### Arduino – Wio Terminal

**[IoT für Einsteiger mit Seeed und Microsoft – Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Das Wio-Terminal-Hardwarekit](../../translated_images/de/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT für Einsteiger mit Seeed und Microsoft – Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Das Raspberry-Pi-Terminal-Hardwarekit](../../translated_images/de/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Der gesamte Gerätecode für Arduino ist in C++. Für alle Aufgaben benötigst du Folgendes:

### Arduino-Hardware

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Optional* – USB-C-Kabel oder USB-A-auf-USB-C-Adapter. Das Wio Terminal hat einen USB-C-Anschluss und wird mit einem USB-C-auf-USB-A-Kabel geliefert. Wenn dein PC oder Mac nur USB-C-Anschlüsse hat, benötigst du ein USB-C-Kabel oder einen USB-A-auf-USB-C-Adapter.

### Arduino-spezifische Sensoren und Aktoren

Diese sind speziell für die Verwendung des Arduino-Geräts Wio Terminal vorgesehen und nicht für die Verwendung mit dem Raspberry Pi relevant.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Steckbrett-Jumperkabel](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Kopfhörer oder ein anderer Lautsprecher mit 3,5-mm-Klinkenstecker oder ein JST-Lautsprecher, zum Beispiel:
  * [Mono-Lautsprecher, geschlossen – 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD-Karte mit höchstens 16 GB sowie ein Adapter, um die SD-Karte mit deinem Computer zu verwenden, falls dieser keinen integrierten Kartenleser hat. **HINWEIS** – Das Wio Terminal unterstützt nur SD-Karten mit bis zu 16 GB, höhere Kapazitäten werden nicht unterstützt.

## Raspberry Pi

Der gesamte Gerätecode für den Raspberry Pi ist in Python. Für alle Aufgaben benötigst du Folgendes:

### Raspberry-Pi-Hardware

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Die Aufgaben in diesen Lektionen sollten mit Versionen ab dem Pi 2B funktionieren. Wenn du VS Code direkt auf dem Pi ausführen möchtest, benötigst du einen Pi 4 mit mindestens 2 GB RAM. Wenn du per Fernzugriff auf den Pi zugreifst, funktioniert jeder Pi ab dem Pi 2B.
* microSD-Karte (Es gibt Raspberry-Pi-Kits, die mit einer microSD-Karte geliefert werden), sowie mit einem Adapter, um die SD-Karte mit deinem Computer zu verwenden, falls dieser keinen integrierten Kartenleser hat.
* USB-Netzteil (Es gibt Raspberry-Pi-4-Kits, die mit einem Netzteil geliefert werden). Für einen Raspberry Pi 4 benötigst du ein USB-C-Netzteil; ältere Geräte benötigen ein micro-USB-Netzteil.

### Raspberry-Pi-spezifische Sensoren und Aktoren

Diese sind speziell für die Verwendung mit dem Raspberry Pi vorgesehen und für die Verwendung mit dem Arduino-Gerät nicht relevant.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry-Pi-Kameramodul](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon und Lautsprecher:

  Verwende eine der folgenden Optionen (oder ein gleichwertiges Gerät):
  * Ein beliebiges USB-Mikrofon mit einem beliebigen USB-Lautsprecher, einem Lautsprecher mit 3,5-mm-Klinkenkabel oder HDMI-Audioausgabe, wenn dein Raspberry Pi an einen Monitor oder Fernseher mit Lautsprechern angeschlossen ist
  * Ein beliebiges USB-Headset mit integriertem Mikrofon
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) mit
    * Kopfhörern oder einem anderen Lautsprecher mit 3,5-mm-Klinkenstecker oder einem JST-Lautsprecher, zum Beispiel:
    * [Mono-Lautsprecher, geschlossen – 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-Freisprecheinrichtung](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove-Lichtsensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove-Taster](https://www.seeedstudio.com/Grove-Button.html)

## Sensoren und Aktoren

Die meisten benötigten Sensoren und Aktoren werden sowohl in den Lernpfaden für Arduino als auch für Raspberry Pi verwendet:

* [Grove-LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove-Feuchtigkeits- und Temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove-kapazitiver Bodenfeuchtesensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove-Relais](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove-GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove-Laufzeit-Entfernungssensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Optionale Hardware

Die Lektionen zur automatischen Bewässerung funktionieren mit einem Relais. Optional kannst du dieses Relais mithilfe der unten aufgeführten Hardware an eine per USB betriebene Wasserpumpe anschließen.

* [6-V-Wasserpumpe](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-Anschlussklemme](https://www.adafruit.com/product/3628)
* Silikonschläuche
* Rote und schwarze Drähte
* Kleiner Schlitzschraubendreher

## Virtuelle Hardware

Für den Lernpfad mit virtueller Hardware werden Simulatoren für die Sensoren und Aktoren bereitgestellt, die in Python implementiert sind. Je nachdem, welche Hardware dir zur Verfügung steht, kannst du diese auf deinem üblichen Entwicklungsgerät ausführen, zum Beispiel auf einem Mac oder PC, oder auf einem Raspberry Pi und damit nur die Hardware simulieren, die dir fehlt. Wenn du beispielsweise die Raspberry-Pi-Kamera, aber keine Grove-Sensoren hast, kannst du den Code für das virtuelle Gerät auf deinem Pi ausführen und die Grove-Sensoren simulieren, während du eine physische Kamera verwendest.

Für die virtuelle Hardware wird das [CounterFit-Projekt](https://github.com/CounterFit-IoT/CounterFit).

verwendet. Für diese Lektionen benötigst du eine Webcam, ein Mikrofon und eine Audioausgabe, zum Beispiel über Lautsprecher oder Kopfhörer. Diese können integriert oder extern sein und müssen für dein Betriebssystem konfiguriert sowie für alle Anwendungen verfügbar sein.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->