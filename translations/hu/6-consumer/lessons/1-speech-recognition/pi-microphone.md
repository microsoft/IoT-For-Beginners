# Mikrofon és hangszórók beállítása – Raspberry Pi

A lecke ezen részében mikrofont és hangszórókat csatlakoztatsz a Raspberry Pihez.

## Hardver

A Raspberry Pihez mikrofonra van szükség.

A Pi nem rendelkezik beépített mikrofonnal, ezért külső mikrofont kell csatlakoztatnod. Erre többféle lehetőség van:

* USB-mikrofon
* USB-s fejhallgató mikrofonnal
* USB-s, egybeépített konferenciahangszóró
* USB-s hangadapter és 3,5 mm-es jackcsatlakozós mikrofon
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 A Bluetooth-mikrofonok nem mindegyike támogatott a Raspberry Pi használatával, ezért ha Bluetooth-mikrofonod vagy -headseted van, problémák merülhetnek fel a párosítás vagy a hang rögzítése során.

A Raspberry Pi gépeken 3,5 mm-es fejhallgató-csatlakozó található. Ezen keresztül fejhallgatót, headsetet vagy hangszórót csatlakoztathatsz. Hangszórókat az alábbi módokon is csatlakoztathatsz:

* HDMI-hang monitoron vagy tévén keresztül
* USB-s hangszórók
* USB-s fejhallgató mikrofonnal
* USB-s, egybeépített konferenciahangszóró
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) csatlakoztatott hangszóróval, akár a 3,5 mm-es jackcsatlakozóhoz, akár a JST-porthoz csatlakoztatva

## A mikrofon és a hangszórók csatlakoztatása és beállítása

A mikrofont és a hangszórókat csatlakoztatni és beállítani kell.

### Feladat – a mikrofon csatlakoztatása és beállítása

1. Csatlakoztasd a mikrofont a megfelelő módon. Például csatlakoztasd az egyik USB-porthoz.

1. Ha ReSpeaker 2-Mics Pi HAT-et használsz, eltávolíthatod a Grove Base Hatet, és a helyére illesztheted a ReSpeaker HAT-et.

    ![Raspberry Pi ReSpeaker HAT-tel](../../../../../translated_images/hu/pi-respeaker-hat.f00fabe7dd039a93.webp)

    A lecke későbbi részében szükséged lesz egy Grove gombra, de ez a HAT már tartalmaz egyet, így nincs szükség a Grove Base HAT-re.

    A HAT felszerelése után telepítened kell néhány illesztőprogramot. Lásd a következő útmutatót: [A Seeed első lépések útmutatója](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) az illesztőprogramok telepítésére vonatkozó útmutatásért.

    > ⚠️ Az útmutató a következőt használja: `git` egy tároló klónozásához. Ha nincs telepítve a Pi-re, a következő parancs futtatásával telepítheted: `git` a következő parancs futtatásával telepítheted:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Futtasd a következő parancsot a terminálban, közvetlenül a Pi-n, vagy VS Code-on és távoli SSH-munkameneten keresztül csatlakozva, hogy megjelenítsd a csatlakoztatott mikrofon adatait:

    ```sh
    arecord -l
    ```

    Megjelenik a csatlakoztatott mikrofonok listája. Valahogy így fog kinézni:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Ha csak egy mikrofonod van, csak egy bejegyzésnek kell megjelennie. A mikrofonok beállítása Linuxon bonyolult lehet, ezért a legegyszerűbb, ha csak egy mikrofont használsz, a többit pedig kihúzod.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Feladat – a hangszóró csatlakoztatása és beállítása

1. Csatlakoztasd a hangszórókat a megfelelő módon.

1. Futtasd a következő parancsot a terminálban, közvetlenül a Pi-n, vagy VS Code-on és távoli SSH-munkameneten keresztül csatlakozva, hogy megjelenítsd a csatlakoztatott hangszórók adatait:

    ```sh
    aplay -l
    ```

    Megjelenik a csatlakoztatott hangszórók listája. Valahogy így fog kinézni:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Mindig látni fogod a következőt: `card 0: Headphones` mivel ez a beépített fejhallgató-csatlakozó. Ha további hangszórókat csatlakoztattál, például USB-s hangszórót, az is megjelenik a listában.

1. Ha további hangszórót használsz, nem pedig a beépített fejhallgató-csatlakozóhoz csatlakoztatott hangszórót vagy fejhallgatót, azt alapértelmezettként kell beállítanod. Ehhez futtasd a következő parancsot:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Ez megnyit egy konfigurációs fájlt a következőben: `nano`, egy terminálalapú szövegszerkesztőben. A billentyűzet nyílbillentyűivel görgess lefelé, amíg meg nem találod a következő sort:

    ```output
    defaults.pcm.card 0
    ```

    Módosítsd az értéket erről: `0` arra a kártyaszámra, amelyet használni szeretnél a parancs kimenetében megjelenő listából: `aplay -l`. Például a fenti kimenetben szerepel egy második hangkártya, ennek neve: `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, és az 1-es kártyaszámot használja. Ennek használatához így módosítanám a sort:

    ```output
    defaults.pcm.card 1
    ```

    Állítsd be ezt az értéket a megfelelő kártyaszámra. A billentyűzet nyílbillentyűivel lépj a számhoz, majd szövegszerkesztéskor a megszokott módon töröld ki, és írd be az új számot.

1. Mentsd a módosításokat, és zárd be a fájlt a következő billentyű lenyomásával: `Ctrl+x`. Nyomd meg a következőt: `y` a fájl mentéséhez, majd a következőt: `return` a fájlnév kiválasztásához.

### Feladat – a mikrofon és a hangszóró tesztelése

1. Futtasd a következő parancsot, hogy 5 másodpercnyi hangot rögzíts a mikrofonnal:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    A parancs futása közben adj ki hangot a mikrofonba, például beszélj, énekelj, beatboxolj, játssz hangszeren, vagy csinálj bármit, amihez kedved van.

1. 5 másodperc elteltével a felvétel leáll. A hang lejátszásához futtasd a következő parancsot:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    A hang a hangszórókon keresztül lesz lejátszva. Szükség esetén állítsd be a hangszóró kimeneti hangerejét.

1. Ha a beépített mikrofoncsatlakozó hangerejét vagy a mikrofon erősítését szeretnéd módosítani, használhatod a következő segédprogramot: `alsamixer` segédprogramot. Erről a segédprogramról többet olvashatsz a következő oldalon: [Linux alsamixer man oldala](https://linux.die.net/man/1/alsamixer)

1. Ha hiba történik a hang lejátszásakor, ellenőrizd, hogy melyik kártyát állítottad be a következőként: `defaults.pcm.card` a következő fájlban: `alsa.conf` fájl.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->