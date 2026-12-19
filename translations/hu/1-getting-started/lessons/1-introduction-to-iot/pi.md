# Raspberry Pi

A [Raspberry Pi](https://raspberrypi.org) egylapkás számítógép. Érzékelőket és működtetőelemeket sokféle eszköz és ökoszisztéma használatával csatlakoztathat hozzá; ezekhez a leckékhez egy [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)nevű hardveres ökoszisztémát használunk. A Raspberry Pi programozása, valamint a Grove érzékelőinek elérése Python használatával történik.

![Egy Raspberry Pi 4](../../../../../translated_images/hu/raspberry-pi-4.fd4590d308c3d456.webp)

## Beállítás

Ha Raspberry Pi-t használsz IoT-hardverként, két lehetőséged van: végigveheted ezeket a leckéket, és közvetlenül a Pi-n írhatod meg a kódot, vagy távolról csatlakozhatsz egy „fej nélküli” Pi-hez, és a számítógépedről programozhatod.

Mielőtt elkezdenéd, a Grove Base Hat-et is csatlakoztatnod kell a Pi-hez.

### Feladat – beállítás

Szereld fel a Grove Base Hat-et a Pi-re, és konfiguráld a Pi-t

1. Csatlakoztasd a Grove Base Hat-et a Pi-hez. A Hat aljzata a Pi összes GPIO-tüskéje fölé illeszkedik; csúsztasd végig a tüskéken, amíg stabilan nem ül az alaplapon. A Pi fölött helyezkedik el, és eltakarja azt.

    ![A Grove Hat felszerelése](../../../../../images/pi-grove-hat-fitting.gif)

1. Döntsd el, hogyan szeretnéd programozni a Pi-t, majd ugorj az alábbi megfelelő szakaszra:

    * [Közvetlen munka a Pi-n](#work-directly-on-your-pi)
    * [Távoli hozzáférés a Pi programozásához](#remote-access-to-code-the-pi)

### Közvetlen munka a Pi-n

Ha közvetlenül a Pi-n szeretnél dolgozni, használhatod a Raspberry Pi OS asztali verzióját, és telepítheted az összes szükséges eszközt.

#### Feladat – közvetlen munka a Pi-n

Állítsd be a Pi-t fejlesztéshez.

1. Kövesd a [Raspberry Pi beállítási útmutató](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) utasításait a Pi beállításához, és csatlakoztass hozzá billentyűzetet,/egeret/és monitort, csatlakoztasd Wi-Fi- vagy Ethernet-hálózathoz, majd frissítsd a szoftvert.

A Pi Grove érzékelőkkel és működtetőelemekkel való programozásához telepítened kell egy szerkesztőt, amellyel megírhatod az eszköz kódját, valamint a Grove hardverrel együttműködő különféle könyvtárakat és eszközöket.

1. Miután a Pi újraindult, indítsd el a Terminált a felső menüsor **Terminál** ikonjára kattintva, vagy válaszd a *Menü –> Kellékek –> Terminál*

1. Futtasd a következő parancsot, hogy meggyőződj róla: az operációs rendszer és a telepített szoftverek naprakészek:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Futtasd a következő parancsokat a Grove hardverhez szükséges összes könyvtár telepítéséhez:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Először a Git és a Python-csomagok telepítésére szolgáló Pip települ.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Indítsd újra a Pi-t a menüből, vagy futtasd a következő parancsot a Terminálban:

    ```sh
    sudo reboot
    ```

1. Miután a Pi újraindult, indítsd újra a Terminált, és futtasd a következő parancsot a [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) telepítéséhez. Ezt a szerkesztőt fogod használni az eszköz Python-kódjának megírásához.

    ```sh
    sudo apt install code
    ```

    A telepítés után a VS Code elérhető lesz a felső menüből.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Telepítsd a Pylance-t. Ez a VS Code-bővítmény Python-nyelvi támogatást biztosít. A bővítmény VS Code-ba történő telepítésével kapcsolatos útmutatásért lásd a [Pylance-bővítmény dokumentációját](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) című leírást.

### Távoli hozzáférés a Pi programozásához

Ahelyett, hogy közvetlenül a Pi-n programoznál, futtathatod „fej nélküli” módban, azaz billentyűzet és/egér/és monitor nélkül, a konfigurálását és programozását pedig a számítógépedről végezheted a Visual Studio Code használatával.

#### A Pi OS beállítása

A távoli programozáshoz telepíteni kell a Pi OS-t egy SD-kártyára.

##### Feladat – a Pi OS beállítása

Állítsd be a fej nélküli Pi OS-t.

1. Töltsd le a **Raspberry Pi Imager** alkalmazást a [Raspberry Pi OS szoftveroldaláról](https://www.raspberrypi.org/software/) és telepítsd

1. Helyezz egy SD-kártyát a számítógépbe; szükség esetén használj adaptert

1. Indítsd el a Raspberry Pi Imager alkalmazást

1. A Raspberry Pi Imagerben válaszd ki a **CHOOSE OS** gombot, majd válaszd a *Raspberry Pi OS (Other)*, lehetőséget, majd a *Raspberry Pi OS Lite (32-bit)*

    ![A Raspberry Pi Imager, a Raspberry Pi OS Lite kiválasztásával](../../../../../translated_images/hu/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 A Raspberry Pi OS Lite a Raspberry Pi OS olyan verziója, amely nem tartalmaz asztali felületet vagy grafikus felületű eszközöket. Ezekre nincs szükség a fej nélküli Pi használatához, és nélkülük kisebb lesz a telepítés, valamint gyorsabb az indítás.

1. Válaszd ki a **CHOOSE STORAGE** gombot, majd válaszd ki az SD-kártyádat

1. Indítsd el a **Advanced Options** beállításait a `Ctrl+Shift+X`megnyomásával. Ezekkel a beállításokkal előre konfigurálhatod a Raspberry Pi OS-t, mielőtt az SD-kártyára írnád.

    1. Jelöld be az **Enable SSH** jelölőnégyzetet, és állíts be jelszót a `pi` felhasználóhoz. Ezt a jelszót fogod használni, amikor később bejelentkezel a Pi-re.

    1. Ha Wi-Fi-n keresztül tervezel csatlakozni a Pi-hez, jelöld be a **Configure WiFi** jelölőnégyzetet, add meg a Wi-Fi SSID-jét és jelszavát, valamint válaszd ki a Wi-Fi-országot. Erre nincs szükség, ha Ethernet-kábelt használsz. Ügyelj arra, hogy ugyanahhoz a hálózathoz csatlakozz, mint a számítógéped.

    1. Jelöld be a **Set locale settings** jelölőnégyzetet, majd állítsd be az országot és az időzónát

    1. Válaszd ki a **SAVE** gombot

1. Válaszd ki a **WRITE** gombot az operációs rendszer SD-kártyára írásához. Ha macOS-t használsz, a jelszavad megadására kérnek, mert a lemezképeket kiíró eszköznek emelt jogosultságra van szüksége.

Az operációs rendszer felkerül az SD-kártyára, majd a folyamat végén az operációs rendszer kiadja a kártyát, és értesítést kapsz. Vedd ki az SD-kártyát a számítógépből, helyezd be a Pi-be, kapcsold be a Pi-t, és várj körülbelül 2 percet, amíg teljesen elindul.

#### Csatlakozás a Pi-hez

A következő lépés a Pi távoli elérése. Ehhez használhatod a `ssh`programot, amely macOS-en, Linuxon és a Windows újabb verzióin is elérhető.

##### Feladat – csatlakozás a Pi-hez

Érd el távolról a Pi-t.

1. Indíts el egy Terminált vagy Parancssort, és írd be a következő parancsot a Pi-hez való csatlakozáshoz:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Ha a Windows egy régebbi, a `ssh` programot nem tartalmazó verzióját használod, igénybe veheted az OpenSSH-t. A telepítési útmutatót az [OpenSSH telepítési dokumentációjában](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. kell megtalálnod. Ekkor csatlakoznod kell a Pi-hez, és a jelszavadat fogja kérni.

    A hálózaton lévő számítógépek `<hostname>.local` használatával történő megtalálása viszonylag új funkció a Linuxban és a Windowsban. Ha Linuxot vagy Windowst használsz, és olyan hibaüzenetet kapsz, amely szerint a gazdagépnév nem található, további szoftvert kell telepítened a ZeroConf-hálózatkezelés engedélyezéséhez; ezt a technológiát (az Apple Bonjour néven is említi):

    1. Linuxon az Avahi telepítéséhez futtasd a következő parancsot:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windowson a ZeroConf engedélyezésének legegyszerűbb módja a következő telepítése: [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Telepítheted a [iTunes for Windows](https://www.apple.com/itunes/download/) alkalmazást is, hogy az eszköz újabb verzióját szerezd be (amely önállóan nem érhető el).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Add meg a Raspberry Pi Imager Advanced Options beállításaiban megadott jelszót

#### Szoftverek konfigurálása a Pi-n

Miután csatlakoztál a Pi-hez, ellenőrizned kell, hogy az operációs rendszer naprakész-e, és telepítened kell a Grove hardverrel együttműködő különféle könyvtárakat és eszközöket.

##### Feladat – szoftverek konfigurálása a Pi-n

Konfiguráld a Pi-n telepített szoftvereket, és telepítsd a Grove-könyvtárakat.

1. A `ssh` munkamenetből futtasd a következő parancsot a Pi frissítéséhez, majd újraindításához:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    A Pi frissül és újraindul. Az `ssh` munkamenet a Pi újraindulásakor véget ér, ezért várj körülbelül 30 másodpercet, majd csatlakozz újra.

1. Az újracsatlakozás után a `ssh` munkamenetből futtasd a következő parancsokat a Grove hardverhez szükséges összes könyvtár telepítéséhez:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Először a Git és a Python-csomagok telepítésére szolgáló Pip települ.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Indítsd újra a Pi-t a következő parancs futtatásával:

    ```sh
    sudo reboot
    ```

    A `ssh` munkamenet a Pi újraindulásakor véget ér. Nem kell újracsatlakoznod.

#### A VS Code konfigurálása távoli hozzáféréshez

A Pi konfigurálása után csatlakozhatsz hozzá a Visual Studio Code (VS Code) programmal a számítógépedről. Ez egy ingyenes fejlesztői szövegszerkesztő, amellyel az eszköz Python-kódját fogod megírni.

##### Feladat – a VS Code konfigurálása távoli hozzáféréshez

Telepítsd a szükséges szoftvert, és csatlakozz távolról a Pi-hez.

1. Telepítsd a VS Code-ot a számítógépedre a [VS Code dokumentációjában](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. szereplő utasításokat követve [Kövesd a VS Code Remote Development using SSH dokumentációjában](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) szereplő utasításokat a szükséges összetevők telepítéséhez

1. Az utasításokat követve csatlakoztasd a VS Code-ot a Pi-hez

1. A csatlakozás után kövesd a [bővítmények kezelésére vonatkozó](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) utasításokat a [Pylance-bővítmény](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi-re történő távoli telepítéséhez

## Helló, világ

Új programozási nyelv vagy technológia megismerésének hagyományos kezdőlépése egy „Helló, világ” alkalmazás létrehozása: egy kis alkalmazásé, amely például a következő szöveget írja ki `"Hello World"` annak bemutatására, hogy minden eszköz megfelelően van konfigurálva.

A Pi-hez készített Helló, világ alkalmazással ellenőrizheted, hogy a Python és a Visual Studio Code telepítése megfelelő-e.

Ez az alkalmazás egy `nightlight`nevű mappában lesz, és a feladat későbbi részeiben más kóddal újra felhasználjuk az éjjeli lámpa alkalmazás elkészítéséhez.

### Feladat – helló, világ

Készítsd el a Helló, világ alkalmazást.

1. Indítsd el a VS Code-ot közvetlenül a Pi-n, vagy a számítógépeden úgy, hogy a Remote SSH bővítmény használatával csatlakozol a Pi-hez

1. A VS Code-terminál megnyitásához válaszd a *Terminál –> Új terminál lehetőséget, vagy nyomd meg a `` CTRL+` ``. `pi` felhasználó saját könyvtárában.

1. Futtasd a következő parancsokat egy könyvtár létrehozásához a kódod számára, majd hozz létre egy Python-fájlt ezzel a névvel: `app.py` ebben a könyvtárban:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. A mappa megnyitásához a VS Code-ban válaszd a *Fájl –> Megnyitás...* lehetőséget, majd válaszd ki a *nightlight* mappát, végül válaszd az **OK**

    ![A VS Code megnyitási párbeszédablaka a nightlight mappával](../../../../../translated_images/hu/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Nyisd meg a `app.py` fájlt a VS Code Intézőjében, és add hozzá a következő kódot:

    ```python
    print('Hello World!')
    ```

    A `print` függvény kiírja a konzolra, amit átadnak neki.

1. A Python-alkalmazás futtatásához futtasd a következő parancsot a VS Code termináljában:

    ```sh
    python app.py
    ```

    > 💁 Lehet, hogy kifejezetten meg kell hívnod a `python3` parancsot a kód futtatásához, ha a Python 3 mellett a Python 2 is telepítve van (legújabb verzió). Ha telepítve van a Python 2, akkor a `python` használatával a Python 3 helyett a Python 2 indul el. Alapértelmezés szerint a Raspberry Pi OS legújabb verzióiban csak a Python 3 van telepítve.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Ezt a kódot a következő mappában találod: [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) mappában.

😀 Sikeresen elkészült a „Hello World” programod!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->