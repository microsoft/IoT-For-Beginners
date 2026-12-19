# Hardver

Az **IoT-beli T** a **dolgok** és azokra az eszközökre utal, amelyek kölcsönhatásba lépnek a körülöttünk lévő világgal. Minden projekt olyan valós hardverre épül, amely a diákok és a hobbisták számára is elérhető. Kétféle IoT-hardver közül választhatunk a személyes preferenciák, a programozási nyelvvel kapcsolatos ismeretek vagy preferenciák, a tanulási célok és az elérhetőség függvényében. „Virtuális hardver” változatot is biztosítunk azoknak, akik nem férnek hozzá valódi hardverhez, vagy vásárlás előtt szeretnének többet tanulni.

> 💁 A feladatok elvégzéséhez nem kell IoT-hardvert vásárolnod. Mindent megtehetsz virtuális IoT-hardver használatával.

A választható fizikai hardver az Arduino vagy a Raspberry Pi. Mindkét platformnak megvannak az előnyei és hátrányai, amelyeket az egyik bevezető leckében részletesen bemutatunk. Ha még nem döntöttél a hardverplatformról, áttekintheted [az első projekt második leckéjét](./1-getting-started/lessons/2-deeper-dive/README.md) hogy eldöntsd, melyik hardverplatform megismerése érdekel a legjobban.

A konkrét hardvert azért választottuk, hogy csökkentsük a leckék és a feladatok összetettségét. Bár más hardverek is működhetnek, nem tudjuk garantálni, hogy további hardver nélkül minden feladat végrehajtható lesz az eszközödön. Például sok Arduino-eszköz nem rendelkezik Wi-Fi-vel, ami a felhőhöz való csatlakozáshoz szükséges – a Wio Terminalt azért választottuk, mert beépített Wi-Fi-vel rendelkezik.

Szükséged lesz néhány nem műszaki dologra is, például földre vagy cserepes növényre, valamint gyümölcsre vagy zöldségre.

## Készletek vásárlása

![A Seeed Studios logója](../../translated_images/hu/seeed-logo.74732b6b482b6e8e.webp)

A Seeed Studios jóvoltából az összes hardver könnyen megvásárolható készletek formájában:

### Arduino – Wio Terminal

