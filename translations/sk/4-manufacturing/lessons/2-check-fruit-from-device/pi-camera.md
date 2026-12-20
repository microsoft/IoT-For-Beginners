# Zachytenie obrázka – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi kamerový snímač a načítate z neho obrázky.

## Hardvér

Raspberry Pi potrebuje kameru.

Použijete kameru [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Táto kamera je navrhnutá na používanie s Raspberry Pi a pripája sa cez vyhradený konektor na doske Pi.

> 💁 Táto kamera používa [Camera Serial Interface, protokol aliancie Mobile Industry Processor Interface](https://wikipedia.org/wiki/Camera_Serial_Interface), známy ako MIPI-CSI. Ide o vyhradený protokol na odosielanie obrázkov

## Pripojenie kamery

Kameru možno pripojiť k Raspberry Pi pomocou plochého kábla.

### Úloha – pripojenie kamery

![Kamera Raspberry Pi](../../../../../translated_images/sk/pi-camera-module.4278753c31bd6e75.webp)

1. Vypnite Raspberry Pi.

1. Pripojte plochý kábel dodaný s kamerou ku kamere. Jemne potiahnite čiernu plastovú západku v držiaku, aby sa trochu vysunula, a potom zasuňte kábel do konektora modrou stranou smerom od objektívu a kovovými kontaktmi smerom k objektívu. Keď bude kábel úplne zasunutý, zatlačte čiernu plastovú západku späť na miesto.

    Animáciu, ktorá ukazuje, ako otvoriť západku a zasunúť kábel, nájdete v dokumentácii [Začíname s modulom kamery Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Plochý kábel zasunutý do modulu kamery](../../../../../translated_images/sk/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Odpojte z Raspberry Pi dosku Grove Base Hat.

1. Prevlečte plochý kábel cez otvor na kameru v doske Grove Base Hat. Modrá strana kábla musí smerovať k analógovým portom označeným **A0**, **A1** a podobne.

    ![Plochý kábel prevlečený cez dosku Grove Base Hat](../../../../../translated_images/sk/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Zasuňte plochý kábel do portu kamery na Raspberry Pi. Znova nadvihnite čiernu plastovú západku, zasuňte kábel a potom západku zatlačte späť. Modrá strana kábla má smerovať k portom USB a Ethernet.

    ![Plochý kábel pripojený ku konektoru kamery na Raspberry Pi](../../../../../translated_images/sk/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Znova nasaďte dosku Grove Base Hat

## Programovanie kamery

Raspberry Pi teraz možno naprogramovať tak, aby používalo kameru, pomocou knižnice [PiCamera](https://pypi.org/project/picamera/) pre Python.

### Úloha – zapnutie režimu staršej kamery

Žiaľ, s vydaním systému Raspberry Pi OS Bullseye sa zmenil kamerový softvér dodávaný so systémom, takže PiCamera už v predvolenom nastavení nefunguje. Pripravuje sa náhrada s názvom PiCamera2, ale zatiaľ nie je pripravená na používanie.

Zatiaľ môžete Raspberry Pi prepnúť do režimu staršej kamery, aby PiCamera fungovala. Konektor kamery je tiež v predvolenom nastavení vypnutý, ale zapnutím softvéru staršej kamery sa konektor automaticky aktivuje.

1. Zapnite Raspberry Pi a počkajte, kým sa spustí.

1. Spustite VS Code priamo na Raspberry Pi alebo sa pripojte pomocou rozšírenia Remote SSH.

1. V termináli spustite nasledujúce príkazy:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Týmto sa zapne nastavenie staršieho kamerového softvéru a potom sa Raspberry Pi reštartuje, aby sa zmena prejavila.

1. Počkajte, kým sa Raspberry Pi reštartuje, a potom znova spustite VS Code.

### Úloha – programovanie kamery

Naprogramujte zariadenie.

1. V termináli vytvorte nový priečinok v `pi` domovskom priečinku používateľa s názvom `fruit-quality-detector`. V tomto priečinku vytvorte súbor s názvom `app.py`.

1. Otvorte tento priečinok vo VS Code.

1. Na prácu s kamerou môžete použiť knižnicu PiCamera pre Python. Nainštalujte balík Pip pomocou nasledujúceho príkazu:

    ```sh
    pip3 install picamera
    ```

1. Do svojho súboru `app.py` pridajte nasledujúci kód:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Tento kód importuje niekoľko potrebných knižníc vrátane knižnice `PiCamera` .

1. Nižšie pridajte nasledujúci kód na inicializáciu kamery:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Tento kód vytvorí objekt PiCamera a nastaví rozlíšenie na 640 × 480. Podporované sú aj vyššie rozlíšenia (až do 3280 × 2464), obrazový klasifikátor však pracuje s oveľa menšími obrázkami (227 × 227) , takže nie je potrebné zachytávať a odosielať väčšie obrázky.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/sk/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Spustenie kamery trvá niekoľko sekúnd, preto `time.sleep(2)`

1. Nižšie pridajte nasledujúci kód na zachytenie obrázka v binárnej podobe:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Tento kód vytvorí objekt `BytesIO` na uloženie binárnych údajov. Obrázok sa načíta z kamery ako súbor JPEG a uloží sa do tohto objektu. Objekt obsahuje ukazovateľ pozície, ktorý určuje, kde sa práve nachádzate v údajoch, aby sa v prípade potreby dali na koniec zapísať ďalšie údaje. Riadok `image.seek(0)` nastaví túto pozíciu späť na začiatok, aby bolo možné neskôr načítať všetky údaje.

1. Nižšie pridajte nasledujúci kód na uloženie obrázka do súboru:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Tento kód otvorí súbor s názvom `image.jpg` na zápis a potom načíta všetky údaje z objektu `BytesIO` a zapíše ich do súboru.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Namierte kameru na nejaký objekt a spustite tento kód.

1. Zachytí sa obrázok a uloží sa ako `image.jpg` do aktuálneho priečinka. Tento súbor uvidíte v prehliadači VS Code. Kliknutím naň zobrazíte obrázok. Ak ho treba otočiť, podľa potreby upravte riadok `camera.rotation = 0` a urobte ďalšiu fotografiu.

> 💁 Tento kód nájdete v priečinku [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Program kamery funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->