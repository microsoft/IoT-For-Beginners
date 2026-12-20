# Zachytenie obrázka – virtuálny hardvér IoT

V tejto časti lekcie pridáte do svojho virtuálneho zariadenia IoT snímač kamery a budete z neho čítať obrázky.

## Hardvér

Virtuálne zariadenie IoT bude používať simulovanú kameru, ktorá odosiela obrázky zo súborov alebo z webovej kamery.

### Pridanie kamery do CounterFit

Ak chcete použiť virtuálnu kameru, musíte ju pridať do aplikácie CounterFit.

#### Úloha – pridanie kamery do CounterFit

Pridajte kameru do aplikácie CounterFit.

1. Vytvorte v počítači novú aplikáciu Python v priečinku s názvom `fruit-quality-detector` s jediným súborom s názvom `app.py` a virtuálnym prostredím Pythonu a pridajte balíky Pip CounterFit.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie a nastavenie projektu CounterFit v Pythone v lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Nainštalujte ďalší balík Pip, ktorý nainštaluje shim CounterFit schopný komunikovať so snímačmi kamery simuláciou niektorých funkcií balíka [balíka Pip Picamera](https://pypi.org/project/picamera/). Nezabudnite ho nainštalovať v termináli s aktivovaným virtuálnym prostredím.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Skontrolujte, či je webová aplikácia CounterFit spustená.

1. Vytvorte kameru:

    1. V poli *Vytvoriť snímač* na paneli *Snímače* , rozbaľte pole *Typ snímača* a vyberte možnosť *Kamera*.

    1. Nastavte *Názov* na `Picamera`

    1. Vyberte tlačidlo **Pridať** na vytvorenie kamery.

    ![Nastavenia kamery](../../../../../translated_images/sk/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera sa vytvorí a zobrazí v zozname snímačov.

    ![Vytvorená kamera](../../../../../translated_images/sk/counterfit-camera.001ec52194c8ee5d.webp)

## Programovanie kamery

Virtuálne zariadenie IoT teraz môžete naprogramovať tak, aby používalo virtuálnu kameru.

### Úloha – naprogramovanie kamery

Naprogramujte zariadenie.

1. Skontrolujte, či je aplikácia `fruit-quality-detector` otvorená vo VS Code.

1. Otvorte `app.py` súbor.

1. Pridajte nasledujúci kód na začiatok súboru `app.py` na pripojenie aplikácie k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pridajte nasledujúci kód do svojho `app.py` súboru:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Tento kód importuje niektoré potrebné knižnice vrátane `PiCamera` triedy z knižnice counterfit_shims_picamera knižnice.

1. Pridajte pod tento kód nasledujúci kód na inicializáciu kamery:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Tento kód vytvorí objekt PiCamera a nastaví rozlíšenie na 640 × 480. Hoci sú podporované aj vyššie rozlíšenia, klasifikátor obrázkov pracuje s oveľa menšími obrázkami (227 × 227) preto nie je potrebné snímať a odosielať väčšie obrázky.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Pridajte pod tento kód nasledujúci kód na zachytenie obrázka v binárnej podobe:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Tento kód vytvorí objekt `BytesIO` na uloženie binárnych údajov. Obrázok sa z kamery načíta ako súbor JPEG a uloží sa do tohto objektu. Objekt obsahuje ukazovateľ aktuálnej pozície v údajoch, aby bolo možné v prípade potreby zapisovať ďalšie údaje na koniec. Preto riadok `image.seek(0)` vráti túto pozíciu na začiatok, aby bolo možné neskôr načítať všetky údaje.

1. Nižšie pridajte nasledujúci kód na uloženie obrázka do súboru:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Tento kód otvorí súbor s názvom `image.jpg` na zápis a potom načíta všetky údaje z objektu `BytesIO` a zapíše ich do súboru.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Nakonfigurujte obrázok, ktorý má kamera v CounterFit zachytiť. Môžete nastaviť *Zdroj* na *Súbor*, a potom nahrať súbor s obrázkom, alebo nastaviť *Zdroj* na *Webkamera*, a obrázky sa budú snímať z vašej webovej kamery. Nezabudnite kliknúť na tlačidlo **Nastaviť** po výbere obrázka alebo webovej kamery.

    ![CounterFit so súborom nastaveným ako zdroj obrázka a webovou kamerou, v ktorej náhľade osoba drží banán](../../../../../translated_images/sk/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Obrázok sa zachytí a uloží ako `image.jpg` v aktuálnom priečinku. Tento súbor uvidíte v Prieskumníkovi VS Code. Vyberte súbor a zobrazte obrázok. Ak ho treba otočiť, podľa potreby upravte `camera.rotation = 0` riadok a nasnímajte ďalší obrázok.

> 💁 Tento kód nájdete v priečinku [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Program kamery funguje správne!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->