**[IoT kezdőknek a Seeed és a Microsoft közreműködésével – Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![A Wio Terminal hardverkészlet](../../translated_images/hu/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT kezdőknek a Seeed és a Microsoft közreműködésével – Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![A Raspberry Pi Terminal hardverkészlet](../../translated_images/hu/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Az Arduino-eszközök összes kódja C++ nyelven íródott. Az összes feladat elvégzéséhez a következőkre lesz szükséged:

### Arduino-hardver

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opcionális* – USB-C-kábel vagy USB-A–USB-C-adapter. A Wio Terminal USB-C-porttal rendelkezik, és USB-C–USB-A-kábellel érkezik. Ha a PC-den vagy a Maceden csak USB-C-portok vannak, USB-C-kábelre vagy USB-A–USB-C-adapterre lesz szükséged.

### Arduino-specifikus érzékelők és működtetők

Ezek a Wio Terminal Arduino-eszköz használatához szükségesek, a Raspberry Pi használata esetén nem relevánsak.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Próbapanelhez való jumperkábelek](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Fejhallgató vagy más, 3,5 mm-es csatlakozóval rendelkező hangszóró, illetve például egy JST-hangszóró:
  * [Mono Enclosed Speaker – 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Legfeljebb 16 GB-os microSD-kártya, valamint egy adapter, amellyel a kártyát a számítógéphez csatlakoztathatod, ha nincs beépített kártyaolvasója. **MEGJEGYZÉS** – a Wio Terminal legfeljebb 16 GB-os SD-kártyákat támogat, nagyobb kapacitásúakat nem.

## Raspberry Pi

A Raspberry Pi eszközök összes kódja Python nyelven íródott. Az összes feladat elvégzéséhez a következőkre lesz szükséged:

### Raspberry Pi-hardver

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 A Pi 2B és újabb változatainak működniük kell a leckék feladataival. Ha közvetlenül a Pi-n szeretnéd futtatni a VS Code-ot, legalább 2 GB RAM-mal rendelkező Pi 4-re lesz szükséged. Ha távolról fogsz csatlakozni a Pi-hez, bármely Pi 2B vagy újabb modell megfelel.
* microSD-kártya (Vásárolhatsz olyan Raspberry Pi-készleteket, amelyek microSD-kártyával érkeznek), valamint egy adapterrel, amellyel a kártyát a számítógéphez csatlakoztathatod, ha nincs beépített kártyaolvasója.
* USB-tápegység (Vásárolhatsz olyan Raspberry Pi 4-készleteket, amelyek tápegységgel érkeznek). Raspberry Pi 4 használata esetén USB-C-tápegységre van szükség, a korábbi eszközökhöz micro-USB-tápegység kell.

### Raspberry Pi-specifikus érzékelők és működtetők

Ezek a Raspberry Pi használatához szükségesek, az Arduino-eszköz használata esetén nem relevánsak.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi kameramodul](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon és hangszóró:

  Az alábbiak egyikét használd (vagy ezekkel egyenértékű eszközt):
  * Bármilyen USB-mikrofon bármilyen USB-hangszóróval, 3,5 mm-es kábellel csatlakoztatható hangszóróval, vagy HDMI-hangkimenet használatával, ha a Raspberry Pi hangszórókkal rendelkező monitorhoz vagy tévéhez van csatlakoztatva
  * Bármilyen beépített mikrofonnal rendelkező USB-headset
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) együtt használva:
    * Fejhallgató vagy más, 3,5 mm-es csatlakozóval rendelkező hangszóró, illetve például egy JST-hangszóró:
    * [Mono Enclosed Speaker – 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-s kihangosító](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove fényérzékelő](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove gomb](https://www.seeedstudio.com/Grove-Button.html)

## Érzékelők és működtetők

A szükséges érzékelők és működtetők többségét az Arduino- és a Raspberry Pi-tanulási útvonal is használja:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Grove páratartalom- és hőmérséklet-érzékelő](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove kapacitív talajnedvesség-érzékelő](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relé](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove repülési időn alapuló távolságérzékelő](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Opcionális hardver

Az automatikus öntözésről szóló leckék relével működnek. Opcionálisan a relét az alább felsorolt hardver segítségével USB-ről táplált vízszivattyúhoz csatlakoztathatod.

* [6 V-os vízszivattyú](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-s csatlakozó](https://www.adafruit.com/product/3628)
* Szilikoncsövek
* Piros és fekete vezetékek
* Kis laposfejű csavarhúzó

## Virtuális hardver

A virtuális hardveres útvonal Pythonban megvalósított szimulátorokat biztosít az érzékelőkhöz és működtetőkhöz. A hardver elérhetőségétől függően futtathatod ezeket a szokásos fejlesztői eszközödön, például Macen vagy PC-n, illetve Raspberry Pi-n is, és csak azokat a hardverelemeket szimulálhatod, amelyekkel nem rendelkezel. Ha például van Raspberry Pi kamerád, de Grove érzékelőid nincsenek, futtathatod a virtuális eszköz kódját a Pi-n, szimulálhatod a Grove érzékelőket, és közben használhatod a fizikai kamerát.

A virtuális hardver a [CounterFit projektet](https://github.com/CounterFit-IoT/CounterFit).

A leckék elvégzéséhez webkamerára, mikrofonra és hangkimenetre, például hangszóróra vagy fejhallgatóra lesz szükséged. Ezek lehetnek beépítettek vagy külsők; úgy kell beállítanod őket, hogy működjenek az operációs rendszereddel, és minden alkalmazás számára elérhetők legyenek.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->