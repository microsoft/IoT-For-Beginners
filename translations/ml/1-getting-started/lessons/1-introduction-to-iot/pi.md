# റാസ്പ്ബെറി പൈ

ഒരു [റാസ്പ്ബെറി പൈ](https://raspberrypi.org) സിംഗിൾ-ബോർഡ് കമ്പ്യൂട്ടറാണ്. വിവിധ ഉപകരണങ്ങളും ഇക്കോസിസ്റ്റങ്ങളും ഉപയോഗിച്ച് നിങ്ങൾക്ക് സെൻസറുകളും ആക്ചുവേറ്ററുകളും ചേർക്കാം. ഈ പാഠങ്ങൾക്കായി [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)എന്ന ഹാർഡ്‌വെയർ ഇക്കോസിസ്റ്റമാണ് ഉപയോഗിക്കുന്നത്. നിങ്ങൾ പൈയിൽ കോഡ് എഴുതുകയും Python ഉപയോഗിച്ച് Grove സെൻസറുകൾ ആക്‌സസ് ചെയ്യുകയും ചെയ്യും.

![ഒരു Raspberry Pi 4](../../../../../translated_images/ml/raspberry-pi-4.fd4590d308c3d456.webp)

## സജ്ജീകരണം

നിങ്ങളുടെ IoT ഹാർഡ്‌വെയറായി Raspberry Pi ഉപയോഗിക്കുകയാണെങ്കിൽ, നിങ്ങൾക്ക് രണ്ട് വഴികളുണ്ട് — ഈ പാഠങ്ങളെല്ലാം പൂർത്തിയാക്കി നേരിട്ട് പൈയിൽ കോഡ് എഴുതാം, അല്ലെങ്കിൽ 'ഹെഡ്‌ലെസ്' പൈയിലേക്ക് വിദൂരമായി കണക്റ്റ് ചെയ്ത് നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ നിന്ന് കോഡ് എഴുതാം.

ആരംഭിക്കുന്നതിന് മുമ്പ്, Grove Base Hat പൈയുമായി ബന്ധിപ്പിക്കേണ്ടതുണ്ട്.

### പ്രവർത്തനം - സജ്ജീകരണം

നിങ്ങളുടെ പൈയിൽ Grove base hat ഘടിപ്പിച്ച് പൈ ക്രമീകരിക്കുക

1. Grove base hat നിങ്ങളുടെ പൈയുമായി ബന്ധിപ്പിക്കുക. ഹാറ്റിലെ സോക്കറ്റ് പൈയിലെ എല്ലാ GPIO പിന്നുകൾക്കും മുകളിലൂടെ ചേരും. അത് പിന്നുകളിലൂടെ താഴേക്ക് നീക്കി അടിത്തറയിൽ ഉറപ്പായി ഇരുത്തുക. ഇത് പൈയ്ക്ക് മുകളിലായി ഇരുന്ന് അതിനെ മൂടുന്നു.

    ![Grove hat ഘടിപ്പിക്കൽ](../../../../../images/pi-grove-hat-fitting.gif)

1. നിങ്ങളുടെ പൈ പ്രോഗ്രാം ചെയ്യേണ്ട രീതി തീരുമാനിച്ച് താഴെയുള്ള അനുയോജ്യമായ വിഭാഗത്തിലേക്ക് പോകുക:

    * [നേരിട്ട് നിങ്ങളുടെ പൈയിൽ പ്രവർത്തിക്കുക](#work-directly-on-your-pi)
    * [പൈയിൽ കോഡ് എഴുതാൻ വിദൂരമായി ആക്‌സസ് ചെയ്യുക](#remote-access-to-code-the-pi)

### നേരിട്ട് നിങ്ങളുടെ പൈയിൽ പ്രവർത്തിക്കുക

നിങ്ങളുടെ പൈയിൽ നേരിട്ട് പ്രവർത്തിക്കണമെങ്കിൽ, Raspberry Pi OS-ന്റെ ഡെസ്‌ക്‌ടോപ്പ് പതിപ്പ് ഉപയോഗിച്ച് ആവശ്യമായ എല്ലാ ഉപകരണങ്ങളും ഇൻസ്റ്റാൾ ചെയ്യാം.

#### പ്രവർത്തനം - നേരിട്ട് നിങ്ങളുടെ പൈയിൽ പ്രവർത്തിക്കുക

വികസനത്തിനായി നിങ്ങളുടെ പൈ സജ്ജീകരിക്കുക.

1. നിങ്ങളുടെ പൈ സജ്ജീകരിക്കുന്നതിന് [Raspberry Pi സജ്ജീകരണ ഗൈഡിലെ](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) നിർദ്ദേശങ്ങൾ പാലിക്കുക; കീബോർഡും/മൗസും/മോണിറ്ററും ബന്ധിപ്പിക്കുക, WiFi അല്ലെങ്കിൽ ethernet നെറ്റ്‌വർക്കുമായി കണക്റ്റ് ചെയ്യുക, സോഫ്റ്റ്‌വെയർ അപ്‌ഡേറ്റ് ചെയ്യുക.

Grove സെൻസറുകളും ആക്ചുവേറ്ററുകളും ഉപയോഗിച്ച് പൈ പ്രോഗ്രാം ചെയ്യുന്നതിന്, ഉപകരണ കോഡ് എഴുതാൻ ഒരു എഡിറ്ററും Grove ഹാർഡ്‌വെയറുമായി ഇടപെടുന്ന വിവിധ ലൈബ്രറികളും ഉപകരണങ്ങളും ഇൻസ്റ്റാൾ ചെയ്യേണ്ടതുണ്ട്.

1. പൈ റീബൂട്ട് ചെയ്തുകഴിഞ്ഞാൽ, മുകളിലെ മെനു ബാറിലെ **Terminal** ഐക്കണിൽ ക്ലിക്കുചെയ്തോ *Menu -> Accessories -> Terminal*

1. എന്നിവ തിരഞ്ഞെടുത്തോ Terminal തുറക്കുക. OS-ഉം ഇൻസ്റ്റാൾ ചെയ്ത സോഫ്റ്റ്‌വെയറും ഏറ്റവും പുതിയതാണെന്ന് ഉറപ്പാക്കാൻ താഴെയുള്ള കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove ഹാർഡ്‌വെയറിന് ആവശ്യമായ എല്ലാ ലൈബ്രറികളും ഇൻസ്റ്റാൾ ചെയ്യാൻ താഴെയുള്ള കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കുക:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ഇത് Python പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യാൻ Git-ഉം Pip-ഉം ഇൻസ്റ്റാൾ ചെയ്തുകൊണ്ടാണ് ആരംഭിക്കുന്നത്.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. മെനു ഉപയോഗിച്ചോ Terminal-ൽ താഴെയുള്ള കമാൻഡ് പ്രവർത്തിപ്പിച്ചോ പൈ റീബൂട്ട് ചെയ്യുക:

    ```sh
    sudo reboot
    ```

1. പൈ റീബൂട്ട് ചെയ്തുകഴിഞ്ഞാൽ, Terminal വീണ്ടും തുറന്ന് ഇൻസ്റ്റാൾ ചെയ്യുന്നതിനായി താഴെയുള്ള കമാൻഡ് പ്രവർത്തിപ്പിക്കുക [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - Python-ൽ ഉപകരണ കോഡ് എഴുതാൻ നിങ്ങൾ ഉപയോഗിക്കുന്ന എഡിറ്ററാണിത്.

    ```sh
    sudo apt install code
    ```

    ഇത് ഇൻസ്റ്റാൾ ചെയ്തുകഴിഞ്ഞാൽ, മുകളിലെ മെനുവിൽ നിന്ന് VS Code ലഭ്യമാകും.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance ഇൻസ്റ്റാൾ ചെയ്യുക. Python ഭാഷാ പിന്തുണ നൽകുന്ന VS Code വിപുലീകരണമാണിത്. ഈ വിപുലീകരണം VS Code-ൽ ഇൻസ്റ്റാൾ ചെയ്യുന്നതിനുള്ള നിർദ്ദേശങ്ങൾക്ക് [Pylance വിപുലീകരണ ഡോക്യുമെന്റേഷൻ](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) നോക്കുക.

### പൈയിൽ കോഡ് എഴുതാൻ വിദൂരമായി ആക്‌സസ് ചെയ്യുക

പൈയിൽ നേരിട്ട് കോഡ് എഴുതുന്നതിനു പകരം, കീബോർഡുമായോ/മൗസുമായോ/മോണിറ്ററുമായോ ബന്ധിപ്പിക്കാതെ, 'ഹെഡ്‌ലെസ്' ആയി പ്രവർത്തിപ്പിക്കുകയും Visual Studio Code ഉപയോഗിച്ച് നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ നിന്ന് ക്രമീകരിക്കുകയും കോഡ് എഴുതുകയും ചെയ്യാം.

#### പൈ OS സജ്ജീകരിക്കുക

വിദൂരമായി കോഡ് എഴുതാൻ, SD കാർഡിൽ Pi OS ഇൻസ്റ്റാൾ ചെയ്തിരിക്കണം.

##### പ്രവർത്തനം - Pi OS സജ്ജീകരിക്കുക

ഹെഡ്‌ലെസ് Pi OS സജ്ജീകരിക്കുക.

1. ഡൗൺലോഡ് ചെയ്യുക **Raspberry Pi Imager** ഇതിൽ നിന്ന് [Raspberry Pi OS സോഫ്റ്റ്‌വെയർ പേജ്](https://www.raspberrypi.org/software/) എടുത്ത് ഇൻസ്റ്റാൾ ചെയ്യുക

1. ആവശ്യമെങ്കിൽ അഡാപ്റ്റർ ഉപയോഗിച്ച് SD കാർഡ് നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ ഇടുക

1. Raspberry Pi Imager തുറക്കുക

1. Raspberry Pi Imager-ൽ നിന്ന് **CHOOSE OS** ബട്ടൺ തിരഞ്ഞെടുക്കുക, തുടർന്ന് തിരഞ്ഞെടുക്കുക *Raspberry Pi OS (Other)*, എന്നതിനു ശേഷം *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite തിരഞ്ഞെടുത്തിരിക്കുന്ന Raspberry Pi Imager](../../../../../translated_images/ml/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite എന്നത് ഡെസ്‌ക്‌ടോപ്പ് UI-യോ UI അടിസ്ഥാനമാക്കിയുള്ള ഉപകരണങ്ങളോ ഇല്ലാത്ത Raspberry Pi OS പതിപ്പാണ്. ഹെഡ്‌ലെസ് പൈയ്ക്ക് ഇവ ആവശ്യമില്ല; ഇത് ഇൻസ്റ്റാളേഷൻ വലുപ്പം കുറയ്ക്കുകയും ബൂട്ട് സമയം വേഗത്തിലാക്കുകയും ചെയ്യുന്നു.

1. തിരഞ്ഞെടുക്കുക **CHOOSE STORAGE** ബട്ടൺ, തുടർന്ന് നിങ്ങളുടെ SD കാർഡ് തിരഞ്ഞെടുക്കുക

1. തുറക്കുക **Advanced Options** അമർത്തിക്കൊണ്ട് `Ctrl+Shift+X`. SD കാർഡിൽ Raspberry Pi OS എഴുതുന്നതിന് മുമ്പ് അതിൽ ചില ക്രമീകരണങ്ങൾ നടത്താൻ ഈ ഓപ്ഷനുകൾ അനുവദിക്കുന്നു.

    1. തിരഞ്ഞെടുക്കുക **Enable SSH** ചെക്ക്‌ബോക്സ്, കൂടാതെ `pi` ഉപയോക്താവിന് ഒരു പാസ്‌വേഡ് സജ്ജമാക്കുക. പിന്നീട് പൈയിലേക്ക് ലോഗിൻ ചെയ്യാൻ നിങ്ങൾ ഉപയോഗിക്കുന്ന പാസ്‌വേഡാണിത്.

    1. WiFi വഴി പൈയുമായി കണക്റ്റ് ചെയ്യാനാണ് ഉദ്ദേശിക്കുന്നതെങ്കിൽ, **Configure WiFi** ചെക്ക്‌ബോക്സ് തിരഞ്ഞെടുക്കുക; നിങ്ങളുടെ WiFi SSID-യും പാസ്‌വേഡും നൽകുക, കൂടാതെ നിങ്ങളുടെ WiFi രാജ്യവും തിരഞ്ഞെടുക്കുക. ethernet കേബിൾ ഉപയോഗിക്കുകയാണെങ്കിൽ ഇത് ചെയ്യേണ്ടതില്ല. നിങ്ങൾ കണക്റ്റ് ചെയ്യുന്ന നെറ്റ്‌വർക്ക് നിങ്ങളുടെ കമ്പ്യൂട്ടർ ഉപയോഗിക്കുന്ന അതേ നെറ്റ്‌വർക്കാണെന്ന് ഉറപ്പാക്കുക.

    1. തിരഞ്ഞെടുക്കുക **Set locale settings** ചെക്ക്‌ബോക്സ്, തുടർന്ന് നിങ്ങളുടെ രാജ്യവും സമയമേഖലയും സജ്ജമാക്കുക

    1. തിരഞ്ഞെടുക്കുക **SAVE** ബട്ടൺ

1. തിരഞ്ഞെടുക്കുക **WRITE** SD കാർഡിൽ OS എഴുതാനുള്ള ബട്ടൺ. macOS ഉപയോഗിക്കുകയാണെങ്കിൽ, ഡിസ്ക് ഇമേജുകൾ എഴുതുന്ന അടിസ്ഥാന ഉപകരണത്തിന് ഉയർന്ന അനുമതി ആവശ്യമായതിനാൽ നിങ്ങളുടെ പാസ്‌വേഡ് നൽകാൻ ആവശ്യപ്പെടും.

OS SD കാർഡിൽ എഴുതപ്പെടും. പൂർത്തിയായാൽ OS കാർഡ് പുറത്തെടുക്കുകയും നിങ്ങളെ അറിയിക്കുകയും ചെയ്യും. കമ്പ്യൂട്ടറിൽ നിന്ന് SD കാർഡ് എടുത്ത് പൈയിൽ ഇടുക, പൈയ്ക്ക് വൈദ്യുതി നൽകി ശരിയായി ബൂട്ട് ചെയ്യുന്നതിന് ഏകദേശം 2 മിനിറ്റ് കാത്തിരിക്കുക.

#### പൈയുമായി കണക്റ്റ് ചെയ്യുക

അടുത്ത ഘട്ടം പൈയെ വിദൂരമായി ആക്‌സസ് ചെയ്യുക എന്നതാണ്. ഇത് ഉപയോഗിച്ച് ചെയ്യാം `ssh`; macOS, Linux, Windows-ന്റെ പുതിയ പതിപ്പുകൾ എന്നിവയിൽ ഇത് ലഭ്യമാണ്.

##### പ്രവർത്തനം - പൈയുമായി കണക്റ്റ് ചെയ്യുക

പൈയെ വിദൂരമായി ആക്‌സസ് ചെയ്യുക.

1. Terminal അല്ലെങ്കിൽ Command Prompt തുറന്ന്, പൈയുമായി കണക്റ്റ് ചെയ്യാൻ താഴെയുള്ള കമാൻഡ് നൽകുക:

    ```sh
    ssh pi@raspberrypi.local
    ```

    നിങ്ങൾ Windows-ന്റെ പഴയ പതിപ്പാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, അതിൽ `ssh` ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ലായിരിക്കാം. അപ്പോൾ OpenSSH ഉപയോഗിക്കാം. ഇൻസ്റ്റാളേഷൻ നിർദ്ദേശങ്ങൾ [OpenSSH ഇൻസ്റ്റാളേഷൻ ഡോക്യുമെന്റേഷനിൽ](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. കാണാം. ഇത് പൈയുമായി കണക്റ്റ് ചെയ്ത് പാസ്‌വേഡ് ചോദിക്കണം.

    നിങ്ങളുടെ നെറ്റ്‌വർക്കിലെ കമ്പ്യൂട്ടറുകൾ കണ്ടെത്താൻ `<hostname>.local` ഉപയോഗിക്കുന്ന സൗകര്യം Linux-ലും Windows-ലും താരതമ്യേന അടുത്ത കാലത്താണ് ചേർത്തത്. Linux അല്ലെങ്കിൽ Windows ഉപയോഗിക്കുമ്പോൾ Hostname കണ്ടെത്താനായില്ലെന്ന പിശക് ലഭിക്കുകയാണെങ്കിൽ, ZeroConf നെറ്റ്‌വർക്കിംഗ് പ്രവർത്തനക്ഷമമാക്കാൻ അധിക സോഫ്റ്റ്‌വെയർ ഇൻസ്റ്റാൾ ചെയ്യണം (Apple ഇതിനെ Bonjour എന്നും വിളിക്കുന്നു):

    1. Linux ഉപയോഗിക്കുകയാണെങ്കിൽ, താഴെയുള്ള കമാൻഡ് ഉപയോഗിച്ച് Avahi ഇൻസ്റ്റാൾ ചെയ്യുക:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windows ഉപയോഗിക്കുകയാണെങ്കിൽ, ZeroConf പ്രവർത്തനക്ഷമമാക്കാനുള്ള എളുപ്പവഴി ഇത് ഇൻസ്റ്റാൾ ചെയ്യുന്നതാണ് [Windows-നുള്ള Bonjour Print Services](http://support.apple.com/kb/DL999). നിങ്ങൾക്ക് [Windows-നുള്ള iTunes](https://www.apple.com/itunes/download/) ഇൻസ്റ്റാൾ ചെയ്ത് ഈ ഉപകരണത്തിന്റെ പുതിയ പതിപ്പ് ലഭ്യമാക്കാനും കഴിയും (ഇത് ഒറ്റയ്ക്ക് ലഭ്യമല്ല).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager-ലെ Advanced Options-ൽ നിങ്ങൾ സജ്ജമാക്കിയ പാസ്‌വേഡ് നൽകുക

#### പൈയിൽ സോഫ്റ്റ്‌വെയർ ക്രമീകരിക്കുക

പൈയുമായി കണക്റ്റ് ചെയ്തുകഴിഞ്ഞാൽ, OS ഏറ്റവും പുതിയതാണെന്ന് ഉറപ്പാക്കുകയും Grove ഹാർഡ്‌വെയറുമായി ഇടപെടുന്ന വിവിധ ലൈബ്രറികളും ഉപകരണങ്ങളും ഇൻസ്റ്റാൾ ചെയ്യുകയും വേണം.

##### പ്രവർത്തനം - പൈയിൽ സോഫ്റ്റ്‌വെയർ ക്രമീകരിക്കുക

ഇൻസ്റ്റാൾ ചെയ്ത Pi സോഫ്റ്റ്‌വെയർ ക്രമീകരിച്ച് Grove ലൈബ്രറികൾ ഇൻസ്റ്റാൾ ചെയ്യുക.

1. നിങ്ങളുടെ `ssh` സെഷനിൽ നിന്ന്, പൈ അപ്‌ഡേറ്റ് ചെയ്ത് റീബൂട്ട് ചെയ്യാൻ താഴെയുള്ള കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    പൈ അപ്‌ഡേറ്റ് ചെയ്ത് റീബൂട്ട് ചെയ്യും. പൈ റീബൂട്ട് ചെയ്യുമ്പോൾ `ssh` സെഷൻ അവസാനിക്കും; അതിനാൽ ഏകദേശം 30 സെക്കൻഡ് കാത്തിരുന്ന ശേഷം വീണ്ടും കണക്റ്റ് ചെയ്യുക.

1. വീണ്ടും കണക്റ്റ് ചെയ്ത `ssh` സെഷനിൽ നിന്ന്, Grove ഹാർഡ്‌വെയറിന് ആവശ്യമായ എല്ലാ ലൈബ്രറികളും ഇൻസ്റ്റാൾ ചെയ്യാൻ താഴെയുള്ള കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കുക:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ഇത് Python പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യാൻ Git-ഉം Pip-ഉം ഇൻസ്റ്റാൾ ചെയ്തുകൊണ്ടാണ് ആരംഭിക്കുന്നത്.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. താഴെയുള്ള കമാൻഡ് പ്രവർത്തിപ്പിച്ച് പൈ റീബൂട്ട് ചെയ്യുക:

    ```sh
    sudo reboot
    ```

    പൈ റീബൂട്ട് ചെയ്യുമ്പോൾ `ssh` സെഷൻ അവസാനിക്കും. വീണ്ടും കണക്റ്റ് ചെയ്യേണ്ടതില്ല.

#### വിദൂര ആക്‌സസിനായി VS Code ക്രമീകരിക്കുക

പൈ ക്രമീകരിച്ചുകഴിഞ്ഞാൽ, Visual Studio Code ഉപയോഗിച്ച് അതിലേക്ക് കണക്റ്റ് ചെയ്യാം (VS Code) നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ നിന്ന് — Python-ൽ ഉപകരണ കോഡ് എഴുതാൻ നിങ്ങൾ ഉപയോഗിക്കുന്ന സൗജന്യ ഡെവലപ്പർ ടെക്സ്റ്റ് എഡിറ്ററാണിത്.

##### പ്രവർത്തനം - വിദൂര ആക്‌സസിനായി VS Code ക്രമീകരിക്കുക

ആവശ്യമായ സോഫ്റ്റ്‌വെയർ ഇൻസ്റ്റാൾ ചെയ്ത് നിങ്ങളുടെ പൈയിലേക്ക് വിദൂരമായി കണക്റ്റ് ചെയ്യുക.

1. താഴെക്കൊടുത്തിരിക്കുന്ന നിർദ്ദേശങ്ങൾ പാലിച്ച് നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ VS Code ഇൻസ്റ്റാൾ ചെയ്യുക [VS Code ഡോക്യുമെന്റേഷൻ](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ഇതിലെ നിർദ്ദേശങ്ങൾ പാലിക്കുക [SSH ഉപയോഗിച്ചുള്ള VS Code Remote Development ഡോക്യുമെന്റേഷൻ](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ആവശ്യമായ ഘടകങ്ങൾ ഇൻസ്റ്റാൾ ചെയ്യാൻ

1. അതേ നിർദ്ദേശങ്ങൾ പാലിച്ച് VS Code-നെ പൈയുമായി കണക്റ്റ് ചെയ്യുക

1. കണക്റ്റ് ചെയ്തുകഴിഞ്ഞാൽ, [വിപുലീകരണങ്ങൾ കൈകാര്യം ചെയ്യുന്നതിനുള്ള](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) നിർദ്ദേശങ്ങൾ പാലിച്ച് [Pylance വിപുലീകരണം](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) പൈയിൽ വിദൂരമായി ഇൻസ്റ്റാൾ ചെയ്യുക

## ഹലോ വേൾഡ്

പുതിയൊരു പ്രോഗ്രാമിംഗ് ഭാഷയിലോ സാങ്കേതികവിദ്യയിലോ തുടങ്ങുമ്പോൾ, `"Hello World"` പോലുള്ള ഒരു സന്ദേശം കാണിക്കുന്ന ചെറിയ ആപ്ലിക്കേഷനായ 'Hello World' ആപ്ലിക്കേഷൻ സൃഷ്ടിക്കുന്നത് പതിവാണ്. എല്ലാ ഉപകരണങ്ങളും ശരിയായി ക്രമീകരിച്ചിട്ടുണ്ടെന്ന് ഉറപ്പാക്കാനാണിത്.

പൈയ്ക്കായുള്ള Hello World ആപ്പ്, Python-ഉം Visual Studio Code-ഉം ശരിയായി ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ടെന്ന് ഉറപ്പാക്കും.

ഈ ആപ്പ് എന്ന ഫോൾഡറിലായിരിക്കും `nightlight`; ഈ അസൈൻമെന്റിന്റെ തുടർന്നുള്ള ഭാഗങ്ങളിൽ നൈറ്റ്‌ലൈറ്റ് ആപ്ലിക്കേഷൻ നിർമ്മിക്കാൻ വ്യത്യസ്ത കോഡുകൾ ഉപയോഗിച്ച് ഇതേ ഫോൾഡർ വീണ്ടും ഉപയോഗിക്കും.

### പ്രവർത്തനം - ഹലോ വേൾഡ്

Hello World ആപ്പ് സൃഷ്ടിക്കുക.

1. പൈയിൽ നേരിട്ടോ, അല്ലെങ്കിൽ നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ VS Code തുറന്ന് Remote SSH വിപുലീകരണം ഉപയോഗിച്ച് പൈയുമായി കണക്റ്റ് ചെയ്തോ ആരംഭിക്കുക

1. തിരഞ്ഞെടുത്ത് VS Code ടെർമിനൽ ആരംഭിക്കുക *ടെർമിനൽ -> പുതിയ ടെർമിനൽ, അല്ലെങ്കിൽ `` CTRL+` ``. അത് തുറക്കുമ്പോൾ `pi` ഉപയോക്താവിന്റെ ഹോം ഡയറക്ടറിയിലായിരിക്കും.

1. നിങ്ങളുടെ കോഡിനായി ഒരു ഡയറക്ടറി സൃഷ്ടിക്കാനും, അതിൽ `app.py` എന്ന പേരിലുള്ള ഒരു Python ഫയൽ സൃഷ്ടിക്കാനും താഴെക്കൊടുത്ത കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കുക:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. തിരഞ്ഞെടുത്ത് ഈ ഫോൾഡർ VS Code-ൽ തുറക്കുക *ഫയൽ -> തുറക്കുക...* എന്നിട്ട് *nightlight* ഫോൾഡർ തിരഞ്ഞെടുത്ത് **ശരി**

    ![nightlight ഫോൾഡർ കാണിക്കുന്ന VS Code തുറക്കൽ ഡയലോഗ്](../../../../../translated_images/ml/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. തുറക്കുക `app.py` ഫയൽ VS Code എക്സ്പ്ലോററിൽ നിന്ന് തുറന്ന് താഴെക്കൊടുത്ത കോഡ് ചേർക്കുക:

    ```python
    print('Hello World!')
    ```

    ഈ `print` ഫംഗ്ഷൻ അതിലേക്ക് കൈമാറുന്നതെന്തും കൺസോളിൽ പ്രദർശിപ്പിക്കുന്നു.

1. VS Code ടെർമിനലിൽ നിന്ന്, നിങ്ങളുടെ Python ആപ്പ് പ്രവർത്തിപ്പിക്കാൻ താഴെക്കൊടുത്തത് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    python app.py
    ```

    > 💁 ഈ കോഡ് പ്രവർത്തിപ്പിക്കാൻ നിങ്ങൾ വ്യക്തമായി `python3` വിളിക്കേണ്ടി വന്നേക്കാം; Python 3-നൊപ്പം Python 2-വും ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ടെങ്കിൽ ((ഏറ്റവും പുതിയ പതിപ്പ്)). Python 2 ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ടെങ്കിൽ, വിളിക്കുന്നത് `python` Python 3-ന് പകരം Python 2 ഉപയോഗിക്കും. സ്ഥിരസ്ഥിതിയായി, Raspberry Pi OS-ന്റെ ഏറ്റവും പുതിയ പതിപ്പുകളിൽ Python 3 മാത്രമേ ഇൻസ്റ്റാൾ ചെയ്തിട്ടുള്ളൂ.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ 'Hello World' പ്രോഗ്രാം വിജയകരമായിരുന്നു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->