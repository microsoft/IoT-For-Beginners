# Virtual na single-board computer

Sa halip na bumili ng IoT device, kasama ang mga sensor at actuator, maaari mong gamitin ang computer mo upang gayahin ang IoT hardware. Ang [proyektong CounterFit](https://github.com/CounterFit-IoT/CounterFit) ay nagbibigay-daan sa iyong magpatakbo ng app nang lokal na gumagaya sa IoT hardware tulad ng mga sensor at actuator, at mag-access sa mga sensor at actuator mula sa lokal na Python code na isinulat sa paraang katulad ng code na isusulat mo sa Raspberry Pi gamit ang pisikal na hardware.

## Pag-setup

Para magamit ang CounterFit, kakailanganin mong mag-install ng ilang libreng software sa computer mo.

### Gawain

I-install ang kinakailangang software.

1. I-install ang Python. Sumangguni sa [pahina ng pag-download ng Python](https://www.python.org/downloads/) para sa mga tagubilin sa pag-install ng pinakabagong bersyon ng Python.

1. I-install ang Visual Studio Code (VS Code). Ito ang editor na gagamitin mo sa pagsulat ng code para sa iyong virtual device sa Python. Sumangguni sa [dokumentasyon ng VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para sa mga tagubilin sa pag-install ng VS Code.

    > 💁 Malaya kang gumamit ng anumang Python IDE o editor para sa mga araling ito kung mayroon kang gustong gamitin, pero ibabatay ang mga tagubilin sa mga aralin sa paggamit ng VS Code.

1. I-install ang extension ng VS Code na Pylance. Isa itong extension para sa VS Code na nagbibigay ng suporta sa wikang Python. Sumangguni sa [dokumentasyon ng extension na Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para sa mga tagubilin sa pag-install ng extension na ito sa VS Code.

Ibibigay ang mga tagubilin sa pag-install at pag-configure ng CounterFit app sa angkop na bahagi ng mga tagubilin sa takdang-aralin, dahil ini-install ito para sa bawat proyekto.

## Hello world

Nakaugalian na kapag nagsisimula sa isang bagong programming language o teknolohiya, gumawa ng application na 'Hello World' - isang maliit na application na nagpapakita ng isang bagay gaya ng tekstong `"Hello World"` upang ipakitang tama ang pagkaka-configure ng lahat ng tool.

Titiyakin ng Hello World app para sa virtual na IoT hardware na tama ang pagkaka-install mo ng Python at Visual Studio Code. Makakakonekta rin ito sa CounterFit para sa mga virtual na IoT sensor at actuator. Hindi ito gagamit ng anumang hardware; kokonekta lamang ito upang mapatunayang gumagana ang lahat.

Ilalagay ang app na ito sa isang folder na tatawaging `nightlight`, at muli itong gagamitin kasama ng ibang code sa mga susunod na bahagi ng takdang-araling ito upang buuin ang nightlight application.

### Mag-configure ng virtual na kapaligiran ng Python

Isa sa makapangyarihang kakayahan ng Python ang pag-install ng [mga Pip package](https://pypi.org) - mga package ito ng code na isinulat ng ibang tao at inilathala sa Internet. Maaari kang mag-install ng Pip package sa computer mo gamit ang iisang command, at pagkatapos ay gamitin ang package na iyon sa code mo. Gagamit ka ng Pip upang mag-install ng package na makikipag-ugnayan sa CounterFit.

Bilang default, kapag nag-install ka ng package, magagamit ito saanman sa computer mo, at maaari itong magdulot ng mga problema sa mga bersyon ng package - gaya ng isang application na nangangailangan ng partikular na bersyon ng package na masisira kapag nag-install ka ng bagong bersyon para sa ibang application. Upang maiwasan ang problemang ito, maaari kang gumamit ng [virtual na kapaligiran ng Python](https://docs.python.org/3/library/venv.html), na esensyal na kopya ng Python sa isang nakalaang folder. Kapag nag-install ka ng mga Pip package, sa folder na iyon lamang mai-install ang mga ito.

> 💁 Kung Raspberry Pi ang gamit mo, hindi ka nag-setup ng virtual na kapaligiran sa device na iyon para pamahalaan ang mga Pip package. Sa halip, mga global package ang ginagamit mo dahil global na ini-install ng installer script ang mga Grove package.

#### Gawain - mag-configure ng virtual na kapaligiran ng Python

Mag-configure ng virtual na kapaligiran ng Python at i-install ang mga Pip package para sa CounterFit.

1. Sa terminal o command line mo, patakbuhin ang sumusunod sa lokasyong gusto mo upang gumawa ng bagong direktoryo at pumunta rito:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Ngayon, patakbuhin ang sumusunod upang gumawa ng virtual na kapaligiran sa `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Kailangan mong tahasang tawagin ang `python3` upang gawin ang virtual na kapaligiran, sakaling naka-install din ang Python 2 bukod sa Python 3 (pinakabagong bersyon). Kung naka-install ang Python2, ang pagtawag sa `python` ay gagamit ng Python 2 sa halip na Python 3

1. I-activate ang virtual na kapaligiran:

    * Sa Windows:
        * Kung Command Prompt ang ginagamit mo, o Command Prompt sa pamamagitan ng Windows Terminal, patakbuhin ang:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Kung PowerShell ang ginagamit mo, patakbuhin ang:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Kung makakita ka ng error na nagsasabing hindi pinapahintulutang magpatakbo ng mga script sa sistemang ito, kakailanganin mong paganahin ang pagpapatakbo ng mga script sa pamamagitan ng pagtatakda ng naaangkop na patakaran sa pagpapatupad. Magagawa mo ito sa pamamagitan ng paglunsad ng PowerShell bilang administrator at pagpapatakbo ng sumusunod na command:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Ilagay ang `Y` kapag hiniling na kumpirmahin. Pagkatapos, muling buksan ang PowerShell at subukang muli.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Dapat patakbuhin ang mga command na ito mula sa parehong lokasyong pinatakbuhan mo ng command para gumawa ng virtual na kapaligiran. Hindi mo kailangang pumunta sa `.venv` folder; dapat mong patakbuhin ang activation command at anumang command para mag-install ng mga package o magpatakbo ng code mula sa folder kung nasaan ka noong ginawa mo ang virtual na kapaligiran.

1. Kapag na-activate na ang virtual na kapaligiran, ang default na `python` command ay magpapatakbo sa bersyon ng Python na ginamit sa paggawa ng virtual na kapaligiran. Patakbuhin ang sumusunod upang malaman ang bersyon:

    ```sh
    python --version
    ```

    Dapat kasama sa output ang sumusunod:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Maaaring iba ang bersyon ng Python mo - ayos lang basta bersyon 3.6 o mas bago ito. Kung hindi, burahin ang folder na ito, mag-install ng mas bagong bersyon ng Python at subukang muli.

1. Patakbuhin ang mga sumusunod na command upang i-install ang mga Pip package para sa CounterFit. Kabilang sa mga package na ito ang pangunahing CounterFit app at mga shim para sa Grove hardware. Nagbibigay-daan sa iyo ang mga shim na ito na magsulat ng code na para bang nagpo-program ka gamit ang mga pisikal na sensor at actuator mula sa Grove ecosystem, pero nakakonekta ang mga ito sa mga virtual na IoT device.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Sa virtual na kapaligiran lamang mai-install ang mga pip package na ito; hindi magiging available ang mga ito sa labas nito.

### Isulat ang code

Kapag handa na ang virtual na kapaligiran ng Python, maaari mong isulat ang code para sa application na 'Hello World'

#### Gawain - isulat ang code

Gumawa ng Python application na magpi-print ng `"Hello World"` sa console.

1. Sa terminal o command line mo, patakbuhin ang sumusunod sa loob ng virtual na kapaligiran upang gumawa ng Python file na tatawaging `app.py`:

    * Sa Windows, patakbuhin ang:

        ```cmd
        type nul > app.py
        ```

    * Sa macOS o Linux, patakbuhin ang:

        ```cmd
        touch app.py
        ```

1. Buksan ang kasalukuyang folder sa VS Code:

    ```sh
    code .
    ```

    > 💁 Kung ibinalik ng terminal mo ang `command not found` sa macOS, nangangahulugan itong hindi naidagdag ang VS Code sa PATH mo. Maaari mong idagdag ang VS Code sa PATH mo sa pamamagitan ng pagsunod sa mga tagubilin sa [seksyon na Paglunsad mula sa command line ng dokumentasyon ng VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) at pagkatapos ay patakbuhin ang command. Bilang default, naka-install ang VS Code sa PATH mo sa Windows at Linux.

1. Kapag inilunsad ang VS Code, ia-activate nito ang virtual na kapaligiran ng Python. Lalabas ang napiling virtual na kapaligiran sa ibabang status bar:

    ![Ipinapakita ng VS Code ang napiling virtual na kapaligiran](../../../../../translated_images/tl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Kung tumatakbo na ang VS Code Terminal nang magsimula ang VS Code, hindi maa-activate rito ang virtual na kapaligiran. Pinakamadaling isara ang terminal sa pamamagitan ng paggamit sa button na **Isara ang aktibong instance ng terminal** :

    ![Button ng VS Code na Isara ang aktibong instance ng terminal](../../../../../translated_images/tl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Malalaman mong naka-activate ang virtual na kapaligiran sa terminal dahil magiging prefix sa prompt ng terminal ang pangalan ng virtual na kapaligiran. Halimbawa, maaaring ganito ito:

    ```sh
    (.venv) ➜  nightlight
    ```

    Kung wala kang `.venv` bilang prefix sa prompt, hindi aktibo sa terminal ang virtual na kapaligiran.

1. Maglunsad ng bagong VS Code Terminal sa pamamagitan ng pagpili sa *Terminal -> Bagong Terminal, o pagpindot sa `` CTRL+` ``. Ilo-load ng bagong terminal ang virtual na kapaligiran, at makikita sa terminal ang command para i-activate ito. Lalabas din sa prompt ang pangalan ng virtual na kapaligiran (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Buksan ang `app.py` file mula sa VS Code explorer at idagdag ang sumusunod na code:

    ```python
    print('Hello World!')
    ```

    Ang `print` function ay nagpi-print sa console ng anumang ipinasa rito.

1. Sa VS Code terminal, patakbuhin ang sumusunod upang patakbuhin ang Python app mo:

    ```sh
    python app.py
    ```

    Makikita ang sumusunod sa output:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Tagumpay ang programang 'Hello World' mo!

### Ikonekta ang 'hardware'

Bilang ikalawang hakbang ng 'Hello World', patatakbuhin mo ang CounterFit app at ikokonekta rito ang code mo. Katumbas ito sa virtual na paraan ng pagsaksak ng ilang IoT hardware sa dev kit.

#### Gawain - ikonekta ang 'hardware'

1. Sa VS Code terminal, ilunsad ang CounterFit app gamit ang sumusunod na command:

    ```sh
    counterfit
    ```

    Magsisimulang tumakbo ang app at bubukas ito sa web browser mo:

    ![The Counter Fit app running in a browser](../../../../../translated_images/tl/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Idagdag ang sumusunod na code sa itaas ng `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Ini-import ng code na ito ang `CounterFitConnection` class mula sa `counterfit_connection` module, na nagmula sa `counterfit-connection` pip package na na-install mo kanina. Pagkatapos, sinisimulan nito ang koneksyon sa CounterFit app na tumatakbo sa `127.0.0.1`, na isang IP address na palagi mong magagamit upang ma-access ang lokal na computer mo (na madalas tawaging *localhost*), sa port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Kakailanganin mong maglunsad ng bagong VS Code terminal sa pamamagitan ng pagpili sa **Gumawa ng bagong integrated terminal** button. Ito ay dahil tumatakbo ang CounterFit app sa kasalukuyang terminal.

    ![Button ng VS Code na Gumawa ng bagong integrated terminal](../../../../../translated_images/tl/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Sa bagong terminal na ito, patakbuhin ang `app.py` file gaya ng dati. Magiging **Nakakonekta** ang katayuan ng CounterFit at iilaw ang LED.

    ![Ipinapakita ang Counter Fit bilang nakakonekta](../../../../../translated_images/tl/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Makikita mo ang code na ito sa folder na [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Tagumpay ang pagkakakonekta mo sa hardware!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->