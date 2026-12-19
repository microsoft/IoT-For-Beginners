# Strojna oprema

Črka **T** v IoT pomeni **Things** in se nanaša na naprave, ki sodelujejo s svetom okoli nas. Vsak projekt temelji na strojni opremi iz resničnega sveta, ki je na voljo učencem in ljubiteljem. Na voljo sta dve možnosti strojne opreme za IoT, odvisno od osebnih preferenc, znanja ali želja glede programskih jezikov, učnih ciljev in razpoložljivosti. Pripravili smo tudi različico z »navidezno strojno opremo« za tiste, ki nimajo dostopa do strojne opreme ali se želijo naučiti več, preden se odločijo za nakup.

> 💁 Za dokončanje nalog vam ni treba kupiti strojne opreme za IoT. Vse lahko naredite z navidezno strojno opremo za IoT.

Izbirate lahko med fizično strojno opremo Arduino in Raspberry Pi. Vsaka platforma ima svoje prednosti in slabosti, ki so obravnavane v eni od uvodnih lekcij. Če se še niste odločili za platformo strojne opreme, si lahko ogledate [drugo lekcijo prvega projekta](./1-getting-started/lessons/2-deeper-dive/README.md) in se odločite, katero platformo strojne opreme bi se najraje naučili uporabljati.

Določeno strojno opremo smo izbrali zato, da bi bile lekcije in naloge čim manj zapletene. Čeprav lahko deluje tudi druga strojna oprema, ne moremo zagotoviti, da bodo vse naloge delovale v vaši napravi brez dodatne strojne opreme. Veliko naprav Arduino na primer nima povezave Wi-Fi, ki je potrebna za povezavo z oblakom. Zato smo izbrali napravo Wio Terminal, ki ima vgrajen Wi-Fi.

Potrebovali boste tudi nekaj predmetov, ki niso povezani s tehnologijo, na primer zemljo ali lončnico ter sadje ali zelenjavo.

## Nakup kompletov

![Logotip podjetja Seeed Studio](../../translated_images/sl/seeed-logo.74732b6b482b6e8e.webp)

Podjetje Seeed Studios je prijazno pripravilo vso strojno opremo v kompletih, ki jih je mogoče preprosto kupiti:

### Arduino – Wio Terminal

**[IoT za začetnike s Seeed in Microsoft – začetni komplet Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Komplet strojne opreme Wio Terminal](../../translated_images/sl/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT za začetnike s Seeed in Microsoft – začetni komplet Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Komplet strojne opreme Raspberry Pi Terminal](../../translated_images/sl/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Vsa koda za naprave Arduino je napisana v jeziku C++. Za dokončanje vseh nalog boste potrebovali naslednje:

### Strojna oprema Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Izbirno* – kabel USB-C ali adapter USB-A na USB-C. Naprava Wio Terminal ima priključek USB-C in je priložen kabel USB-C na USB-A. Če ima vaš računalnik PC ali Mac samo priključke USB-C, boste potrebovali kabel USB-C ali adapter USB-A na USB-C.

### Senzorji in aktuatorji za Arduino

Ti so namenjeni uporabi z napravo Arduino Wio Terminal in niso potrebni za uporabo naprave Raspberry Pi.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Mostične žice za maketo](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Slušalke ali drug zvočnik s priključkom 3,5 mm ali zvočnik JST, kot je na primer:
  * [Zaprti mono zvočnik – 2 W, 6 ohmov](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Kartica microSD z največ 16 GB in čitalnik kartic, s katerim jo lahko povežete z računalnikom, če ta nima vgrajenega čitalnika. **OPOMBA** – Wio Terminal podpira samo kartice SD z zmogljivostjo do 16 GB, večjih pa ne.

## Raspberry Pi

Vsa koda za naprave Raspberry Pi je napisana v jeziku Python. Za dokončanje vseh nalog boste potrebovali naslednje:

### Strojna oprema Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Z nalogami v teh lekcijah bi morale delovati različice Pi 2B in novejše. Če nameravate VS Code zagnati neposredno na napravi Pi, potrebujete Pi 4 z vsaj 2 GB pomnilnika RAM. Če boste do naprave Pi dostopali na daljavo, bo delovala katera koli različica Pi 2B ali novejša.
* Kartica microSD (Na voljo so kompleti Raspberry Pi, ki vključujejo kartico microSD), skupaj s čitalnikom kartic, s katerim jo lahko povežete z računalnikom, če ta nima vgrajenega čitalnika.
* Napajalnik USB (Na voljo so kompleti Raspberry Pi 4, ki vključujejo napajalnik). Za Raspberry Pi 4 potrebujete napajalnik USB-C, starejše naprave pa potrebujejo napajalnik micro-USB.

### Senzorji in aktuatorji za Raspberry Pi

Ti so namenjeni uporabi z napravo Raspberry Pi in niso potrebni za uporabo naprave Arduino.

* [Osnovna plošča Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Modul kamere Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon in zvočnik:

  Uporabite eno od naslednjih možnosti (ali enakovredno):
  * Poljuben mikrofon USB z zvočnikom USB, zvočnikom s kablom s priključkom 3,5 mm ali zvočnim izhodom HDMI, če je naprava Raspberry Pi povezana z monitorjem ali televizorjem z zvočniki
  * Poljubne slušalke USB z vgrajenim mikrofonom
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) z
    * slušalkami ali drugim zvočnikom s priključkom 3,5 mm ali zvočnikom JST, kot je na primer:
    * [Zaprti mono zvočnik – 2 W, 6 ohmov](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Zvočnik USB za konferenčne klice](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Svetlobni senzor Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Gumb Grove](https://www.seeedstudio.com/Grove-Button.html)

## Senzorji in aktuatorji

Večina potrebnih senzorjev in aktuatorjev se uporablja tako pri učni poti Arduino kot pri učni poti Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Senzor vlažnosti in temperature Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Kapacitivni senzor vlažnosti tal Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Rele Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Senzor razdalje Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Izbirna strojna oprema

Lekcije o samodejnem zalivanju uporabljajo rele. Po želji lahko ta rele povežete z vodno črpalko, ki se napaja prek USB-ja, in sicer s spodaj navedeno strojno opremo.

* [Vodno črpalko 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Priključek USB](https://www.adafruit.com/product/3628)
* Silikonske cevke
* Rdeče in črne žice
* Majhen ploščati izvijač

## Navidezna strojna oprema

Pri uporabi navidezne strojne opreme bodo na voljo simulatorji senzorjev in aktuatorjev, izdelani v jeziku Python. Glede na to, katero strojno opremo imate na voljo, jih lahko zaženete v običajni razvojni napravi, na primer računalniku Mac ali PC, ali pa v napravi Raspberry Pi in simulirate samo strojno opremo, ki je nimate. Če imate na primer kamero Raspberry Pi, nimate pa senzorjev Grove, lahko v napravi Pi zaženete kodo navidezne naprave in simulirate senzorje Grove, fizično kamero pa še vedno uporabljate.

Navidezna strojna oprema bo uporabljala projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Za dokončanje teh lekcij boste potrebovali spletno kamero, mikrofon in zvočni izhod, na primer zvočnike ali slušalke. Te naprave so lahko vgrajene ali zunanje. Nastavljene morajo biti tako, da delujejo z vašim operacijskim sistemom in so na voljo vsem aplikacijam.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->