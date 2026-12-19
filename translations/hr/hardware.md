# Hardver

Slovo **T** u IoT-u znači **Things** i odnosi se na uređaje koji su u interakciji sa svijetom oko nas. Svaki se projekt temelji na hardveru iz stvarnog svijeta koji je dostupan učenicima i hobistima. Ovisno o osobnim preferencijama, poznavanju ili preferencijama programskih jezika, ciljevima učenja i dostupnosti, imamo dva izbora IoT hardvera. Osigurali smo i verziju s „virtualnim hardverom” za one koji nemaju pristup hardveru ili žele naučiti više prije nego što se odluče na kupnju.

> 💁 Ne morate kupiti nikakav IoT hardver da biste dovršili zadatke. Sve možete učiniti pomoću virtualnog IoT hardvera.

Fizički hardver koji možete odabrati jest Arduino ili Raspberry Pi. Svaka platforma ima svoje prednosti i nedostatke, a sve je to obrađeno u jednoj od početnih lekcija. Ako još niste odlučili koju ćete hardversku platformu koristiti, možete pregledati [drugu lekciju prvog projekta](./1-getting-started/lessons/2-deeper-dive/README.md) kako biste odlučili koju platformu želite najbolje upoznati.

Odabrani su konkretni hardverski uređaji kako bi se smanjila složenost lekcija i zadataka. Iako bi drugi hardver mogao funkcionirati, ne možemo jamčiti da će svi zadaci biti podržani na vašem uređaju bez dodatnog hardvera. Primjerice, mnogi Arduino uređaji nemaju Wi-Fi, koji je potreban za povezivanje s oblakom. Wio Terminal odabran je jer ima ugrađen Wi-Fi.

Trebat će vam i nekoliko predmeta koji nisu tehničke prirode, poput zemlje ili biljke u posudi te voća ili povrća.

## Kupnja kompleta

![Logotip tvrtke Seeed Studios](../../translated_images/hr/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios velikodušno je omogućio kupnju svog hardvera u jednostavnim kompletima:

### Arduino – Wio Terminal

**[IoT za početnike uz Seeed i Microsoft – početni komplet Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Hardverski komplet Wio Terminal](../../translated_images/hr/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT za početnike uz Seeed i Microsoft – početni komplet Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Hardverski komplet Raspberry Pi Terminal](../../translated_images/hr/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Sav kod za uređaje Arduino napisan je u C++. Za dovršetak svih zadataka trebat će vam sljedeće:

### Hardver za Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Neobavezno* – kabel USB-C ili adapter USB-A na USB-C. Wio Terminal ima priključak USB-C i isporučuje se s kabelom USB-C na USB-A. Ako vaše računalo ili Mac ima samo priključke USB-C, trebat će vam kabel USB-C ili adapter USB-A na USB-C.

### Senzori i aktuatori specifični za Arduino

Oni su namijenjeni upotrebi s uređajem Wio Terminal Arduino i nisu relevantni za upotrebu s Raspberry Pi uređajem.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Žice za spajanje na eksperimentalnoj pločici](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Slušalice ili drugi zvučnik s priključkom od 3,5 mm ili JST zvučnik kao što je:
  * [Mono Enclosed Speaker – 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD kartica kapaciteta 16 GB ili manje te čitač za povezivanje SD kartice s računalom ako ga ono nema ugrađenog. **NAPOMENA** – Wio Terminal podržava samo SD kartice kapaciteta do 16 GB; veće kapacitete ne podržava.

## Raspberry Pi

Sav kod za uređaje Raspberry Pi napisan je u Pythonu. Za dovršetak svih zadataka trebat će vam sljedeće:

### Hardver za Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Verzije od Pi 2B nadalje trebale bi funkcionirati sa zadacima u ovim lekcijama. Ako namjeravate izravno pokretati VS Code na Pi uređaju, potreban vam je Pi 4 s najmanje 2 GB RAM-a. Ako ćete Pi koristiti na daljinu, poslužit će bilo koji Pi 2B ili noviji.
* microSD kartica (Možete nabaviti komplete Raspberry Pi koji uključuju microSD karticu), kao i čitač za povezivanje SD kartice s računalom ako ga ono nema ugrađenog.
* USB napajanje (Možete nabaviti komplete Raspberry Pi 4 koji uključuju napajanje). Ako koristite Raspberry Pi 4, potreban vam je USB-C izvor napajanja, dok je za starije uređaje potreban izvor napajanja micro-USB.

### Senzori i aktuatori specifični za Raspberry Pi

Oni su namijenjeni upotrebi s Raspberry Pi uređajem i nisu relevantni za upotrebu s Arduino uređajem.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Modul kamere za Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon i zvučnik:

  Upotrijebite jedno od sljedećeg (ili ekvivalent):
  * Bilo koji USB mikrofon s USB zvučnikom, zvučnikom s kabelom s priključkom od 3,5 mm ili HDMI audioizlazom ako je Raspberry Pi povezan s monitorom ili televizorom sa zvučnicima
  * Bilo koje USB slušalice s ugrađenim mikrofonom
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) s
    * slušalicama ili drugim zvučnikom s priključkom od 3,5 mm ili JST zvučnikom kao što je:
    * [Mono Enclosed Speaker – 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB zvučnik s mikrofonom](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove svjetlosni senzor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove gumb](https://www.seeedstudio.com/Grove-Button.html)

## Senzori i aktuatori

Većina potrebnih senzora i aktuatora koristi se i u nastavnim programima za Arduino i za Raspberry Pi:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove senzor vlage i temperature](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove kapacitivni senzor vlažnosti tla](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relej](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove senzor udaljenosti Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Neobavezni hardver

Lekcije o automatskom zalijevanju koriste relej. Po želji možete povezati taj relej s USB pumpom za vodu pomoću hardvera navedenog u nastavku.

* [Pumpa za vodu od 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB priključak](https://www.adafruit.com/product/3628)
* Silikonske cijevi
* Crvene i crne žice
* Mali odvijač s ravnom glavom

## Virtualni hardver

Opcija virtualnog hardvera nudi simulatore senzora i aktuatora implementirane u Pythonu. Ovisno o dostupnom hardveru, možete ih pokrenuti na uobičajenom razvojnom uređaju, poput Maca ili PC-ja, ili na Raspberry Pi uređaju te simulirati samo hardver koji nemate. Primjerice, ako imate kameru za Raspberry Pi, ali ne i Grove senzore, moći ćete pokrenuti kod virtualnog uređaja na svom Pi uređaju i simulirati Grove senzore, a upotrebljavati fizičku kameru.

Za virtualni hardver upotrijebit će se [projekt CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Za dovršetak ovih lekcija trebat će vam web-kamera, mikrofon i audioizlaz, primjerice zvučnici ili slušalice. Mogu biti ugrađeni ili vanjski te moraju biti konfigurirani za rad s vašim operacijskim sustavom i dostupni za upotrebu u svim aplikacijama.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->