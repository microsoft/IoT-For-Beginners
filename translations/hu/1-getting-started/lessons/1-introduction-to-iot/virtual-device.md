# Virtuális egylapkás számítógép

IoT-eszköz és érzékelők, valamint működtetők vásárlása helyett a számítógépeddel is szimulálhatod az IoT-hardvert. A [CounterFit projekt](https://github.com/CounterFit-IoT/CounterFit) lehetővé teszi, hogy helyben futtass egy alkalmazást, amely IoT-hardvert, például érzékelőket és működtetőket szimulál, és a helyi Python-kódból hozzáférj ezekhez. A kódot ugyanúgy írhatod meg, ahogyan Raspberry Pi esetén, valódi hardver használatával tennéd.

## Beállítás

A CounterFit használatához néhány ingyenes szoftvert kell telepítened a számítógépedre.

### Feladat

Telepítsd a szükséges szoftvereket.

1. Telepítsd a Pythont. A [Python-letöltések oldalán](https://www.python.org/downloads/) találsz útmutatót a Python legújabb verziójának telepítéséhez.

1. Telepítsd a Visual Studio Code-ot ((VS Code)). Ezt a szerkesztőt fogod használni a virtuális eszköz Python-kódjának megírásához. A [VS Code dokumentációjában](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) találsz útmutatót a VS Code telepítéséhez.

    > 💁 Ezekhez a leckékhez bármilyen Python IDE-t vagy szerkesztőt használhatsz, ha van előnyben részesített eszközöd, de az útmutatások a VS Code használatára épülnek.

1. Telepítsd a VS Code Pylance-bővítményét. Ez a bővítmény Python-nyelvi támogatást nyújt a VS Code-hoz. A [Pylance-bővítmény dokumentációjában](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) találsz útmutatót a bővítmény VS Code-ba történő telepítéséhez.

A CounterFit alkalmazás telepítésére és beállítására vonatkozó útmutatót a feladatleírások megfelelő részében találod, mivel az alkalmazást projektenként kell telepíteni.

## Helló, világ!

Új programozási nyelv vagy technológia használatának kezdetén hagyományosan létrehoznak egy „Helló, világ!” alkalmazást – egy kis alkalmazást, amely például a következő szöveget jeleníti meg `"Hello World"` annak ellenőrzésére, hogy minden eszköz megfelelően van-e beállítva.

A virtuális IoT-hardverhez készített „Helló, világ!” alkalmazás ellenőrzi, hogy a Python és a Visual Studio Code megfelelően van-e telepítve. Emellett csatlakozik a CounterFithez a virtuális IoT-érzékelők és -működtetők használatához. Nem használ hardvert, csak csatlakozik, hogy igazolja, minden működik.

Az alkalmazás egy ilyen nevű mappában lesz `nightlight`, és a feladat későbbi részeiben más kóddal újra felhasználjuk az éjjeli lámpa alkalmazás elkészítéséhez.

### Python virtuális környezet beállítása

A Python egyik hatékony funkciója, hogy lehetővé teszi [Pip-csomagok](https://pypi.org) telepítését – ezek mások által írt és az interneten közzétett kódcsomagok. Egyetlen paranccsal telepíthetsz Pip-csomagot a számítógépedre, majd használhatod a kódodban. A Pip segítségével telepítesz majd egy csomagot a CounterFittel való kommunikációhoz.

Alapértelmezés szerint a telepített csomag a számítógéped minden részéről elérhető, ami problémákhoz vezethet a csomagverziókkal – például egy alkalmazás egy olyan verziótól függ, amely egy másik alkalmazáshoz telepített újabb verzió miatt már nem működik. A probléma elkerüléséhez használhatsz egy [Python virtuális környezetet](https://docs.python.org/3/library/venv.html), amely lényegében a Python egy külön mappában található példánya; a telepített Pip-csomagok csak ebbe a mappába kerülnek.

> 💁 Ha Raspberry Pi-t használsz, akkor azon nem állítottál be virtuális környezetet a Pip-csomagok kezeléséhez, hanem globális csomagokat használsz, mivel a Grove-csomagokat a telepítőszkript globálisan telepíti.

#### Feladat – Python virtuális környezet beállítása

Állíts be egy Python virtuális környezetet, és telepítsd a CounterFithez szükséges Pip-csomagokat.

1. A terminálban vagy parancssorban futtasd a következőt egy általad választott helyen egy új könyvtár létrehozásához és megnyitásához:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Ezután futtasd a következőt egy virtuális környezet létrehozásához a `.venv` mappában

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Kifejezetten a következőt kell meghívnod `python3` a virtuális környezet létrehozásához, arra az esetre, ha a Python 3 mellett a Python 2 is telepítve van ((a legújabb verzió)). Ha a Python 2 telepítve van, akkor a következő meghívásával `python` a Python 3 helyett a Python 2 fog elindulni

1. Aktiváld a virtuális környezetet:

    * Windows esetén:
        * Ha a Parancssort vagy a Windows Terminalban megnyitott Parancssort használod, futtasd a következőt:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ha PowerShellt használsz, futtasd a következőt:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Ha azt a hibát kapod, hogy a szkriptek futtatása le van tiltva ezen a rendszeren, engedélyezned kell a szkriptek futtatását egy megfelelő végrehajtási házirend beállításával. Ehhez rendszergazdaként indítsd el a PowerShellt, majd futtasd a következő parancsot:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Írd be ezt: `Y` amikor a rendszer megerősítést kér. Ezután indítsd újra a PowerShellt, és próbáld meg ismét.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ezeket a parancsokat ugyanonnan kell futtatnod, ahonnan a virtuális környezet létrehozására szolgáló parancsot is futtattad. Soha nem kell belépned a `.venv` mappába; mindig abból a mappából futtasd az aktiváló parancsot, a csomagtelepítő parancsokat és a kódot, amelyben a virtuális környezetet létrehoztad.

1. A virtuális környezet aktiválása után az alapértelmezett `python` parancs a virtuális környezet létrehozásához használt Python-verziót fogja futtatni. A verzió megjelenítéséhez futtasd a következőt:

    ```sh
    python --version
    ```

    A kimenetnek a következőt kell tartalmaznia:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 A Python verziód eltérő lehet – amíg a 3.6-os vagy újabb verziót használod, minden rendben. Ha nem, töröld ezt a mappát, telepítsd a Python újabb verzióját, majd próbáld újra.

1. Futtasd a következő parancsokat a CounterFithez szükséges Pip-csomagok telepítéséhez. Ezek a csomagok tartalmazzák a CounterFit fő alkalmazását, valamint a Grove-hardverhez szükséges helyettesítő modulokat. Ezekkel úgy írhatod meg a kódot, mintha a Grove ökoszisztéma valódi érzékelőit és működtetőit programoznád, miközben azok virtuális IoT-eszközökhöz csatlakoznak.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Ezek a Pip-csomagok csak a virtuális környezetbe települnek, azon kívül nem lesznek elérhetők.

### A kód megírása

Amint elkészült a Python virtuális környezet, megírhatod a „Helló, világ!” alkalmazás kódját

#### Feladat – a kód megírása

Hozz létre egy Python-alkalmazást, amely kiírja a `"Hello World"` szöveget a konzolra.

1. A terminálban vagy parancssorban futtasd a következőt a virtuális környezetben egy ilyen nevű Python-fájl létrehozásához: `app.py`:

    * Windows esetén futtasd ezt:

        ```cmd
        type nul > app.py
        ```

    * macOS vagy Linux esetén futtasd ezt:

        ```cmd
        touch app.py
        ```

1. Nyisd meg az aktuális mappát a VS Code-ban:

    ```sh
    code .
    ```

    > 💁 Ha a terminál a következőt adja vissza: `command not found` macOS rendszeren, az azt jelenti, hogy a VS Code még nincs hozzáadva a PATH-hoz. A VS Code-ot a PATH-hoz adhatod a [VS Code dokumentációjának parancssorból történő indítással foglalkozó részében](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) található útmutatót követve, majd futtasd újra a parancsot. Windows és Linux rendszeren a VS Code alapértelmezés szerint hozzáadódik a PATH-hoz.

1. A VS Code elindításakor aktiválja a Python virtuális környezetet. A kiválasztott virtuális környezet az alsó állapotsorban jelenik meg:

    ![A kiválasztott virtuális környezet a VS Code-ban](../../../../../translated_images/hu/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ha a VS Code terminálja már fut a VS Code indításakor, abban nem lesz aktiválva a virtuális környezet. A legegyszerűbb megoldás a terminál bezárása a **Az aktív terminálpéldány bezárása** gombbal:

    ![A VS Code „Az aktív terminálpéldány bezárása” gombja](../../../../../translated_images/hu/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    A terminál parancssorában megjelenő előtagból állapíthatod meg, hogy aktiválva van-e benne a virtuális környezet: a virtuális környezet neve előtagként jelenik meg. Például:

    ```sh
    (.venv) ➜  nightlight
    ```

    Ha a parancssorban nincs előtagként `.venv` , akkor a virtuális környezet nincs aktiválva a terminálban.

1. Indíts új VS Code-terminált a *Terminál –> Új terminál menüpont kiválasztásával vagy a `` CTRL+` ``billentyűkombináció lenyomásával. Az új terminál betölti a virtuális környezetet, és az aktiválására szolgáló parancs megjelenik a terminálban. A parancssorban is látható lesz a virtuális környezet neve (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Nyisd meg a `app.py` fájlt a VS Code Intézőjében, és add hozzá a következő kódot:

    ```python
    print('Hello World!')
    ```

    A `print` függvény kiírja a konzolra, amit átadnak neki.

1. A Python-alkalmazás futtatásához futtasd a következőt a VS Code termináljából:

    ```sh
    python app.py
    ```

    A kimenetben a következő jelenik meg:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Sikeresen futtattad a „Helló, világ!” programot!

### Csatlakozás a „hardverhez”

A második „Helló, világ!” lépésként futtatni fogod a CounterFit alkalmazást, és csatlakoztatod hozzá a kódodat. Ez annak virtuális megfelelője, mintha IoT-hardvert csatlakoztatnál egy fejlesztőkészlethez.

#### Feladat – csatlakozás a „hardverhez”

1. Indítsd el a CounterFit alkalmazást a VS Code termináljából a következő paranccsal:

    ```sh
    counterfit
    ```

    Az alkalmazás elindul, és megnyílik a böngésződben:

    ![The Counter Fit app running in a browser](../../../../../translated_images/hu/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Add hozzá a következő kódot a fájl elejéhez `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Ez a kód importálja a `CounterFitConnection` osztályt a `counterfit_connection` modulból, amely az előzőleg telepített `counterfit-connection` Pip-csomagból származik. Ezután kapcsolatot létesít a CounterFit alkalmazással, amely a következő címen fut `127.0.0.1`, amely egy olyan IP-cím, amellyel mindig elérheted a helyi számítógépedet (gyakran így is nevezik: *localhost*), az 5000-es porton.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Új VS Code-terminált kell indítanod a **Új integrált terminál létrehozása** gomb kiválasztásával. Erre azért van szükség, mert a CounterFit alkalmazás az aktuális terminálban fut.

    ![A VS Code „Új integrált terminál létrehozása” gombja](../../../../../translated_images/hu/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Ebben az új terminálban futtasd a `app.py` fájlt az előzőekhez hasonlóan. A CounterFit állapota a következőre változik: **Csatlakoztatva** és a LED világítani kezd.

    ![A Counter Fit csatlakoztatott állapotban](../../../../../translated_images/hu/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Ezt a kódot a következő mappában találod: [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Sikeresen csatlakoztál a hardverhez!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->