# Pořízení snímku – Raspberry Pi

V této části lekce přidáte k Raspberry Pi senzor fotoaparátu a budete z něj načítat snímky.

## Hardware

Raspberry Pi potřebuje fotoaparát.

Fotoaparát, který budete používat, je [modul fotoaparátu Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/). Tento fotoaparát je určen pro Raspberry Pi a připojuje se pomocí vyhrazeného konektoru na Pi.

> 💁 Tento fotoaparát používá [Camera Serial Interface, protokol od Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), známý jako MIPI-CSI. Jde o vyhrazený protokol pro přenos snímků

## Připojení fotoaparátu

Fotoaparát lze k Raspberry Pi připojit pomocí plochého kabelu.

### Úkol – připojte fotoaparát

![Fotoaparát Raspberry Pi](../../../../../translated_images/cs/pi-camera-module.4278753c31bd6e75.webp)

1. Vypněte Pi.

1. Připojte k fotoaparátu plochý kabel, který je jeho součástí. Jemně zatáhněte za černou plastovou západku v držáku, aby se trochu vysunula, a potom zasuňte kabel do konektoru tak, aby modrá strana směřovala od objektivu a kovové kontakty k objektivu. Až bude kabel zcela zasunutý, zatlačte černou plastovou západku zpět na místo.

    Animaci znázorňující otevření západky a zasunutí kabelu najdete v dokumentaci [Začínáme s modulem fotoaparátu Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Plochý kabel zasunutý do modulu fotoaparátu](../../../../../translated_images/cs/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Sejměte z Pi desku Grove Base Hat.

1. Protáhněte plochý kabel otvorem pro fotoaparát v desce Grove Base Hat. Ujistěte se, že modrá strana kabelu směřuje k analogovým portům označeným **A0**, **A1** atd.

    ![Plochý kabel protažený deskou Grove Base Hat](../../../../../translated_images/cs/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Zasuňte plochý kabel do portu fotoaparátu na Pi. Znovu vytáhněte černou plastovou západku, zasuňte kabel a zatlačte západku zpět na místo. Modrá strana kabelu by měla směřovat k portům USB a Ethernet.

    ![Plochý kabel připojený ke konektoru fotoaparátu na Pi](../../../../../translated_images/cs/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Nasaďte zpět desku Grove Base Hat

## Programování fotoaparátu

Raspberry Pi lze nyní naprogramovat tak, aby používalo fotoaparát, pomocí knihovny [PiCamera](https://pypi.org/project/picamera/) pro Python.

### Úkol – povolte režim staršího fotoaparátu

Bohužel se s vydáním systému Raspberry Pi OS Bullseye změnil software fotoaparátu dodávaný s operačním systémem, takže PiCamera ve výchozím nastavení přestala fungovat. Připravuje se náhrada s názvem PiCamera2, ale zatím není připravena k použití.

Prozatím můžete na svém Pi nastavit režim staršího fotoaparátu, aby PiCamera fungovala. Konektor fotoaparátu je také ve výchozím nastavení zakázán, ale zapnutí softwaru staršího fotoaparátu jej automaticky povolí.

1. Zapněte Pi a počkejte, než se spustí.

1. Spusťte VS Code přímo na Pi nebo se připojte pomocí rozšíření Remote SSH.

1. V terminálu spusťte následující příkazy:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Tím se přepne nastavení, které povolí software staršího fotoaparátu, a poté se Pi restartuje, aby se změna nastavení projevila.

1. Počkejte, až se Pi restartuje, a znovu spusťte VS Code.

### Úkol – naprogramujte fotoaparát

Naprogramujte zařízení.

1. V terminálu vytvořte novou složku v `pi` domovském adresáři uživatele s názvem `fruit-quality-detector`. V této složce vytvořte soubor s názvem `app.py`.

1. Otevřete tuto složku ve VS Code.

1. K práci s fotoaparátem můžete použít knihovnu PiCamera pro Python. Nainstalujte její balíček Pip pomocí následujícího příkazu:

    ```sh
    pip3 install picamera
    ```

1. Přidejte do svého souboru `app.py` následující kód:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Tento kód importuje některé potřebné knihovny, včetně `PiCamera` knihovny.

1. Níže přidejte následující kód, který inicializuje fotoaparát:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Tento kód vytvoří objekt PiCamera a nastaví rozlišení na 640x480. Podporována jsou sice i vyšší rozlišení (až do 3280x2464), ale klasifikátor obrázků pracuje s mnohem menšími obrázky (227x227) není tedy třeba pořizovat a odesílat větší obrázky.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/cs/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Spuštění fotoaparátu trvá několik sekund, proto `time.sleep(2)`

1. Níže přidejte následující kód, který pořídí snímek jako binární data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Tento kód vytvoří objekt `BytesIO` pro ukládání binárních dat. Snímek se z fotoaparátu načte jako soubor JPEG a uloží do tohoto objektu. Objekt obsahuje ukazatel pozice, který určuje, kde se v datech nachází, aby bylo možné v případě potřeby zapisovat další data na konec. Proto `image.seek(0)` řádek přesune tuto pozici zpět na začátek, aby bylo možné později načíst všechna data.

1. Níže přidejte následující kód, který uloží snímek do souboru:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Tento kód otevře soubor s názvem `image.jpg` pro zápis, poté načte všechna data z objektu `BytesIO` a zapíše je do souboru.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Namiřte fotoaparát na nějaký předmět a spusťte tento kód.

1. Pořídí se snímek a uloží se jako `image.jpg` v aktuální složce. Tento soubor uvidíte v průzkumníku VS Code. Kliknutím na soubor zobrazíte snímek. Pokud je třeba jej otočit, podle potřeby upravte `camera.rotation = 0` řádek a pořiďte další snímek.

> 💁 Tento kód najdete ve složce [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Program pro fotoaparát funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->