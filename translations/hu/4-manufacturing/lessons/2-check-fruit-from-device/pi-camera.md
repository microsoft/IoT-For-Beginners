# Kép rögzítése – Raspberry Pi

A lecke ezen részében kamerát csatlakoztatsz a Raspberry Pihez, és képeket olvasol be róla.

## Hardver

A Raspberry Pihez kamera szükséges.

Az általad használt kamera egy [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Ezt a kamerát a Raspberry Pihez tervezték, és egy dedikált csatlakozón keresztül kapcsolódik a Pihez.

> 💁 Ez a kamera a [Camera Serial Interface protokollt használja, amelyet a Mobile Industry Processor Interface Alliance fejlesztett ki](https://wikipedia.org/wiki/Camera_Serial_Interface), más néven MIPI-CSI. Ez egy dedikált protokoll képek továbbítására

## A kamera csatlakoztatása

A kamera szalagkábellel csatlakoztatható a Raspberry Pihez.

### Feladat – csatlakoztasd a kamerát

![Egy Raspberry Pi kamera](../../../../../translated_images/hu/pi-camera-module.4278753c31bd6e75.webp)

1. Kapcsold ki a Pi-t.

1. Csatlakoztasd a kamerához a mellékelt szalagkábelt. Ehhez óvatosan húzd meg a tartóban lévő fekete műanyag kapcsot, hogy kissé kiemelkedjen, majd csúsztasd a kábelt a foglalatba úgy, hogy a kék oldala az objektívtől elfelé, a fém érintkezősávok pedig az objektív felé nézzenek. Amikor a kábel teljesen a helyére került, nyomd vissza a fekete műanyag kapcsot.

    A kapocs kinyitását és a kábel behelyezését bemutató animációt a következő dokumentációban találod: [A Raspberry Pi Camera Module üzembe helyezési útmutatója](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![A kamera modulba behelyezett szalagkábel](../../../../../translated_images/hu/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Távolítsd el a Grove Base Hat-et a Pi-ről.

1. Vezesd át a szalagkábelt a Grove Base Hat kamera számára kialakított nyílásán. Ügyelj arra, hogy a kábel kék oldala a következő feliratú analóg portok felé nézzen: **A0**, **A1** stb.

    ![A Grove Base Haten átvezetett szalagkábel](../../../../../translated_images/hu/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Helyezd be a szalagkábelt a Pi kameracsatlakozójába. Ismét húzd fel a fekete műanyag kapcsot, helyezd be a kábelt, majd nyomd vissza a kapcsot. A kábel kék oldala az USB- és Ethernet-portok felé nézzen.

    ![A Pi kameracsatlakozójához kapcsolt szalagkábel](../../../../../translated_images/hu/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Helyezd vissza a Grove Base Hat-et.

## A kamera programozása

Most már programozhatod a Raspberry Pi-t, hogy a kamerát a [PiCamera](https://pypi.org/project/picamera/) Python-könyvtár használatával kezelje.

### Feladat – a régi kameramód engedélyezése

Sajnos a Raspberry Pi OS Bullseye megjelenésével megváltozott az operációs rendszerhez tartozó kamer szoftver, ezért a PiCamera alapértelmezés szerint már nem működik. Készül egy helyettesítő, a PiCamera2, de még nem használható.

Egyelőre bekapcsolhatod a régi kameramódot a Pi-n, hogy a PiCamera működjön. A kamera csatlakozója alapértelmezés szerint szintén le van tiltva, de a régi kamerát kezelő szoftver bekapcsolása automatikusan engedélyezi a csatlakozót.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul.

1. Indítsd el a VS Code-ot közvetlenül a Pi-n, vagy csatlakozz a Remote SSH bővítménnyel.

1. Futtasd a következő parancsokat a terminálban:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Ezzel átkapcsolsz egy beállítást, amely engedélyezi a régi kamerát kezelő szoftvert, majd újraindítod a Pi-t, hogy a módosítás érvénybe lépjen.

1. Várd meg, amíg a Pi újraindul, majd indítsd el ismét a VS Code-ot.

### Feladat – a kamera programozása

Programozd be az eszközt.

1. A terminálban hozz létre egy új mappát a `pi` felhasználó saját könyvtárában, a neve legyen `fruit-quality-detector`. Ebben a mappában hozz létre egy fájlt, amelynek neve `app.py`.

1. Nyisd meg ezt a mappát a VS Code-ban.

1. A kamerával a PiCamera Python-könyvtáron keresztül kommunikálhatsz. Telepítsd a Pip-csomagot a következő paranccsal:

    ```sh
    pip3 install picamera
    ```

1. Add hozzá a következő kódot a `app.py` fájlhoz:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Ez a kód importál néhány szükséges könyvtárat, köztük a `PiCamera` könyvtárat.

1. A kamera inicializálásához add hozzá alább a következő kódot:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Ez a kód létrehoz egy PiCamera objektumot, és 640x480-ra állítja a felbontást. Bár ennél nagyobb felbontások is támogatottak (legfeljebb 3280x2464-ig), a képosztályozó sokkal kisebb képekkel dolgozik (227x227) ezért nincs szükség nagyobb képek rögzítésére és elküldésére.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/hu/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    A kamera elindulása néhány másodpercet vesz igénybe, ezért a `time.sleep(2)`

1. A kép bináris adatként való rögzítéséhez add hozzá alább a következő kódot:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ez a kód létrehoz egy `BytesIO` objektumot a bináris adatok tárolására. A képet a rendszer JPEG-fájlként olvassa be a kamerából, és ebben az objektumban tárolja. Az objektumnak van egy pozíciójelzője, amely nyilvántartja, hogy hol tart az adatokban, így szükség esetén további adatokat lehet a végére írni. Ezért a `image.seek(0)` sor visszaállítja ezt a pozíciót a kezdőpontra, hogy később az összes adat beolvasható legyen.

1. Ez alá add hozzá a következő kódot a kép fájlba mentéséhez:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ez a kód írásra megnyit egy `image.jpg` nevű fájlt, majd beolvassa az összes adatot a `BytesIO` objektumból, és kiírja a fájlba.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Irányítsd a kamerát valamire, és futtasd ezt a kódot.

1. A rendszer rögzít egy képet, és elmenti a jelenlegi mappába `image.jpg` . Ezt a fájlt a VS Code Intézőben találod. A kép megtekintéséhez jelöld ki a fájlt. Ha el kell forgatni, szükség szerint módosítsd a `camera.rotation = 0` sort, majd készíts egy újabb képet.

> 💁 Ezt a kódot megtalálod a [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) mappában.

😀 Sikeresen elkészítetted a kamerát kezelő programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->