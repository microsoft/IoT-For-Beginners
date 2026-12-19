# Pořízení snímku – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT snímač kamery a budete z něj číst obrázky.

## Hardware

Virtuální zařízení IoT bude používat simulovanou kameru, která posílá buď obrázky ze souborů, nebo z webové kamery.

### Přidání kamery do CounterFit

Abyste mohli používat virtuální kameru, musíte ji přidat do aplikace CounterFit.

#### Úkol – přidání kamery do CounterFit

Přidejte kameru do aplikace CounterFit.

1. Vytvořte v počítači novou aplikaci Python ve složce s názvem `fruit-quality-detector` s jediným souborem s názvem `app.py` a virtuálním prostředím Pythonu a přidejte balíčky CounterFit pip.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření a nastavení projektu CounterFit Python v lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Nainstalujte další balíček Pip, který přidá shim CounterFit umožňující komunikaci se snímači kamer jejich simulací pomocí některých funkcí balíčku Pip [Picamera](https://pypi.org/project/picamera/). Instalaci proveďte v terminálu s aktivovaným virtuálním prostředím.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Ujistěte se, že webová aplikace CounterFit běží

1. Vytvořte kameru:

    1. V poli *Vytvořit snímač* na panelu *Snímače* rozbalte pole *Typ snímače* a vyberte možnost *Kamera*.

    1. Nastavte *Název* na `Picamera`

    1. Vyberte tlačítko **Přidat** a vytvořte kameru

    ![Nastavení kamery](../../../../../translated_images/cs/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera se vytvoří a zobrazí se v seznamu snímačů.

    ![Vytvořená kamera](../../../../../translated_images/cs/counterfit-camera.001ec52194c8ee5d.webp)

## Programování kamery

Virtuální zařízení IoT lze nyní naprogramovat tak, aby používalo virtuální kameru.

### Úkol – naprogramování kamery

Naprogramujte zařízení.

1. Ujistěte se, že je aplikace `fruit-quality-detector` otevřená ve VS Code

1. Otevřete soubor `app.py` soubor

1. Přidejte následující kód na začátek souboru `app.py` a připojte aplikaci k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Přidejte následující kód do souboru `app.py` :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Tento kód importuje některé potřebné knihovny, včetně třídy `PiCamera` z knihovny counterfit_shims_picamera .

1. Přidejte pod tento kód následující kód pro inicializaci kamery:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Tento kód vytvoří objekt PiCamera a nastaví rozlišení na 640x480. Přestože jsou podporována vyšší rozlišení, klasifikátor obrázků pracuje s mnohem menšími obrázky (227x227) takže není třeba pořizovat a odesílat větší obrázky.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Přidejte pod tento kód následující kód pro zachycení obrázku jako binárních dat:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Tento kód vytvoří objekt `BytesIO` pro uložení binárních dat. Obrázek se načte z kamery jako soubor JPEG a uloží se do tohoto objektu. Tento objekt má ukazatel pozice, který určuje, kde se v datech nachází, aby bylo možné v případě potřeby zapisovat další data na konec. Řádek `image.seek(0)` proto přesune tuto pozici zpět na začátek, aby bylo možné později přečíst všechna data.

1. Níže přidejte následující kód, který uloží obrázek do souboru:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Tento kód otevře soubor s názvem `image.jpg` pro zápis, poté přečte všechna data z objektu `BytesIO` a zapíše je do souboru.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Nakonfigurujte obrázek, který kamera v CounterFit pořídí. Můžete nastavit *Zdroj* na *Soubor*, a pak nahrát soubor s obrázkem, nebo nastavit *Zdroj* na *WebCam*, a obrázky se budou pořizovat z webové kamery. Po výběru obrázku nebo webové kamery nezapomeňte kliknout na tlačítko **Nastavit** .

    ![CounterFit se souborem nastaveným jako zdroj obrázku a webovou kamerou, jejíž náhled zobrazuje osobu držící banán](../../../../../translated_images/cs/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Obrázek se pořídí a uloží jako soubor `image.jpg` v aktuální složce. Tento soubor uvidíte v průzkumníku VS Code. Výběrem souboru zobrazíte obrázek. Pokud je potřeba obrázek otočit, podle potřeby upravte řádek `camera.rotation = 0` a pořiďte další snímek.

> 💁 Tento kód najdete ve složce [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Program kamery úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->