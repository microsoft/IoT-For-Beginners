# Kép rögzítése – virtuális IoT-hardver

A lecke ezen részében egy kamerás érzékelőt adsz a virtuális IoT-eszközödhöz, és képeket olvasol be róla.

## Hardver

A virtuális IoT-eszköz egy szimulált kamerát fog használni, amely fájlokból vagy a webkamerádról küld képeket.

### A kamera hozzáadása a CounterFithez

Virtuális kamera használatához hozzá kell adnod egyet a CounterFit alkalmazáshoz.

#### Feladat – kamera hozzáadása a CounterFithez

Add hozzá a kamerát a CounterFit alkalmazáshoz.

1. Hozz létre egy új Python-alkalmazást a számítógépeden egy mappában, amelynek neve `fruit-quality-detector` és egyetlen fájlja, amelynek neve `app.py` legyen, hozz létre benne egy Python virtuális környezetet, és add hozzá a CounterFit pip-csomagokat.

    > ⚠️ Szükség esetén nézd meg [az 1. leckében található útmutatót CounterFit Python-projekt létrehozásáról és beállításáról](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Telepíts egy további Pip-csomagot, amely egy CounterFit shim telepítésével képes kommunikálni a kamerás érzékelőkkel, és szimulálja a [Picamera Pip-csomagot](https://pypi.org/project/picamera/). Ügyelj arra, hogy a telepítést olyan terminálból végezd, amelyben aktiválva van a virtuális környezet.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Győződj meg róla, hogy a CounterFit webalkalmazás fut.

1. Hozz létre egy kamerát:

    1. A *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyisd le az *Érzékelő típusa* mezőt, és válaszd ki a *Kamera*.

    1. Állítsd be a *Név* értékét erre: `Picamera`

    1. Válaszd ki a **Hozzáadás** gombot a kamera létrehozásához.

    ![A kamera beállításai](../../../../../translated_images/hu/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    A kamera létrejön, és megjelenik az érzékelők listájában.

    ![A létrehozott kamera](../../../../../translated_images/hu/counterfit-camera.001ec52194c8ee5d.webp)

## A kamera programozása

Most már beprogramozhatod a virtuális IoT-eszközt a virtuális kamera használatára.

### Feladat – a kamera programozása

Programozd be az eszközt.

1. Győződj meg róla, hogy a `fruit-quality-detector` alkalmazás meg van nyitva a VS Code-ban.

1. Nyisd meg a `app.py` fájlt.

1. Add hozzá a következő kódot a `app.py` elejéhez, hogy az alkalmazás csatlakozzon a CounterFithez:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add hozzá a következő kódot a `app.py` fájlhoz:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Ez a kód néhány szükséges könyvtárat importál, köztük a `PiCamera` osztályt a counterfit_shims_picamera könyvtárból.

1. A kamera inicializálásához add hozzá alább a következő kódot:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Ez a kód létrehoz egy PiCamera objektumot, és 640x480-ra állítja a felbontást. Bár nagyobb felbontások is támogatottak, a képosztályozó sokkal kisebb képekkel dolgozik, például (227x227) méretűekkel, ezért nincs szükség nagyobb képek rögzítésére és elküldésére.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. A kép bináris adatként való rögzítéséhez add hozzá alább a következő kódot:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ez a kód létrehoz egy `BytesIO` objektumot a bináris adatok tárolására. A kamera JPEG-fájlként olvassa be a képet, és ebben az objektumban tárolja. Az objektum egy pozíciójelzővel tartja számon, hogy hol tart az adatokban, így szükség esetén további adatokat lehet a végéhez írni; ezért a `image.seek(0)` sor visszaállítja ezt a pozíciót az elejére, hogy később minden adat beolvasható legyen.

1. Alább add hozzá a következő kódot, amely fájlba menti a képet:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ez a kód írásra megnyit egy fájlt, amelynek neve `image.jpg` majd beolvassa az összes adatot a `BytesIO` objektumból, és a fájlba írja.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Állítsd be, hogy a CounterFitben lévő kamera milyen képet rögzítsen. Beállíthatod a *Forrás* értékét *Fájl*, értékre, majd feltölthetsz egy képfájlt, vagy beállíthatod a *Forrás* értékét *WebCam*, értékre, hogy a képeket a webkameráddal rögzítse. Ügyelj arra, hogy a kép kiválasztása vagy a webkamera beállítása után kattints a **Beállítás** gombra.

    ![A CounterFitben egy fájl van beállítva képforrásként, a webkamera pedig egy banánt tartó személyt mutat az előnézetben.](../../../../../translated_images/hu/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. A kép rögzül, és az aktuális mappába menti a rendszer ezen a néven: `image.jpg` . Ezt a fájlt a VS Code Intézőben találod. Válaszd ki a fájlt a kép megtekintéséhez. Ha el kell forgatni, szükség szerint módosítsd a `camera.rotation = 0` sort, majd készíts egy újabb képet.

> 💁 Ezt a kódot megtalálod a [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) mappában.

😀 Sikeresen elkészítetted a kamerát vezérlő programot!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->