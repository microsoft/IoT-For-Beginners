# GPS-adatok beolvasása – Virtuális IoT-hardver

A lecke ezen részében GPS-érzékelőt adsz hozzá a virtuális IoT-eszközödhöz, és értékeket olvasol ki belőle.

## Virtuális hardver

A virtuális IoT-eszköz egy szimulált GPS-érzékelőt fog használni, amely UART-on keresztül, egy soros porton érhető el.

A fizikai GPS-érzékelő antennája fogja a GPS-műholdak rádióhullámait, majd GPS-adatokká alakítja a GPS-jeleket. A virtuális változat ezt úgy szimulálja, hogy lehetővé teszi a földrajzi szélesség és hosszúság beállítását, nyers NMEA-mondatok küldését vagy egy több helyszínt tartalmazó GPX-fájl feltöltését, amelyek egymás után adhatók vissza.

> 🎓 Az NMEA-mondatokkal a lecke későbbi részében foglalkozunk

### Az érzékelő hozzáadása a CounterFithez

Virtuális GPS-érzékelő használatához hozzá kell adnod egyet a CounterFit alkalmazáshoz

#### Feladat – az érzékelő hozzáadása a CounterFithez

Add hozzá a GPS-érzékelőt a CounterFit alkalmazáshoz.

1. Hozz létre egy új Python-alkalmazást a számítógépeden egy ilyen nevű mappában: `gps-sensor` egyetlen ilyen nevű fájllal: `app.py` és egy Python virtuális környezettel, majd add hozzá a CounterFit pip-csomagokat.

    > ⚠️ Ha szükséges, hivatkozhatsz a következőre: [az 1. leckében található útmutató a CounterFit Python-projekt létrehozásához és beállításához](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Telepíts egy további Pip-csomagot a CounterFit-shim telepítéséhez, amely soros kapcsolaton keresztül képes kommunikálni az UART-alapú érzékelőkkel. Ügyelj rá, hogy ezt olyan terminálból telepítsd, amelyben aktiválva van a virtuális környezet.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Győződj meg róla, hogy a CounterFit webalkalmazás fut

1. Hozz létre egy GPS-érzékelőt:

    1. A *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyisd le az *Érzékelő típusa* mezőt, és válaszd ki a *UART GPS*.

    1. Hagyd a *Port* értékét */dev/ttyAMA0*

    1. Válaszd ki a **Hozzáadás** gombot a GPS-érzékelő létrehozásához a következő porton: `/dev/ttyAMA0`

    ![A GPS-érzékelő beállításai](../../../../../translated_images/hu/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    A GPS-érzékelő létrejön, és megjelenik az érzékelők listájában.

    ![A létrehozott GPS-érzékelő](../../../../../translated_images/hu/counterfit-gps-sensor.3fbb15af0a536756.webp)

## A GPS-érzékelő programozása

A virtuális IoT-eszköz most már programozható a virtuális GPS-érzékelő használatára.

### Feladat – a GPS-érzékelő programozása

Programozd be a GPS-érzékelő alkalmazását.

1. Győződj meg róla, hogy a `gps-sensor` alkalmazás meg van nyitva a VS Code-ban

1. Nyisd meg a `app.py` fájlt

1. Add hozzá a következő kódot a `app.py` tetejéhez, hogy az alkalmazás csatlakozzon a CounterFithez:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add hozzá az alábbi kódot, hogy importáld a szükséges könyvtárakat, köztük a CounterFit soros portjához tartozó könyvtárat:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Ez a kód importálja a `serial` modult a következő `counterfit_shims_serial` Pip-csomagból. Ezután csatlakozik a `/dev/ttyAMA0` soros porthoz – ez annak a soros portnak a címe, amelyet a virtuális GPS-érzékelő az UART-portjához használ.

1. Add hozzá az alábbi kódot, hogy adatokat olvass be a soros portról, és kiírd az értékeket a konzolra:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    A kód egy `print_gps_data` nevű függvényt definiál, amely kiírja a konzolra a neki átadott sort.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Futtasd ezt a kódot egy másik terminálból, mint amelyikben a CounterFit alkalmazás fut, hogy a CounterFit alkalmazás továbbra is működjön.

1. A CounterFit alkalmazásban módosítsd a GPS-érzékelő értékét. Ezt az alábbi módok egyikén teheted meg:

    * Állítsd be a **Forrás** értékét `Lat/Lon`, majd adj meg pontos földrajzi szélességet és hosszúságot, valamint a GPS-helymeghatározáshoz használt műholdak számát. Ez az érték csak egyszer lesz elküldve, ezért jelöld be az **Ismétlés** jelölőnégyzetet, ha azt szeretnéd, hogy az adatok másodpercenként ismétlődjenek.

      ![GPS-érzékelő kiválasztott földrajzi szélességgel és hosszúsággal](../../../../../translated_images/hu/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Állítsd be a **Forrás** értékét `NMEA` értékre, majd adj hozzá NMEA-mondatokat a szövegmezőben. Az összes érték elküldésre kerül, az új GGA-mondatok előtt 1 másodperces késleltetéssel (helymeghatározási) mondat olvasható be.

      ![GPS-érzékelő beállított NMEA-mondatokkal](../../../../../translated_images/hu/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Az ilyen mondatok előállításához használhatsz például egy olyan eszközt, mint a [nmeagen.org](https://www.nmeagen.org) amelyen térképre rajzolva hozhatod létre őket. Ezek az értékek csak egyszer lesznek elküldve, ezért jelöld be az **Ismétlés** jelölőnégyzetet, hogy az adatok elküldésük után egy másodperccel ismétlődjenek.

    * Állítsd be a **Forrás** értékét GPX-fájlra, majd tölts fel egy nyomvonal-helyszíneket tartalmazó GPX-fájlt. GPX-fájlokat számos népszerű térképészeti és túrázási webhelyről tölthetsz le, például innen: [AllTrails](https://www.alltrails.com/). Ezek a fájlok egy útvonal több GPS-helyszínét tartalmazzák, a GPS-érzékelő pedig másodpercenként visszaadja a következő helyszínt.

      ![GPS-érzékelő beállított GPX-fájllal](../../../../../translated_images/hu/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Ezek az értékek csak egyszer lesznek elküldve, ezért jelöld be az **Ismétlés** jelölőnégyzetet, hogy az adatok elküldésük után egy másodperccel ismétlődjenek.

    A GPS-beállítások megadása után válaszd ki a **Beállítás** gombot, hogy érvényesítsd ezeket az értékeket az érzékelőn.

1. A GPS-érzékelő nyers kimenetét fogod látni, valahogy így:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) mappa.

😀 Sikeresen megírtad a GPS-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->