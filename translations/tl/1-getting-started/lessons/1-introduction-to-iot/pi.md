# Raspberry Pi

Ang [Raspberry Pi](https://raspberrypi.org) ay isang single-board na computer. Maaari kang magdagdag ng mga sensor at actuator gamit ang malawak na hanay ng mga device at ecosystem, at para sa mga araling ito ay gagamit tayo ng hardware ecosystem na tinatawag na [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Isusulat mo ang code para sa Pi mo at gagamitin ang mga Grove sensor sa pamamagitan ng Python.

![Isang Raspberry Pi 4](../../../../../translated_images/tl/raspberry-pi-4.fd4590d308c3d456.webp)

## Pagse-set up

Kung Raspberry Pi ang ginagamit mo bilang IoT hardware mo, may dalawang pagpipilian ka — maaari mong gawin ang lahat ng araling ito at direktang magsulat ng code sa Pi, o maaari kang kumonekta nang malayuan sa isang Pi na walang monitor at keyboard at magsulat ng code mula sa computer mo.

Bago ka magsimula, kailangan mo ring ikonekta ang Grove Base Hat sa Pi mo.

### Gawain - pagse-set up

Ikabit ang Grove base hat sa Pi mo at i-configure ang Pi

1. Ikonekta ang Grove base hat sa Pi mo. Ipapasok ang socket sa hat sa lahat ng GPIO pin ng Pi, at idudulas ito pababa sa mga pin hanggang sa maayos itong nakaupo sa base. Nakapatong ito sa ibabaw ng Pi at tinatakpan ito.

    ![Pagkakabit ng Grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Magpasya kung paano mo gustong mag-program sa Pi mo, at pumunta sa angkop na seksyon sa ibaba:

    * [Direktang magtrabaho sa Pi mo](#work-directly-on-your-pi)
    * [Malayuang kumonekta para magsulat ng code para sa Pi](#remote-access-to-code-the-pi)

### Direktang magtrabaho sa Pi mo

Kung gusto mong direktang magtrabaho sa Pi mo, maaari mong gamitin ang desktop na bersyon ng Raspberry Pi OS at i-install ang lahat ng kagamitang kailangan mo.

#### Gawain - direktang magtrabaho sa Pi mo

I-set up ang Pi mo para sa development.

1. Sundin ang mga tagubilin sa [gabay sa pagse-set up ng Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) para i-set up ang Pi mo, at ikonekta ito sa keyboard,/mouse/at monitor, ikonekta ito sa WiFi o ethernet network mo, at i-update ang software.

Para makapag-program sa Pi gamit ang mga Grove sensor at actuator, kakailanganin mong mag-install ng editor para makapagsulat ka ng code para sa device, pati na rin ng iba't ibang library at tool na nakikipag-ugnayan sa Grove hardware.

1. Kapag nag-reboot na ang Pi mo, buksan ang Terminal sa pamamagitan ng pag-click sa **Terminal** icon sa itaas na menu bar, o piliin ang *Menu -> Accessories -> Terminal*

1. Patakbuhin ang sumusunod na command para matiyak na napapanahon ang OS at naka-install na software:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Patakbuhin ang mga sumusunod na command para i-install ang lahat ng kinakailangang library para sa Grove hardware:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Magsisimula ito sa pag-install ng Git, kasama ang Pip para makapag-install ng mga Python package.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. I-reboot ang Pi gamit ang menu o patakbuhin ang sumusunod na command sa Terminal:

    ```sh
    sudo reboot
    ```

1. Kapag nag-reboot na ang Pi, buksan muli ang Terminal at patakbuhin ang sumusunod na command para i-install ang [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — ito ang editor na gagamitin mo para magsulat ng code para sa device mo sa Python.

    ```sh
    sudo apt install code
    ```

    Kapag na-install na ito, makikita ang VS Code sa itaas na menu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. I-install ang Pylance. Isa itong extension para sa VS Code na nagbibigay ng suporta sa wikang Python. Sumangguni sa [dokumentasyon ng Pylance extension](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para sa mga tagubilin sa pag-install ng extension na ito sa VS Code.

### Malayuang kumonekta para magsulat ng code para sa Pi

Sa halip na direktang magsulat ng code sa Pi, maaari itong patakbuhin nang walang monitor at keyboard, ibig sabihin ay hindi ito nakakonekta sa keyboard,/mouse/at monitor, at i-configure at sulatan ito ng code mula sa computer mo gamit ang Visual Studio Code.

#### I-set up ang Pi OS

Para makapagsulat ng code nang malayuan, kailangang naka-install ang Pi OS sa isang SD Card.

##### Gawain - i-set up ang Pi OS

I-set up ang Pi OS na walang monitor at keyboard.

1. I-download ang **Raspberry Pi Imager** mula sa [pahina ng software ng Raspberry Pi OS](https://www.raspberrypi.org/software/) at i-install ito

1. Magpasok ng SD card sa computer mo, gamit ang adapter kung kinakailangan

1. Buksan ang Raspberry Pi Imager

1. Sa Raspberry Pi Imager, piliin ang **CHOOSE OS** button, pagkatapos ay piliin ang *Raspberry Pi OS (Other)*, na sinusundan ng *Raspberry Pi OS Lite (32-bit)*

    ![Ang Raspberry Pi Imager na nakapili ang Raspberry Pi OS Lite](../../../../../translated_images/tl/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Ang Raspberry Pi OS Lite ay bersyon ng Raspberry Pi OS na walang desktop UI o mga tool na nakabatay sa UI. Hindi kailangan ang mga ito para sa Pi na walang monitor at keyboard, at ginagawa nitong mas maliit ang pag-install at mas mabilis ang pag-boot.

1. Piliin ang **CHOOSE STORAGE** button, pagkatapos ay piliin ang SD card mo

1. Buksan ang **Advanced Options** sa pamamagitan ng pagpindot sa `Ctrl+Shift+X`. Nagbibigay-daan ang mga opsyong ito na paunang i-configure ang Raspberry Pi OS bago ito isulat sa SD card.

    1. Lagyan ng tsek ang **Enable SSH** checkbox, at magtakda ng password para sa `pi` user. Ito ang password na gagamitin mo para mag-log in sa Pi sa susunod.

    1. Kung plano mong kumonekta sa Pi sa pamamagitan ng WiFi, lagyan ng tsek ang **Configure WiFi** checkbox, at ilagay ang WiFi SSID at password mo, pati na rin piliin ang bansa mo para sa WiFi. Hindi mo kailangang gawin ito kung ethernet cable ang gagamitin mo. Tiyaking iisang network ang kinokonektahan mo at ng computer mo.

    1. Lagyan ng tsek ang **Set locale settings** checkbox, at itakda ang bansa at time zone mo

    1. Piliin ang **SAVE** button

1. Piliin ang **WRITE** button para isulat ang OS sa SD card. Kung macOS ang ginagamit mo, hihilingin sa iyong ilagay ang password dahil nangangailangan ng pribilehiyadong access ang pinagbabatayang tool na nagsusulat ng mga disk image.

Isusulat ang OS sa SD card, at kapag kumpleto na ito ay ilalabas ng OS ang card at aabisuhan ka. Alisin ang SD card sa computer mo, ipasok ito sa Pi, paandarin ang Pi at maghintay nang mga 2 minuto para maayos itong mag-boot.

#### Kumonekta sa Pi

Ang susunod na hakbang ay malayuang kumonekta sa Pi. Magagawa mo ito gamit ang `ssh`, na available sa macOS, Linux at mga bagong bersyon ng Windows.

##### Gawain - kumonekta sa Pi

Malayuang kumonekta sa Pi.

1. Buksan ang Terminal o Command Prompt, at ilagay ang sumusunod na command para kumonekta sa Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Kung gumagamit ka ng mas lumang bersyon ng Windows na walang naka-install na `ssh` , maaari mong gamitin ang OpenSSH. Makikita ang mga tagubilin sa pag-install sa [dokumentasyon sa pag-install ng OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Dapat nitong ikonekta ka sa Pi mo at hingin ang password.

    Ang kakayahang maghanap ng mga computer sa network mo gamit ang `<hostname>.local` ay medyo bagong karagdagan sa Linux at Windows. Kung gumagamit ka ng Linux o Windows at may lalabas na error na hindi mahanap ang Hostname, kakailanganin mong mag-install ng karagdagang software para mapagana ang ZeroConf networking (na tinatawag ding Bonjour ng Apple):

    1. Kung gumagamit ka ng Linux, i-install ang Avahi gamit ang sumusunod na command:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Kung gumagamit ka ng Windows, ang pinakamadaling paraan para mapagana ang ZeroConf ay i-install ang [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Maaari mo ring i-install ang [iTunes for Windows](https://www.apple.com/itunes/download/) para makakuha ng mas bagong bersyon ng utility (na hindi makukuha nang hiwalay).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Ilagay ang password na itinakda mo sa Advanced Options ng Raspberry Pi Imager

#### I-configure ang software sa Pi

Kapag nakakonekta ka na sa Pi, kailangan mong tiyaking napapanahon ang OS at i-install ang iba't ibang library at tool na nakikipag-ugnayan sa Grove hardware.

##### Gawain - i-configure ang software sa Pi

I-configure ang naka-install na software sa Pi at i-install ang mga Grove library.

1. Mula sa `ssh` session mo, patakbuhin ang sumusunod na command para i-update at pagkatapos ay i-reboot ang Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Ia-update at ire-reboot ang Pi. Matatapos ang `ssh` session kapag nag-reboot ang Pi, kaya maghintay nang mga 30 segundo bago kumonekta muli.

1. Mula sa `ssh` session na nakakonektang muli, patakbuhin ang mga sumusunod na command para i-install ang lahat ng kinakailangang library para sa Grove hardware:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Magsisimula ito sa pag-install ng Git, kasama ang Pip para makapag-install ng mga Python package.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. I-reboot ang Pi sa pamamagitan ng pagpapatakbo ng sumusunod na command:

    ```sh
    sudo reboot
    ```

    Matatapos ang `ssh` session kapag nag-reboot ang Pi. Hindi na kailangang kumonekta muli.

#### I-configure ang VS Code para sa malayuang access

Kapag na-configure na ang Pi, maaari kang kumonekta rito gamit ang Visual Studio Code (VS Code) mula sa computer mo — isa itong libreng text editor para sa mga developer na gagamitin mo sa pagsulat ng code para sa device mo sa Python.

##### Gawain - i-configure ang VS Code para sa malayuang access

I-install ang kinakailangang software at malayuang kumonekta sa Pi mo.

1. I-install ang VS Code sa computer mo sa pamamagitan ng pagsunod sa [dokumentasyon ng VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Sundin ang mga tagubilin sa [dokumentasyon ng VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) para i-install ang mga kinakailangang component

1. Sundin ang parehong mga tagubilin para ikonekta ang VS Code sa Pi

1. Kapag nakakonekta na, sundin ang mga tagubilin sa [pamamahala ng mga extension](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) para i-install ang [Pylance extension](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) nang malayuan sa Pi

## Hello world

Nakaugalian na kapag nagsisimula sa bagong programming language o teknolohiya ang gumawa ng application na 'Hello World' — isang maliit na application na nagpapakita ng tulad ng tekstong `"Hello World"` upang ipakitang na-configure nang tama ang lahat ng tool.

Tiyakin ng Hello World app para sa Pi na na-install mo nang tama ang Python at Visual Studio Code.

Mapupunta ang app na ito sa isang folder na tinatawag na `nightlight`, at gagamitin itong muli kasama ng ibang code sa mga susunod na bahagi ng gawaing ito upang buuin ang nightlight application.

### Gawain - hello world

Gumawa ng Hello World app.

1. Buksan ang VS Code, direkta man sa Pi o sa computer mo habang nakakonekta sa Pi gamit ang Remote SSH extension

1. Ilunsad ang VS Code Terminal sa pamamagitan ng pagpili sa *Terminal -> New Terminal, o pagpindot sa `` CTRL+` ``. Magbubukas ito sa `pi` home directory ng user.

1. Patakbuhin ang mga sumusunod na command upang gumawa ng directory para sa iyong code at gumawa ng Python file na pinangalanang `app.py` sa loob ng directory na iyon:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Buksan ang folder na ito sa VS Code sa pamamagitan ng pagpili sa *File -> Open...* at pagpili sa *nightlight* folder, pagkatapos ay piliin ang **OK**

    ![Ang dialog ng pagbubukas sa VS Code na nagpapakita sa nightlight folder](../../../../../translated_images/tl/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Buksan ang `app.py` file mula sa VS Code explorer at idagdag ang sumusunod na code:

    ```python
    print('Hello World!')
    ```

    Ang `print` function ay nagpi-print sa console ng anumang ipinasa rito.

1. Mula sa VS Code Terminal, patakbuhin ang sumusunod upang patakbuhin ang iyong Python app:

    ```sh
    python app.py
    ```

    > 💁 Maaaring kailanganin mong tahasang tawagin ang `python3` upang patakbuhin ang code na ito kung naka-install din ang Python 2 bukod sa Python 3 (pinakabagong bersyon). Kung naka-install ang Python2, ang pagtawag sa `python` ay gagamit ng Python 2 sa halip na Python 3. Bilang default, Python 3 lang ang naka-install sa mga pinakabagong bersyon ng Raspberry Pi OS.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Makikita mo ang code na ito sa [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) folder.

😀 Matagumpay ang iyong programang 'Hello World'!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->