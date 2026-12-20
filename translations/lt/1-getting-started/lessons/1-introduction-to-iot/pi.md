# Raspberry Pi

Šis [Raspberry Pi](https://raspberrypi.org) yra vienos plokštės kompiuteris. Galite pridėti jutiklių ir vykdiklių naudodami įvairius įrenginius ir ekosistemas, o šiose pamokose naudosite aparatinės įrangos ekosistemą, vadinamą [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Programuosite savo Pi ir naudositės Grove jutikliais naudodami Python.

![Raspberry Pi 4](../../../../../translated_images/lt/raspberry-pi-4.fd4590d308c3d456.webp)

## Paruošimas

Jei kaip IoT aparatinę įrangą naudojate Raspberry Pi, turite dvi galimybes – galite atlikti visas šias pamokas ir rašyti kodą tiesiogiai Pi arba nuotoliniu būdu prisijungti prie „galvą“ turinčio Pi ir programuoti kompiuteriu.

Prieš pradėdami taip pat turite prijungti Grove Base Hat prie savo Pi.

### Užduotis – paruošimas

Įdiekite Grove Base Hat į Pi ir sukonfigūruokite Pi

1. Prijunkite Grove Base Hat prie Pi. HAT lizdas užsimauna ant visų Pi GPIO kontaktų; slinkite jį žemyn kontaktais, kol tvirtai atsirems į pagrindą. Jis uždedamas ant Pi ir jį uždengia.

    ![Grove HAT montavimas](../../../../../images/pi-grove-hat-fitting.gif)

1. Nuspręskite, kaip norite programuoti Pi, ir toliau pasirinkite atitinkamą skyrių:

    * [Dirbkite tiesiogiai su savo Pi](#work-directly-on-your-pi)
    * [Nuotolinė prieiga prie Pi programavimui](#remote-access-to-code-the-pi)

### Dirbkite tiesiogiai su savo Pi

Jei norite dirbti tiesiogiai su Pi, galite naudoti Raspberry Pi OS darbalaukio versiją ir įdiegti visus reikalingus įrankius.

#### Užduotis – dirbkite tiesiogiai su savo Pi

Paruoškite Pi programavimui.

1. Vadovaukitės [Raspberry Pi paruošimo vadovu](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ir paruoškite Pi, prijunkite jį prie klaviatūros,/pelės/ir monitoriaus, prijunkite prie Wi-Fi arba Ethernet tinklo ir atnaujinkite programinę įrangą.

Norėdami programuoti Pi naudodami Grove jutiklius ir vykdiklius, turėsite įdiegti redaktorių, kuriuo galėsite rašyti įrenginio kodą, taip pat įvairias bibliotekas ir įrankius, skirtus darbui su Grove aparatine įranga.

1. Kai Pi bus paleistas iš naujo, atidarykite terminalą spustelėdami **Terminalo** piktogramą viršutinėje meniu juostoje arba pasirinkdami *Meniu –> Priedai –> Terminalas*

1. Vykdykite šią komandą, kad įsitikintumėte, jog OS ir įdiegta programinė įranga yra atnaujintos:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Vykdykite šias komandas, kad įdiegtumėte visas Grove aparatinei įrangai reikalingas bibliotekas:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Pirmiausia įdiegiami Git ir Pip, skirtas Python paketams diegti.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Paleiskite Pi iš naujo naudodami meniu arba terminale vykdydami šią komandą:

    ```sh
    sudo reboot
    ```

1. Kai Pi bus paleistas iš naujo, vėl atidarykite terminalą ir vykdykite šią komandą, kad įdiegtumėte [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) – šiuo redaktoriumi rašysite įrenginio kodą Python kalba.

    ```sh
    sudo apt install code
    ```

    Įdiegus VS Code, jį rasite viršutiniame meniu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Įdiekite Pylance. Tai VS Code plėtinys, suteikiantis Python kalbos palaikymą. Kaip įdiegti šį plėtinį VS Code, rasite [Pylance plėtinio dokumentacijoje](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Nuotolinė prieiga prie Pi programavimui

Užuot programavę tiesiogiai Pi, galite jį naudoti „be galvos“, t. y. neprijungę klaviatūros,/pelės/ir monitoriaus, o konfigūruoti ir programuoti jį iš kompiuterio naudodami Visual Studio Code.

#### Pi OS paruošimas

Norint programuoti nuotoliniu būdu, Pi OS turi būti įdiegta SD kortelėje.

##### Užduotis – paruošti Pi OS

Paruoškite Pi OS darbui be monitoriaus.

1. Atsisiųskite **Raspberry Pi Imager** iš [Raspberry Pi OS programinės įrangos puslapio](https://www.raspberrypi.org/software/) ir įdiekite ją

1. Įdėkite SD kortelę į kompiuterį, jei reikia, naudodami adapterį

1. Paleiskite Raspberry Pi Imager

1. Raspberry Pi Imager lange pasirinkite **CHOOSE OS** mygtuką, tada pasirinkite *Raspberry Pi OS (Other)*, ir tada *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager su pasirinkta Raspberry Pi OS Lite](../../../../../translated_images/lt/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite yra Raspberry Pi OS versija be darbalaukio sąsajos ir ja pagrįstų įrankių. Jų nereikia Pi, naudojamam be monitoriaus, todėl diegimas užima mažiau vietos, o sistema paleidžiama greičiau.

1. Pasirinkite **CHOOSE STORAGE** mygtuką, tada pasirinkite SD kortelę

1. Atidarykite **Advanced Options** paspausdami `Ctrl+Shift+X`. Šios parinktys leidžia iš anksto sukonfigūruoti Raspberry Pi OS prieš įrašant ją į SD kortelę.

    1. Pažymėkite **Enable SSH** žymimąjį langelį ir nustatykite naudotojo `pi` slaptažodį. Šį slaptažodį vėliau naudosite prisijungdami prie Pi.

    1. Jei prie Pi ketinate jungtis per Wi-Fi, pažymėkite **Configure WiFi** žymimąjį langelį, įveskite Wi-Fi SSID ir slaptažodį bei pasirinkite savo Wi-Fi šalį. To daryti nereikia, jei naudosite Ethernet kabelį. Įsitikinkite, kad Pi jungiate prie to paties tinklo kaip ir kompiuterį.

    1. Pažymėkite **Set locale settings** žymimąjį langelį ir nustatykite šalį bei laiko juostą

    1. Pasirinkite **SAVE** mygtuką

1. Pasirinkite **WRITE** mygtuką, kad įrašytumėte OS į SD kortelę. Jei naudojate macOS, jūsų bus paprašyta įvesti slaptažodį, nes diskų atvaizdus įrašantis įrankis reikalauja administratoriaus teisių.

OS bus įrašyta į SD kortelę, o baigus įrašymą kortelė bus saugiai pašalinta iš OS ir jums bus pranešta. Išimkite SD kortelę iš kompiuterio, įdėkite ją į Pi, įjunkite Pi ir palaukite apie 2 minutes, kol jis tinkamai pasileis.

#### Prisijunkite prie Pi

Kitas žingsnis – nuotoliniu būdu pasiekti Pi. Tai galite padaryti naudodami `ssh`, kurią turi macOS, Linux ir naujesnės Windows versijos.

##### Užduotis – prisijungti prie Pi

Nuotoliniu būdu pasiekite Pi.

1. Atidarykite terminalą arba komandų eilutę ir vykdykite šią komandą, kad prisijungtumėte prie Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Jei naudojate senesnę Windows versiją, kurioje nėra įdiegta `ssh` , galite naudoti OpenSSH. Diegimo instrukcijas rasite [OpenSSH diegimo dokumentacijoje](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Turėtumėte prisijungti prie Pi ir gauti raginimą įvesti slaptažodį.

    Galimybė rasti kompiuterius tinkle naudojant `<hostname>.local` Linux ir Windows sistemose atsirado palyginti neseniai. Jei naudojate Linux arba Windows ir matote klaidų, kad nepavyksta rasti pagrindinio kompiuterio pavadinimo, turėsite įdiegti papildomą programinę įrangą, kad įjungtumėte ZeroConf tinklą (kurį Apple dar vadina Bonjour):

    1. Jei naudojate Linux, įdiekite Avahi vykdydami šią komandą:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Jei naudojate Windows, paprasčiausias būdas įjungti ZeroConf – įdiegti [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Taip pat galite įdiegti [iTunes for Windows](https://www.apple.com/itunes/download/) ir gauti naujesnę paslaugų programos versiją (kuri nėra siūloma atskirai).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Įveskite slaptažodį, kurį nustatėte Raspberry Pi Imager Advanced Options

#### Sukonfigūruokite programinę įrangą Pi

Prisijungę prie Pi turite įsitikinti, kad OS yra atnaujinta, ir įdiegti įvairias bibliotekas bei įrankius darbui su Grove aparatine įranga.

##### Užduotis – sukonfigūruoti programinę įrangą Pi

Sukonfigūruokite Pi įdiegtą programinę įrangą ir įdiekite Grove bibliotekas.

1. Savo `ssh` seanse vykdykite šią komandą, kad atnaujintumėte ir iš naujo paleistumėte Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi bus atnaujintas ir paleistas iš naujo. Kai Pi bus paleistas iš naujo, `ssh` seansas bus nutrauktas, todėl palaukite apie 30 sekundžių ir vėl prisijunkite.

1. Iš naujo prisijungę prie `ssh` seanso, vykdykite šias komandas, kad įdiegtumėte visas Grove aparatinei įrangai reikalingas bibliotekas:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Pirmiausia įdiegiami Git ir Pip, skirtas Python paketams diegti.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Paleiskite Pi iš naujo vykdydami šią komandą:

    ```sh
    sudo reboot
    ```

    Pi `ssh` seansas bus nutrauktas, kai Pi bus paleistas iš naujo. Iš naujo jungtis nereikia.

#### Sukonfigūruokite VS Code nuotolinei prieigai

Sukonfigūravę Pi, galite prie jo prisijungti naudodami Visual Studio Code (VS Code) kompiuteryje – tai nemokamas tekstų rengyklės tipo įrankis kūrėjams, kuriuo rašysite įrenginio kodą Python kalba.

##### Užduotis – sukonfigūruoti VS Code nuotolinei prieigai

Įdiekite reikiamą programinę įrangą ir nuotoliniu būdu prisijunkite prie Pi.

1. Įdiekite VS Code kompiuteryje vadovaudamiesi [VS Code dokumentacija](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Vadovaukitės [VS Code nuotolinio kūrimo naudojant SSH dokumentacijoje](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) pateiktomis instrukcijomis, kad įdiegtumėte reikalingus komponentus

1. Vadovaudamiesi tomis pačiomis instrukcijomis, prijunkite VS Code prie Pi

1. Prisijungę vadovaukitės [plėtinių tvarkymo](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) instrukcijomis, kad įdiegtumėte [Pylance plėtinį](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) nuotoliniu būdu Pi

## Sveikas, pasauli

Pradedant mokytis naujos programavimo kalbos ar naudoti naują technologiją, įprasta sukurti programą „Sveikas, pasauli“ – nedidelę programą, kuri išveda, pavyzdžiui, tekstą `"Hello World"` ir parodo, kad visi įrankiai sukonfigūruoti tinkamai.

Pi skirta programa „Sveikas, pasauli“ padės įsitikinti, kad Python ir Visual Studio Code įdiegti tinkamai.

Ši programa bus aplanke, pavadintame `nightlight`, o vėlesniuose šio projekto etapuose ją vėl naudosite su kitu kodu, kad sukurtumėte naktinę lemputę.

### Užduotis – „Sveikas, pasauli“

Sukurkite programą „Sveikas, pasauli“.

1. Paleiskite VS Code tiesiogiai Pi arba kompiuteryje ir prisijunkite prie Pi naudodami Remote SSH plėtinį

1. Paleiskite VS Code terminalą pasirinkę *Terminalas –> Naujas terminalas arba paspaudę `` CTRL+` ``. `pi` naudotojo namų kataloge.

1. Paleiskite šias komandas, kad sukurtumėte kodui skirtą katalogą ir Python failą, pavadintą `app.py` tame kataloge:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Atidarykite šį aplanką VS Code pasirinkę *Failas –> Atidaryti...* ir pasirinkę *nightlight* aplanką, tada pasirinkite **Gerai**

    ![VS Code atidarymo dialogo langas, kuriame rodomas aplankas „nightlight“](../../../../../translated_images/lt/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Atidarykite `app.py` failą VS Code naršyklėje ir pridėkite šį kodą:

    ```python
    print('Hello World!')
    ```

    Funkcija `print` į konsolę išveda viską, kas jai perduodama.

1. VS Code terminale paleiskite šią komandą, kad paleistumėte Python programą:

    ```sh
    python app.py
    ```

    > 💁 Gali tekti aiškiai iškviesti `python3` kad paleistumėte šį kodą, jei be Python 3 esate įdiegę ir Python 2 (naujausią versiją). Jei turite įdiegtą Python 2, iškvietus `python` bus naudojama Python 2, o ne Python 3. Pagal numatytuosius nustatymus naujausiose Raspberry Pi OS versijose įdiegtas tik Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Šį kodą rasite [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) aplanke.

😀 Jūsų programa „Hello World“ sėkmingai veikė!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->