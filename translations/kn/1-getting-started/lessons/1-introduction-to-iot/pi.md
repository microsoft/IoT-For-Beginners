# Raspberry Pi

ಈ [Raspberry Pi](https://raspberrypi.org) ಒಂದು ಸಿಂಗಲ್-ಬೋರ್ಡ್ ಕಂಪ್ಯೂಟರ್ ಆಗಿದೆ. ವ್ಯಾಪಕ ಶ್ರೇಣಿಯ ಸಾಧನಗಳು ಮತ್ತು ಪರಿಸರ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಬಳಸಿಕೊಂಡು ನೀವು ಸೆನ್ಸರ್‌ಗಳು ಮತ್ತು ಆ್ಯಕ್ಚುವೇಟರ್‌ಗಳನ್ನು ಸೇರಿಸಬಹುದು. ಈ ಪಾಠಗಳಿಗಾಗಿ ನಾವು [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)ಎಂಬ ಹಾರ್ಡ್‌ವೇರ್ ಪರಿಸರ ವ್ಯವಸ್ಥೆಯನ್ನು ಬಳಸುತ್ತೇವೆ. ನೀವು ನಿಮ್ಮ Pi ಗಾಗಿ ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ ಮತ್ತು Python ಬಳಸಿ Grove ಸೆನ್ಸರ್‌ಗಳನ್ನು ಪ್ರವೇಶಿಸುತ್ತೀರಿ.

![Raspberry Pi 4](../../../../../translated_images/kn/raspberry-pi-4.fd4590d308c3d456.webp)

## ಸೆಟಪ್

ನಿಮ್ಮ IoT ಹಾರ್ಡ್‌ವೇರ್ ಆಗಿ Raspberry Pi ಬಳಸುತ್ತಿದ್ದರೆ, ನಿಮಗೆ ಎರಡು ಆಯ್ಕೆಗಳಿವೆ - ಈ ಎಲ್ಲಾ ಪಾಠಗಳನ್ನು ಅನುಸರಿಸಿ Pi ನಲ್ಲೇ ನೇರವಾಗಿ ಕೋಡ್ ಬರೆಯಬಹುದು, ಅಥವಾ 'ಹೆಡ್‌ಲೆಸ್' Pi ಗೆ ದೂರದಿಂದ ಸಂಪರ್ಕಿಸಿ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಿಂದ ಕೋಡ್ ಬರೆಯಬಹುದು.

ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು, Grove Base Hat ಅನ್ನು ನಿಮ್ಮ Pi ಗೆ ಸಂಪರ್ಕಿಸಬೇಕು.

### ಕಾರ್ಯ - ಸೆಟಪ್

ನಿಮ್ಮ Pi ನಲ್ಲಿ Grove base hat ಅನ್ನು ಸ್ಥಾಪಿಸಿ ಮತ್ತು Pi ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

1. Grove base hat ಅನ್ನು ನಿಮ್ಮ Pi ಗೆ ಸಂಪರ್ಕಿಸಿ. ಹ್ಯಾಟ್‌ನಲ್ಲಿರುವ ಸಾಕೆಟ್ Pi ನ ಎಲ್ಲಾ GPIO ಪಿನ್‌ಗಳ ಮೇಲೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ; ಅದು ಪಿನ್‌ಗಳ ಉದ್ದಕ್ಕೂ ಸಂಪೂರ್ಣವಾಗಿ ಕೆಳಕ್ಕೆ ಜಾರಿಬಂದು ಬೇಸ್ ಮೇಲೆ ದೃಢವಾಗಿ ಕುಳಿತುಕೊಳ್ಳುತ್ತದೆ. ಅದು Pi ಮೇಲೆ ಕುಳಿತು ಅದನ್ನು ಮುಚ್ಚುತ್ತದೆ.

    ![Grove hat ಅನ್ನು ಅಳವಡಿಸುವುದು](../../../../../images/pi-grove-hat-fitting.gif)

1. ನಿಮ್ಮ Pi ಅನ್ನು ಹೇಗೆ ಪ್ರೋಗ್ರಾಮ್ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸಿ ಮತ್ತು ಕೆಳಗಿನ ಸಂಬಂಧಿತ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ:

    * [ನಿಮ್ಮ Pi ನಲ್ಲೇ ನೇರವಾಗಿ ಕೆಲಸ ಮಾಡಿ](#work-directly-on-your-pi)
    * [Pi ಗೆ ಕೋಡ್ ಬರೆಯಲು ದೂರಸ್ಥ ಪ್ರವೇಶ](#remote-access-to-code-the-pi)

### ನಿಮ್ಮ Pi ನಲ್ಲೇ ನೇರವಾಗಿ ಕೆಲಸ ಮಾಡಿ

ನಿಮ್ಮ Pi ನಲ್ಲೇ ನೇರವಾಗಿ ಕೆಲಸ ಮಾಡಲು ಬಯಸಿದರೆ, Raspberry Pi OS ನ ಡೆಸ್ಕ್‌ಟಾಪ್ ಆವೃತ್ತಿಯನ್ನು ಬಳಸಬಹುದು ಮತ್ತು ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ಪರಿಕರಗಳನ್ನು ಸ್ಥಾಪಿಸಬಹುದು.

#### ಕಾರ್ಯ - ನಿಮ್ಮ Pi ನಲ್ಲೇ ನೇರವಾಗಿ ಕೆಲಸ ಮಾಡಿ

ಅಭಿವೃದ್ಧಿಗಾಗಿ ನಿಮ್ಮ Pi ಅನ್ನು ಸಿದ್ಧಪಡಿಸಿ.

1. ನಿಮ್ಮ Pi ಅನ್ನು ಸೆಟಪ್ ಮಾಡಲು [Raspberry Pi ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿ](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ಯಲ್ಲಿರುವ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ; ನಿಮ್ಮ Pi ಗೆ ಕೀಬೋರ್ಡ್/ಮೌಸ್/ಮತ್ತು ಮಾನಿಟರ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ, ಅದನ್ನು ನಿಮ್ಮ WiFi ಅಥವಾ ethernet ನೆಟ್‌ವರ್ಕ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ, ತದನಂತರ ಸಾಫ್ಟ್‌ವೇರ್ ಅನ್ನು ನವೀಕರಿಸಿ.

Grove ಸೆನ್ಸರ್‌ಗಳು ಮತ್ತು ಆ್ಯಕ್ಚುವೇಟರ್‌ಗಳನ್ನು ಬಳಸಿಕೊಂಡು Pi ಅನ್ನು ಪ್ರೋಗ್ರಾಮ್ ಮಾಡಲು, ಸಾಧನದ ಕೋಡ್ ಬರೆಯಲು ಎಡಿಟರ್ ಅನ್ನು ಸ್ಥಾಪಿಸಬೇಕು; Grove ಹಾರ್ಡ್‌ವೇರ್‌ನೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುವ ವಿವಿಧ ಲೈಬ್ರರಿಗಳು ಮತ್ತು ಪರಿಕರಗಳನ್ನೂ ಸ್ಥಾಪಿಸಬೇಕು.

1. ನಿಮ್ಮ Pi ಮರುಪ್ರಾರಂಭಗೊಂಡ ನಂತರ, ಮೇಲಿನ ಮೆನು ಬಾರ್‌ನಲ್ಲಿರುವ **ಟರ್ಮಿನಲ್** ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡುವ ಮೂಲಕ ಅಥವಾ *ಮೆನು -> ಪರಿಕರಗಳು -> ಟರ್ಮಿನಲ್*

1. ಐಕಾನ್ ಆಯ್ಕೆ ಮಾಡುವ ಮೂಲಕ Terminal ತೆರೆಯಿರಿ. OS ಮತ್ತು ಸ್ಥಾಪಿತ ಸಾಫ್ಟ್‌ವೇರ್ ನವೀಕೃತವಾಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove ಹಾರ್ಡ್‌ವೇರ್‌ಗೆ ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಗಳನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ಇದು Python ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಲು Git ಮತ್ತು Pip ಅನ್ನು ಮೊದಲು ಸ್ಥಾಪಿಸುತ್ತದೆ.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ಮೆನು ಬಳಸಿ ಅಥವಾ Terminal ನಲ್ಲಿ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ Pi ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ:

    ```sh
    sudo reboot
    ```

1. Pi ಮರುಪ್ರಾರಂಭಗೊಂಡ ನಂತರ, Terminal ಅನ್ನು ಮತ್ತೆ ತೆರೆಯಿರಿ ಮತ್ತು ಸ್ಥಾಪಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - Python ನಲ್ಲಿ ನಿಮ್ಮ ಸಾಧನದ ಕೋಡ್ ಬರೆಯಲು ನೀವು ಬಳಸುವ ಎಡಿಟರ್ ಇದು.

    ```sh
    sudo apt install code
    ```

    ಇದು ಸ್ಥಾಪನೆಯಾದ ನಂತರ, ಮೇಲಿನ ಮೆನುವಿನಿಂದ VS Code ಅನ್ನು ತೆರೆಯಬಹುದು.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance ಅನ್ನು ಸ್ಥಾಪಿಸಿ. ಇದು Python ಭಾಷೆಗೆ ಬೆಂಬಲ ಒದಗಿಸುವ VS Code ವಿಸ್ತರಣೆಯಾಗಿದೆ. ಈ ವಿಸ್ತರಣೆಯನ್ನು VS Code ನಲ್ಲಿ ಹೇಗೆ ಸ್ಥಾಪಿಸಬೇಕು ಎಂಬ ಸೂಚನೆಗಳಿಗಾಗಿ [Pylance ವಿಸ್ತರಣೆಯ ದಸ್ತಾವೇಜನ್ನು](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ನೋಡಿ.

### Pi ಗೆ ಕೋಡ್ ಬರೆಯಲು ದೂರಸ್ಥ ಪ್ರವೇಶ

Pi ನಲ್ಲೇ ನೇರವಾಗಿ ಕೋಡ್ ಬರೆಯುವ ಬದಲು, ಕೀಬೋರ್ಡ್‌ಗೆ ಸಂಪರ್ಕಿಸದ 'ಹೆಡ್‌ಲೆಸ್' ಸ್ಥಿತಿಯಲ್ಲಿ ಅದನ್ನು ಚಲಾಯಿಸಬಹುದು/ಮೌಸ್/ಅಥವಾ ಮಾನಿಟರ್ ಇಲ್ಲದೆ; ನಂತರ Visual Studio Code ಬಳಸಿ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಿಂದ ಅದನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ ಕೋಡ್ ಬರೆಯಬಹುದು.

#### Pi OS ಅನ್ನು ಸೆಟಪ್ ಮಾಡಿ

ದೂರದಿಂದ ಕೋಡ್ ಬರೆಯಲು, Pi OS ಅನ್ನು SD ಕಾರ್ಡ್‌ನಲ್ಲಿ ಸ್ಥಾಪಿಸಬೇಕು.

##### ಕಾರ್ಯ - Pi OS ಅನ್ನು ಸೆಟಪ್ ಮಾಡಿ

ಹೆಡ್‌ಲೆಸ್ Pi OS ಅನ್ನು ಸೆಟಪ್ ಮಾಡಿ.

1. ಇಂದ **Raspberry Pi Imager** ಅನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ [Raspberry Pi OS ಸಾಫ್ಟ್‌ವೇರ್ ಪುಟ](https://www.raspberrypi.org/software/) ಮತ್ತು ಅದನ್ನು ಸ್ಥಾಪಿಸಿ

1. ಅಗತ್ಯವಿದ್ದರೆ ಅಡಾಪ್ಟರ್ ಬಳಸಿ, SD ಕಾರ್ಡ್ ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಸೇರಿಸಿ

1. Raspberry Pi Imager ಅನ್ನು ತೆರೆಯಿರಿ

1. Raspberry Pi Imager ನಲ್ಲಿ **OS ಆಯ್ಕೆಮಾಡಿ** ಬಟನ್ ಆಯ್ಕೆಮಾಡಿ, ನಂತರ *Raspberry Pi OS (ಇತರೆ)*, ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ನಂತರ *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite ಆಯ್ಕೆಮಾಡಿರುವ Raspberry Pi Imager](../../../../../translated_images/kn/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite ಎಂಬುದು ಡೆಸ್ಕ್‌ಟಾಪ್ UI ಅಥವಾ UI ಆಧಾರಿತ ಪರಿಕರಗಳಿಲ್ಲದ Raspberry Pi OS ಆವೃತ್ತಿಯಾಗಿದೆ. ಹೆಡ್‌ಲೆಸ್ Pi ಗೆ ಇವು ಅಗತ್ಯವಿಲ್ಲ; ಈ ಆವೃತ್ತಿ ಸ್ಥಾಪನೆಗೆ ಕಡಿಮೆ ಸ್ಥಳ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಬೇಗ ಬೂಟ್ ಆಗುತ್ತದೆ.

1. ಆಯ್ಕೆಮಾಡಿ **ಸಂಗ್ರಹಣಾ ಸಾಧನ ಆಯ್ಕೆಮಾಡಿ** ಬಟನ್, ನಂತರ ನಿಮ್ಮ SD ಕಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ

1. ತೆರೆಯಿರಿ **ಮುಂಗಡ ಆಯ್ಕೆಗಳು** ಒತ್ತುವ ಮೂಲಕ `Ctrl+Shift+X`. ಈ ಆಯ್ಕೆಗಳು SD ಕಾರ್ಡ್‌ಗೆ ಇಮೇಜ್ ಬರೆಯುವ ಮೊದಲು Raspberry Pi OS ಅನ್ನು ಮುಂಚಿತವಾಗಿ ಕಾನ್ಫಿಗರ್ ಮಾಡಲು ಅನುಮತಿಸುತ್ತವೆ.

    1. ಆಯ್ಕೆಮಾಡಿ **SSH ಸಕ್ರಿಯಗೊಳಿಸಿ** ಚೆಕ್‌ಬಾಕ್ಸ್, ಮತ್ತು ಇದಕ್ಕಾಗಿ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ `pi` ಬಳಕೆದಾರ. ನಂತರ Pi ಗೆ ಲಾಗಿನ್ ಮಾಡಲು ನೀವು ಈ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸುತ್ತೀರಿ.

    1. WiFi ಮೂಲಕ Pi ಗೆ ಸಂಪರ್ಕಿಸಲು ಯೋಜಿಸುತ್ತಿದ್ದರೆ, **WiFi ಕಾನ್ಫಿಗರ್ ಮಾಡಿ** ಚೆಕ್‌ಬಾಕ್ಸ್ ಆಯ್ಕೆಮಾಡಿ; ನಿಮ್ಮ WiFi SSID ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ, ಜೊತೆಗೆ ನಿಮ್ಮ WiFi ದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ. Ethernet ಕೇಬಲ್ ಬಳಸುತ್ತಿದ್ದರೆ ಇದನ್ನು ಮಾಡಬೇಕಾಗಿಲ್ಲ. ನೀವು ಸಂಪರ್ಕಿಸುವ ನೆಟ್‌ವರ್ಕ್ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್ ಸಂಪರ್ಕಿಸಿರುವ ಅದೇ ನೆಟ್‌ವರ್ಕ್ ಆಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    1. ಆಯ್ಕೆಮಾಡಿ **ಸ್ಥಳೀಯ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಹೊಂದಿಸಿ** ಚೆಕ್‌ಬಾಕ್ಸ್, ಮತ್ತು ನಿಮ್ಮ ದೇಶ ಹಾಗೂ ಸಮಯ ವಲಯವನ್ನು ಹೊಂದಿಸಿ

    1. ಆಯ್ಕೆಮಾಡಿ **ಉಳಿಸಿ** ಬಟನ್

1. ಆಯ್ಕೆಮಾಡಿ **ಬರೆಯಿರಿ** ಬಟನ್ ಒತ್ತಿ SD ಕಾರ್ಡ್‌ಗೆ OS ಬರೆಯಿರಿ. ನೀವು macOS ಬಳಸುತ್ತಿದ್ದರೆ, ಡಿಸ್ಕ್ ಇಮೇಜ್ ಬರೆಯುವ ಮೂಲ ಉಪಕರಣಕ್ಕೆ ವಿಶೇಷ ಪ್ರವೇಶದ ಅಗತ್ಯವಿರುವುದರಿಂದ ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಲು ಕೇಳಲಾಗುತ್ತದೆ.

OS ಅನ್ನು SD ಕಾರ್ಡ್‌ಗೆ ಬರೆಯಲಾಗುತ್ತದೆ. ಪೂರ್ಣಗೊಂಡ ನಂತರ OS ಕಾರ್ಡ್ ಅನ್ನು ಹೊರಹಾಕುತ್ತದೆ ಮತ್ತು ನಿಮಗೆ ಸೂಚನೆ ನೀಡುತ್ತದೆ. ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಿಂದ SD ಕಾರ್ಡ್ ತೆಗೆದು, ಅದನ್ನು Pi ಗೆ ಸೇರಿಸಿ, Pi ಗೆ ವಿದ್ಯುತ್ ನೀಡಿ; ಅದು ಸರಿಯಾಗಿ ಬೂಟ್ ಆಗಲು ಸುಮಾರು 2 ನಿಮಿಷ ಕಾಯಿರಿ.

#### Pi ಗೆ ಸಂಪರ್ಕಿಸಿ

ಮುಂದಿನ ಹಂತವೆಂದರೆ Pi ಅನ್ನು ದೂರದಿಂದ ಪ್ರವೇಶಿಸುವುದು. ಇದಕ್ಕಾಗಿ ನೀವು `ssh`ಅನ್ನು ಬಳಸಬಹುದು; ಇದು macOS, Linux ಮತ್ತು Windows ನ ಇತ್ತೀಚಿನ ಆವೃತ್ತಿಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆ.

##### ಕಾರ್ಯ - Pi ಗೆ ಸಂಪರ್ಕಿಸಿ

Pi ಅನ್ನು ದೂರದಿಂದ ಪ್ರವೇಶಿಸಿ.

1. Terminal ಅಥವಾ Command Prompt ತೆರೆಯಿರಿ ಮತ್ತು Pi ಗೆ ಸಂಪರ್ಕಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ನಮೂದಿಸಿ:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Windows ನ ಹಳೆಯ ಆವೃತ್ತಿಯನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ಅದರಲ್ಲಿ `ssh` ಸ್ಥಾಪಿತವಾಗಿಲ್ಲದಿರಬಹುದು; ಅಂಥ ಸಂದರ್ಭದಲ್ಲಿ OpenSSH ಬಳಸಬಹುದು. ಸ್ಥಾಪನೆಯ ಸೂಚನೆಗಳನ್ನು [OpenSSH ಸ್ಥಾಪನೆಯ ದಸ್ತಾವೇಜಿನಲ್ಲಿ](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. ಕಾಣಬಹುದು. ಇದು ನಿಮ್ಮ Pi ಗೆ ಸಂಪರ್ಕಿಸಿ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳಬೇಕು.

    ನಿಮ್ಮ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿರುವ ಕಂಪ್ಯೂಟರ್‌ಗಳನ್ನು ಕಂಡುಹಿಡಿಯಲು `<hostname>.local` ಬಳಸುವ ಸಾಮರ್ಥ್ಯ Linux ಮತ್ತು Windows ಗೆ ಇತ್ತೀಚೆಗೆ ಸೇರಿಸಲಾಗಿದೆ. ನೀವು Linux ಅಥವಾ Windows ಬಳಸುತ್ತಿದ್ದರೆ ಮತ್ತು Hostname ಕಂಡುಬಂದಿಲ್ಲ ಎಂಬ ದೋಷಗಳು ಬಂದರೆ, ZeroConf ನೆಟ್‌ವರ್ಕಿಂಗ್ ಸಕ್ರಿಯಗೊಳಿಸಲು ಹೆಚ್ಚುವರಿ ಸಾಫ್ಟ್‌ವೇರ್ ಸ್ಥಾಪಿಸಬೇಕಾಗುತ್ತದೆ (ಇದನ್ನು Apple, Bonjour ಎಂದೂ ಕರೆಯುತ್ತದೆ):

    1. ನೀವು Linux ಬಳಸುತ್ತಿದ್ದರೆ, ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ Avahi ಸ್ಥಾಪಿಸಿ:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. ನೀವು Windows ಬಳಸುತ್ತಿದ್ದರೆ, ZeroConf ಸಕ್ರಿಯಗೊಳಿಸಲು ಅತ್ಯಂತ ಸುಲಭವಾದ ಮಾರ್ಗವೆಂದರೆ [Windows ಗಾಗಿ Bonjour Print Services](http://support.apple.com/kb/DL999)ಅನ್ನು ಸ್ಥಾಪಿಸುವುದು. ನೀವು [Windows ಗಾಗಿ iTunes](https://www.apple.com/itunes/download/) ಅನ್ನೂ ಸ್ಥಾಪಿಸಿ ಉಪಯುಕ್ತತೆಯ ಹೊಸ ಆವೃತ್ತಿಯನ್ನು ಪಡೆಯಬಹುದು (ಇದು ಪ್ರತ್ಯೇಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager ನ Advanced Options ನಲ್ಲಿ ನೀವು ಹೊಂದಿಸಿದ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ

#### Pi ನಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

Pi ಗೆ ಸಂಪರ್ಕಗೊಂಡ ನಂತರ, OS ನವೀಕೃತವಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬೇಕು ಮತ್ತು Grove ಹಾರ್ಡ್‌ವೇರ್‌ನೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುವ ವಿವಿಧ ಲೈಬ್ರರಿಗಳು ಹಾಗೂ ಪರಿಕರಗಳನ್ನು ಸ್ಥಾಪಿಸಬೇಕು.

##### ಕಾರ್ಯ - Pi ನಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

ಸ್ಥಾಪಿಸಲಾದ Pi ಸಾಫ್ಟ್‌ವೇರ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ ಮತ್ತು Grove ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಿ.

1. ನಿಮ್ಮ `ssh` ಸೆಷನ್‌ನಿಂದ, Pi ಅನ್ನು ನವೀಕರಿಸಿ ನಂತರ ಮರುಪ್ರಾರಂಭಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi ನವೀಕರಿಸಿ ಮರುಪ್ರಾರಂಭಗೊಳ್ಳುತ್ತದೆ. Pi ಮರುಪ್ರಾರಂಭಗೊಂಡಾಗ `ssh` ಸೆಷನ್ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ; ಆದ್ದರಿಂದ ಸುಮಾರು 30 ಸೆಕೆಂಡು ಕಾಯಿರಿ, ನಂತರ ಮತ್ತೆ ಸಂಪರ್ಕಿಸಿ.

1. ಮತ್ತೆ ಸಂಪರ್ಕಗೊಂಡ `ssh` ಸೆಷನ್‌ನಿಂದ, Grove ಹಾರ್ಡ್‌ವೇರ್‌ಗೆ ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಗಳನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ಇದು Python ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಲು Git ಮತ್ತು Pip ಅನ್ನು ಮೊದಲು ಸ್ಥಾಪಿಸುತ್ತದೆ.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ Pi ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಿ:

    ```sh
    sudo reboot
    ```

    ನಿಮ್ಮ `ssh` ಸೆಷನ್ Pi ಮರುಪ್ರಾರಂಭಗೊಂಡಾಗ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ. ಮತ್ತೆ ಸಂಪರ್ಕಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.

#### ದೂರಸ್ಥ ಪ್ರವೇಶಕ್ಕಾಗಿ VS Code ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

Pi ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ ನಂತರ, ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿರುವ Visual Studio Code ಬಳಸಿ ಅದಕ್ಕೆ ಸಂಪರ್ಕಿಸಬಹುದು (VS Code) ಇದು Python ನಲ್ಲಿ ನಿಮ್ಮ ಸಾಧನದ ಕೋಡ್ ಬರೆಯಲು ಬಳಸುವ ಉಚಿತ ಡೆವಲಪರ್ ಪಠ್ಯ ಎಡಿಟರ್ ಆಗಿದೆ.

##### ಕಾರ್ಯ - ದೂರಸ್ಥ ಪ್ರವೇಶಕ್ಕಾಗಿ VS Code ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ

ಅಗತ್ಯವಿರುವ ಸಾಫ್ಟ್‌ವೇರ್ ಅನ್ನು ಸ್ಥಾಪಿಸಿ ಮತ್ತು ನಿಮ್ಮ Pi ಗೆ ದೂರದಿಂದ ಸಂಪರ್ಕಿಸಿ.

1. ಈ ಕೆಳಗಿನ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ VS Code ಸ್ಥಾಪಿಸಿ [VS Code ದಸ್ತಾವೇಜು](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ಇಲ್ಲಿರುವ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ [SSH ಬಳಸಿ VS Code Remote Development ದಸ್ತಾವೇಜು](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ಅಗತ್ಯವಿರುವ ಘಟಕಗಳನ್ನು ಸ್ಥಾಪಿಸಲು

1. ಅದೇ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ, VS Code ಅನ್ನು Pi ಗೆ ಸಂಪರ್ಕಿಸಿ

1. ಸಂಪರ್ಕಗೊಂಡ ನಂತರ, ಈ ಕೆಳಗಿನ [ವಿಸ್ತರಣೆಗಳನ್ನು ನಿರ್ವಹಿಸುವ](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ [Pylance ವಿಸ್ತರಣೆ](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ಅನ್ನು Pi ಗೆ ದೂರದಿಂದ ಸ್ಥಾಪಿಸಿ

## ಹಲೋ ವರ್ಲ್ಡ್

ಹೊಸ ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ ಅಥವಾ ತಂತ್ರಜ್ಞಾನವನ್ನು ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸುವಾಗ, 'Hello World' ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸುವುದು ಸಂಪ್ರದಾಯವಾಗಿದೆ - ಇದು `"Hello World"` ಎಂಬ ಪಠ್ಯದಂತಹ ಯಾವುದನ್ನಾದರೂ ತೋರಿಸುವ ಸಣ್ಣ ಅಪ್ಲಿಕೇಶನ್; ಎಲ್ಲಾ ಪರಿಕರಗಳು ಸರಿಯಾಗಿ ಕಾನ್ಫಿಗರ್ ಆಗಿವೆಯೆಂದು ತೋರಿಸಲು ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.

Pi ಗಾಗಿ Hello World ಆ್ಯಪ್, Python ಮತ್ತು Visual Studio Code ಸರಿಯಾಗಿ ಸ್ಥಾಪಿತವಾಗಿವೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.

ಈ ಆ್ಯಪ್ `nightlight`ಎಂಬ ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುತ್ತದೆ; ಈ ಅಸೈನ್‌ಮೆಂಟ್‌ನ ಮುಂದಿನ ಭಾಗಗಳಲ್ಲಿ ರಾತ್ರಿ ದೀಪದ ಅಪ್ಲಿಕೇಶನ್ ನಿರ್ಮಿಸಲು ಬೇರೆ ಬೇರೆ ಕೋಡ್‌ಗಳೊಂದಿಗೆ ಇದನ್ನು ಮತ್ತೆ ಬಳಸಲಾಗುತ್ತದೆ.

### ಕಾರ್ಯ - ಹಲೋ ವರ್ಲ್ಡ್

Hello World ಆ್ಯಪ್ ರಚಿಸಿ.

1. Pi ನಲ್ಲೇ ನೇರವಾಗಿ VS Code ತೆರೆಯಿರಿ, ಅಥವಾ ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಅದನ್ನು ತೆರೆಯಿರಿ ಮತ್ತು Remote SSH ವಿಸ್ತರಣೆಯನ್ನು ಬಳಸಿ Pi ಗೆ ಸಂಪರ್ಕಿಸಿ

1. VS Code ಟರ್ಮಿನಲ್ ತೆರೆಯಲು *ಟರ್ಮಿನಲ್ -> ಹೊಸ ಟರ್ಮಿನಲ್ ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ `` CTRL+` ``. ಅದು ತೆರೆಯುವ ಸ್ಥಳ `pi` ಬಳಕೆದಾರರ ಹೋಮ್ ಡೈರೆಕ್ಟರಿಯಾಗಿದೆ.

1. ನಿಮ್ಮ ಕೋಡ್‌ಗಾಗಿ ಡೈರೆಕ್ಟರಿಯನ್ನು ರಚಿಸಲು ಮತ್ತು ಎಂಬ ಹೆಸರಿನ Python ಫೈಲ್ ಅನ್ನು ರಚಿಸಲು ಕೆಳಗಿನ ಆಜ್ಞೆಗಳನ್ನು ಚಲಾಯಿಸಿ `app.py` ಆ ಡೈರೆಕ್ಟರಿಯೊಳಗೆ:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. ಈ ಫೋಲ್ಡರ್ ಅನ್ನು VS Code ನಲ್ಲಿ ತೆರೆಯಲು *ಫೈಲ್ -> ತೆರೆ...* ಮತ್ತು *nightlight* ಫೋಲ್ಡರ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ, ನಂತರ **ಸರಿ**

    ![nightlight ಫೋಲ್ಡರ್ ತೋರಿಸುವ VS Code ತೆರೆಯುವ ಡೈಲಾಗ್](../../../../../translated_images/kn/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. ಈ `app.py` ಫೈಲ್ ಅನ್ನು VS Code ಎಕ್ಸ್‌ಪ್ಲೋರರ್‌ನಿಂದ ತೆರೆಯಿರಿ ಮತ್ತು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    print('Hello World!')
    ```

    ಈ `print` ಫಂಕ್ಷನ್‌ಗೆ ಪಾಸ್ ಮಾಡಲಾದ ಯಾವುದನ್ನಾದರೂ ಕನ್ಸೋಲ್‌ಗೆ ಮುದ್ರಿಸುತ್ತದೆ.

1. ನಿಮ್ಮ Python ಆ್ಯಪ್ ಅನ್ನು ಚಲಾಯಿಸಲು, VS Code ಟರ್ಮಿನಲ್‌ನಿಂದ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    python app.py
    ```

    > 💁 ನೀವು ಸ್ಪಷ್ಟವಾಗಿ `python3` ಅನ್ನು ಕರೆ ಮಾಡಿ ಈ ಕೋಡ್ ಚಲಾಯಿಸಬೇಕಾಗಬಹುದು, ನಿಮ್ಮಲ್ಲಿ Python 3 ಜೊತೆಗೆ Python 2 ಕೂಡ ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದ್ದರೆ ((ಇತ್ತೀಚಿನ ಆವೃತ್ತಿ)). ನಿಮ್ಮಲ್ಲಿ Python2 ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದ್ದರೆ, ಕರೆ ಮಾಡಿದಾಗ `python` Python 3 ಬದಲಿಗೆ Python 2 ಬಳಸುತ್ತದೆ. ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ, ಇತ್ತೀಚಿನ Raspberry Pi OS ಆವೃತ್ತಿಗಳಲ್ಲಿ Python 3 ಮಾತ್ರ ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿರುತ್ತದೆ.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ 'Hello World' ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->