# Raspberry Pi

ਇਹ [Raspberry Pi](https://raspberrypi.org) ਇੱਕ ਸਿੰਗਲ-ਬੋਰਡ ਕੰਪਿਊਟਰ ਹੈ। ਤੁਸੀਂ ਵੱਖ-ਵੱਖ ਡਿਵਾਈਸਾਂ ਅਤੇ ਈਕੋਸਿਸਟਮਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸੈਂਸਰ ਅਤੇ ਐਕਚੁਏਟਰ ਜੋੜ ਸਕਦੇ ਹੋ, ਅਤੇ ਇਹਨਾਂ ਪਾਠਾਂ ਲਈ ਅਸੀਂ ਇੱਕ ਹਾਰਡਵੇਅਰ ਈਕੋਸਿਸਟਮ ਵਰਤਾਂਗੇ ਜਿਸਨੂੰ [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਤੁਸੀਂ ਆਪਣੇ Pi ਲਈ ਕੋਡ ਲਿਖੋਗੇ ਅਤੇ Python ਦੀ ਵਰਤੋਂ ਕਰਕੇ Grove ਸੈਂਸਰਾਂ ਤੱਕ ਪਹੁੰਚੋਗੇ।

![ਇੱਕ Raspberry Pi 4](../../../../../translated_images/pa/raspberry-pi-4.fd4590d308c3d456.webp)

## ਸੈੱਟਅੱਪ

ਜੇਕਰ ਤੁਸੀਂ ਆਪਣੇ IoT ਹਾਰਡਵੇਅਰ ਵਜੋਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਹਾਡੇ ਕੋਲ ਦੋ ਚੋਣਾਂ ਹਨ—ਤੁਸੀਂ ਇਹ ਸਾਰੇ ਪਾਠ ਪੂਰੇ ਕਰ ਸਕਦੇ ਹੋ ਅਤੇ ਸਿੱਧਾ Pi ਉੱਤੇ ਕੋਡ ਲਿਖ ਸਕਦੇ ਹੋ, ਜਾਂ ਤੁਸੀਂ 'ਹੈੱਡਲੈੱਸ' Pi ਨਾਲ ਰਿਮੋਟ ਤੌਰ 'ਤੇ ਜੁੜ ਕੇ ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ ਕੋਡ ਲਿਖ ਸਕਦੇ ਹੋ।

ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਤੁਹਾਨੂੰ Grove Base Hat ਨੂੰ ਆਪਣੇ Pi ਨਾਲ ਜੋੜਨ ਦੀ ਵੀ ਲੋੜ ਹੈ।

### ਕੰਮ - ਸੈੱਟਅੱਪ

ਆਪਣੇ Pi ਉੱਤੇ Grove base hat ਲਗਾਓ ਅਤੇ Pi ਨੂੰ ਕੌਂਫਿਗਰ ਕਰੋ

1. Grove base hat ਨੂੰ ਆਪਣੇ Pi ਨਾਲ ਜੋੜੋ। ਹੈਟ ਦਾ ਸਾਕਟ Pi ਦੇ ਸਾਰੇ GPIO ਪਿਨਾਂ ਉੱਤੇ ਫਿੱਟ ਹੁੰਦਾ ਹੈ। ਇਸਨੂੰ ਪਿਨਾਂ ਉੱਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਹੇਠਾਂ ਸਰਕਾਓ ਤਾਂ ਜੋ ਇਹ ਬੇਸ ਉੱਤੇ ਮਜ਼ਬੂਤੀ ਨਾਲ ਬੈਠ ਜਾਵੇ। ਇਹ Pi ਦੇ ਉੱਪਰ ਬੈਠਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ਢੱਕ ਲੈਂਦਾ ਹੈ।

    ![Grove hat ਲਗਾਉਣਾ](../../../../../images/pi-grove-hat-fitting.gif)

1. ਫ਼ੈਸਲਾ ਕਰੋ ਕਿ ਤੁਸੀਂ ਆਪਣੇ Pi ਨੂੰ ਕਿਵੇਂ ਪ੍ਰੋਗਰਾਮ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਸੰਬੰਧਿਤ ਭਾਗ ਵੱਲ ਜਾਓ:

    * [ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰੋ](#work-directly-on-your-pi)
    * [Pi ਨੂੰ ਕੋਡ ਕਰਨ ਲਈ ਰਿਮੋਟ ਪਹੁੰਚ](#remote-access-to-code-the-pi)

### ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰੋ

ਜੇਕਰ ਤੁਸੀਂ ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ Raspberry Pi OS ਦਾ ਡੈਸਕਟਾਪ ਸੰਸਕਰਣ ਵਰਤ ਸਕਦੇ ਹੋ ਅਤੇ ਲੋੜੀਂਦੇ ਸਾਰੇ ਟੂਲ ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ।

#### ਕੰਮ - ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰੋ

ਵਿਕਾਸ ਲਈ ਆਪਣਾ Pi ਸੈੱਟ ਅੱਪ ਕਰੋ।

1. ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [Raspberry Pi ਸੈੱਟਅੱਪ ਗਾਈਡ](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ਆਪਣਾ Pi ਸੈੱਟ ਅੱਪ ਕਰਨ ਲਈ, ਇਸਨੂੰ ਕੀਬੋਰਡ ਨਾਲ ਜੋੜੋ/ਮਾਊਸ/ਮਾਨੀਟਰ, ਇਸਨੂੰ ਆਪਣੇ WiFi ਜਾਂ ਈਥਰਨੈੱਟ ਨੈੱਟਵਰਕ ਨਾਲ ਜੋੜੋ ਅਤੇ ਸਾਫ਼ਟਵੇਅਰ ਨੂੰ ਅੱਪਡੇਟ ਕਰੋ।

Grove ਸੈਂਸਰਾਂ ਅਤੇ ਐਕਚੁਏਟਰਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Pi ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ ਇੱਕ ਐਡੀਟਰ ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇਗੀ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ ਡਿਵਾਈਸ ਦਾ ਕੋਡ ਲਿਖ ਸਕੋ, ਅਤੇ Grove ਹਾਰਡਵੇਅਰ ਨਾਲ ਕੰਮ ਕਰਨ ਵਾਲੀਆਂ ਵੱਖ-ਵੱਖ ਲਾਇਬ੍ਰੇਰੀਆਂ ਅਤੇ ਟੂਲ ਵੀ ਇੰਸਟਾਲ ਕਰਨੇ ਹੋਣਗੇ।

1. ਜਦੋਂ ਤੁਹਾਡਾ Pi ਮੁੜ ਚਾਲੂ ਹੋ ਜਾਵੇ, ਤਾਂ ਉੱਪਰਲੇ ਮੀਨੂ ਬਾਰ ਵਿੱਚ **Terminal** ਆਈਕਨ ਉੱਤੇ ਕਲਿੱਕ ਕਰਕੇ ਟਰਮੀਨਲ ਚਲਾਓ, ਜਾਂ ਚੁਣੋ *ਮੀਨੂ -> ਸਹਾਇਕ ਉਪਕਰਣ -> Terminal*

1. OS ਅਤੇ ਇੰਸਟਾਲ ਕੀਤੇ ਸਾਫ਼ਟਵੇਅਰ ਨੂੰ ਅੱਪ-ਟੂ-ਡੇਟ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove ਹਾਰਡਵੇਅਰ ਲਈ ਲੋੜੀਂਦੀਆਂ ਸਾਰੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ਇਸ ਨਾਲ Python ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਲਈ Git ਦੇ ਨਾਲ Pip ਵੀ ਇੰਸਟਾਲ ਹੋਵੇਗਾ।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ਮੀਨੂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਜਾਂ Terminal ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ Pi ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ:

    ```sh
    sudo reboot
    ```

1. Pi ਦੇ ਮੁੜ ਚਾਲੂ ਹੋਣ ਤੋਂ ਬਾਅਦ, Terminal ਮੁੜ ਚਲਾਓ ਅਤੇ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — ਇਹ ਉਹ ਐਡੀਟਰ ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ Python ਵਿੱਚ ਆਪਣੀ ਡਿਵਾਈਸ ਦਾ ਕੋਡ ਲਿਖਣ ਲਈ ਕਰੋਗੇ।

    ```sh
    sudo apt install code
    ```

    ਇਸ ਦੇ ਇੰਸਟਾਲ ਹੋਣ ਤੋਂ ਬਾਅਦ, VS Code ਉੱਪਰਲੇ ਮੀਨੂ ਵਿੱਚ ਉਪਲਬਧ ਹੋਵੇਗਾ।

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance ਇੰਸਟਾਲ ਕਰੋ। ਇਹ VS Code ਲਈ ਇੱਕ ਐਕਸਟੈਂਸ਼ਨ ਹੈ ਜੋ Python ਭਾਸ਼ਾ ਲਈ ਸਹਾਇਤਾ ਦਿੰਦੀ ਹੈ। ਇਸ ਐਕਸਟੈਂਸ਼ਨ ਨੂੰ VS Code ਵਿੱਚ ਇੰਸਟਾਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ ਵੇਖੋ [Pylance ਐਕਸਟੈਂਸ਼ਨ ਦਸਤਾਵੇਜ਼](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ।

### Pi ਨੂੰ ਕੋਡ ਕਰਨ ਲਈ ਰਿਮੋਟ ਪਹੁੰਚ

ਸਿੱਧਾ Pi ਉੱਤੇ ਕੋਡ ਲਿਖਣ ਦੀ ਬਜਾਏ, ਇਸਨੂੰ 'ਹੈੱਡਲੈੱਸ' ਚਲਾਇਆ ਜਾ ਸਕਦਾ ਹੈ, ਯਾਨੀ ਇਹ ਕੀਬੋਰਡ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੁੰਦਾ/ਮਾਊਸ/ਜਾਂ ਮਾਨੀਟਰ, ਅਤੇ ਤੁਸੀਂ Visual Studio Code ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ ਇਸਨੂੰ ਕੌਂਫਿਗਰ ਕਰ ਸਕਦੇ ਹੋ ਅਤੇ ਇਸ ਉੱਤੇ ਕੋਡ ਲਿਖ ਸਕਦੇ ਹੋ।

#### Pi OS ਸੈੱਟ ਅੱਪ ਕਰੋ

ਰਿਮੋਟ ਤੌਰ 'ਤੇ ਕੋਡ ਲਿਖਣ ਲਈ, Pi OS ਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਇੰਸਟਾਲ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ।

##### ਕੰਮ - Pi OS ਸੈੱਟ ਅੱਪ ਕਰੋ

ਹੈੱਡਲੈੱਸ Pi OS ਸੈੱਟ ਅੱਪ ਕਰੋ।

1. ਡਾਊਨਲੋਡ ਕਰੋ **Raspberry Pi Imager** ਵਿੱਚੋਂ [Raspberry Pi OS ਸਾਫ਼ਟਵੇਅਰ ਪੰਨੇ](https://www.raspberrypi.org/software/) ਅਤੇ ਇਸਨੂੰ ਇੰਸਟਾਲ ਕਰੋ

1. ਆਪਣੇ ਕੰਪਿਊਟਰ ਵਿੱਚ SD ਕਾਰਡ ਪਾਓ; ਲੋੜ ਪਵੇ ਤਾਂ ਅਡੈਪਟਰ ਵਰਤੋ

1. Raspberry Pi Imager ਚਲਾਓ

1. Raspberry Pi Imager ਵਿੱਚੋਂ ਚੁਣੋ **CHOOSE OS** ਬਟਨ, ਫਿਰ ਚੁਣੋ *Raspberry Pi OS (Other)*, ਅਤੇ ਫਿਰ *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager, ਜਿਸ ਵਿੱਚ Raspberry Pi OS Lite ਚੁਣਿਆ ਹੋਇਆ ਹੈ](../../../../../translated_images/pa/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite, Raspberry Pi OS ਦਾ ਇੱਕ ਸੰਸਕਰਣ ਹੈ ਜਿਸ ਵਿੱਚ ਡੈਸਕਟਾਪ UI ਜਾਂ UI-ਆਧਾਰਿਤ ਟੂਲ ਨਹੀਂ ਹੁੰਦੇ। ਹੈੱਡਲੈੱਸ Pi ਲਈ ਇਹਨਾਂ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਅਤੇ ਇਸ ਨਾਲ ਇੰਸਟਾਲੇਸ਼ਨ ਛੋਟੀ ਤੇ ਬੂਟ ਹੋਣ ਦਾ ਸਮਾਂ ਘੱਟ ਹੁੰਦਾ ਹੈ।

1. ਚੁਣੋ **CHOOSE STORAGE** ਬਟਨ, ਫਿਰ ਆਪਣਾ SD ਕਾਰਡ ਚੁਣੋ

1. ਚਲਾਓ **Advanced Options** ਦਬਾ ਕੇ `Ctrl+Shift+X`। ਇਹ ਵਿਕਲਪ ਤੁਹਾਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਇਮੇਜ ਲਿਖਣ ਤੋਂ ਪਹਿਲਾਂ Raspberry Pi OS ਦੀਆਂ ਕੁਝ ਸੈਟਿੰਗਾਂ ਪਹਿਲਾਂ ਹੀ ਕੌਂਫਿਗਰ ਕਰਨ ਦਿੰਦੇ ਹਨ।

    1. ਚੈੱਕ ਕਰੋ **Enable SSH** ਚੈੱਕ ਬਾਕਸ, ਅਤੇ ਇਸ ਲਈ ਪਾਸਵਰਡ ਸੈੱਟ ਕਰੋ `pi` ਯੂਜ਼ਰ। ਇਹ ਉਹ ਪਾਸਵਰਡ ਹੈ ਜੋ ਤੁਸੀਂ ਬਾਅਦ ਵਿੱਚ Pi ਵਿੱਚ ਲੌਗ ਇਨ ਕਰਨ ਲਈ ਵਰਤੋਗੇ।

    1. ਜੇਕਰ ਤੁਸੀਂ WiFi ਰਾਹੀਂ Pi ਨਾਲ ਜੁੜਨ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋ, ਤਾਂ ਚੈੱਕ ਕਰੋ **Configure WiFi** ਚੈੱਕ ਬਾਕਸ, ਅਤੇ ਆਪਣਾ WiFi SSID ਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ, ਨਾਲ ਹੀ ਆਪਣਾ WiFi ਦੇਸ਼ ਚੁਣੋ। ਜੇਕਰ ਤੁਸੀਂ ਈਥਰਨੈੱਟ ਕੇਬਲ ਵਰਤੋਗੇ ਤਾਂ ਇਹ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਜਿਸ ਨੈੱਟਵਰਕ ਨਾਲ ਤੁਸੀਂ ਜੁੜ ਰਹੇ ਹੋ, ਉਹੀ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਨਾਲ ਵੀ ਜੁੜਿਆ ਹੋਵੇ।

    1. ਚੈੱਕ ਕਰੋ **Set locale settings** ਚੈੱਕ ਬਾਕਸ, ਅਤੇ ਆਪਣਾ ਦੇਸ਼ ਤੇ ਸਮਾਂ ਖੇਤਰ ਸੈੱਟ ਕਰੋ

    1. ਚੁਣੋ **SAVE** ਬਟਨ

1. ਚੁਣੋ **WRITE** ਬਟਨ, ਤਾਂ ਜੋ OS ਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਲਿਖਿਆ ਜਾ ਸਕੇ। ਜੇਕਰ ਤੁਸੀਂ macOS ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰਨ ਲਈ ਕਿਹਾ ਜਾਵੇਗਾ, ਕਿਉਂਕਿ ਡਿਸਕ ਇਮੇਜ ਲਿਖਣ ਵਾਲੇ ਅੰਦਰੂਨੀ ਟੂਲ ਨੂੰ ਵਿਸ਼ੇਸ਼ ਅਧਿਕਾਰਾਂ ਵਾਲੀ ਪਹੁੰਚ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।

OS ਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਲਿਖਿਆ ਜਾਵੇਗਾ ਅਤੇ ਮੁਕੰਮਲ ਹੋਣ 'ਤੇ OS ਕਾਰਡ ਨੂੰ ਬਾਹਰ ਕੱਢ ਦੇਵੇਗਾ ਤੇ ਤੁਹਾਨੂੰ ਸੂਚਿਤ ਕਰੇਗਾ। ਆਪਣੇ ਕੰਪਿਊਟਰ ਵਿੱਚੋਂ SD ਕਾਰਡ ਕੱਢੋ, ਇਸਨੂੰ Pi ਵਿੱਚ ਪਾਓ, Pi ਨੂੰ ਚਾਲੂ ਕਰੋ ਅਤੇ ਇਸਦੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੂਟ ਹੋਣ ਲਈ ਲਗਭਗ 2 ਮਿੰਟ ਉਡੀਕੋ।

#### Pi ਨਾਲ ਜੁੜੋ

ਅਗਲਾ ਕਦਮ Pi ਤੱਕ ਰਿਮੋਟ ਪਹੁੰਚ ਪ੍ਰਾਪਤ ਕਰਨਾ ਹੈ। ਤੁਸੀਂ ਇਹ ਇਸ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕਰ ਸਕਦੇ ਹੋ `ssh`ਜੋ macOS, Linux ਅਤੇ Windows ਦੇ ਨਵੇਂ ਸੰਸਕਰਣਾਂ ਵਿੱਚ ਉਪਲਬਧ ਹੈ।

##### ਕੰਮ - Pi ਨਾਲ ਜੁੜੋ

Pi ਤੱਕ ਰਿਮੋਟ ਪਹੁੰਚ ਪ੍ਰਾਪਤ ਕਰੋ।

1. Terminal ਜਾਂ Command Prompt ਚਲਾਓ ਅਤੇ Pi ਨਾਲ ਜੁੜਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦਰਜ ਕਰੋ:

    ```sh
    ssh pi@raspberrypi.local
    ```

    ਜੇਕਰ ਤੁਸੀਂ Windows ਦਾ ਕੋਈ ਪੁਰਾਣਾ ਸੰਸਕਰਣ ਵਰਤ ਰਹੇ ਹੋ ਜਿਸ ਵਿੱਚ `ssh` ਇੰਸਟਾਲ ਨਹੀਂ ਹੈ, ਤਾਂ ਤੁਸੀਂ OpenSSH ਵਰਤ ਸਕਦੇ ਹੋ। ਇੰਸਟਾਲੇਸ਼ਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਇੱਥੇ ਮਿਲਣਗੀਆਂ [OpenSSH ਇੰਸਟਾਲੇਸ਼ਨ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. ਇਸ ਨਾਲ ਤੁਹਾਡਾ Pi ਨਾਲ ਜੁੜ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਕੋਲੋਂ ਪਾਸਵਰਡ ਮੰਗਿਆ ਜਾਵੇਗਾ।

    ਨੈੱਟਵਰਕ ਉੱਤੇ ਕੰਪਿਊਟਰਾਂ ਨੂੰ ਲੱਭਣ ਲਈ `<hostname>.local` ਦੀ ਵਰਤੋਂ ਕਰਨਾ Linux ਅਤੇ Windows ਵਿੱਚ ਹਾਲ ਹੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕੀਤੀ ਗਈ ਸਹੂਲਤ ਹੈ। ਜੇਕਰ ਤੁਸੀਂ Linux ਜਾਂ Windows ਵਰਤ ਰਹੇ ਹੋ ਅਤੇ Hostname ਨਾ ਮਿਲਣ ਬਾਰੇ ਕੋਈ ਗਲਤੀ ਆਉਂਦੀ ਹੈ, ਤਾਂ ZeroConf ਨੈੱਟਵਰਕਿੰਗ ਚਾਲੂ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ ਵਾਧੂ ਸਾਫ਼ਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰਨਾ ਪਵੇਗਾ (ਜਿਸਨੂੰ Apple Bonjour ਵੀ ਕਹਿੰਦਾ ਹੈ):

    1. ਜੇਕਰ ਤੁਸੀਂ Linux ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Avahi ਇੰਸਟਾਲ ਕਰੋ:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. ਜੇਕਰ ਤੁਸੀਂ Windows ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ZeroConf ਚਾਲੂ ਕਰਨ ਦਾ ਸਭ ਤੋਂ ਸੌਖਾ ਤਰੀਕਾ ਇੰਸਟਾਲ ਕਰਨਾ ਹੈ [Windows ਲਈ Bonjour Print Services](http://support.apple.com/kb/DL999)। ਤੁਸੀਂ ਇਹ ਵੀ ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ [Windows ਲਈ iTunes](https://www.apple.com/itunes/download/) ਇਸ ਯੂਟਿਲਿਟੀ ਦਾ ਨਵਾਂ ਸੰਸਕਰਣ ਲੈਣ ਲਈ (ਜੋ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager ਦੇ Advanced Options ਵਿੱਚ ਸੈੱਟ ਕੀਤਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ

#### Pi ਉੱਤੇ ਸਾਫ਼ਟਵੇਅਰ ਕੌਂਫਿਗਰ ਕਰੋ

Pi ਨਾਲ ਜੁੜਨ ਤੋਂ ਬਾਅਦ, ਤੁਹਾਨੂੰ ਇਹ ਯਕੀਨੀ ਬਣਾਉਣਾ ਹੋਵੇਗਾ ਕਿ OS ਅੱਪ-ਟੂ-ਡੇਟ ਹੈ ਅਤੇ Grove ਹਾਰਡਵੇਅਰ ਨਾਲ ਕੰਮ ਕਰਨ ਵਾਲੀਆਂ ਵੱਖ-ਵੱਖ ਲਾਇਬ੍ਰੇਰੀਆਂ ਤੇ ਟੂਲ ਇੰਸਟਾਲ ਕਰਨੇ ਹੋਣਗੇ।

##### ਕੰਮ - Pi ਉੱਤੇ ਸਾਫ਼ਟਵੇਅਰ ਕੌਂਫਿਗਰ ਕਰੋ

ਇੰਸਟਾਲ ਕੀਤੇ Pi ਸਾਫ਼ਟਵੇਅਰ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰੋ ਅਤੇ Grove ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰੋ।

1. ਆਪਣੇ `ssh` ਸੈਸ਼ਨ ਵਿੱਚ, Pi ਨੂੰ ਅੱਪਡੇਟ ਕਰਨ ਅਤੇ ਫਿਰ ਮੁੜ ਚਾਲੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi ਅੱਪਡੇਟ ਹੋ ਕੇ ਮੁੜ ਚਾਲੂ ਹੋ ਜਾਵੇਗਾ। `ssh` Pi ਦੇ ਮੁੜ ਚਾਲੂ ਹੋਣ 'ਤੇ ਸੈਸ਼ਨ ਸਮਾਪਤ ਹੋ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਲਗਭਗ 30 ਸਕਿੰਟ ਉਡੀਕੋ ਅਤੇ ਫਿਰ ਮੁੜ ਜੁੜੋ।

1. ਮੁੜ ਜੁੜੇ ਹੋਏ `ssh` ਸੈਸ਼ਨ ਵਿੱਚ, Grove ਹਾਰਡਵੇਅਰ ਲਈ ਲੋੜੀਂਦੀਆਂ ਸਾਰੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ਇਸ ਨਾਲ Python ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਲਈ Git ਦੇ ਨਾਲ Pip ਵੀ ਇੰਸਟਾਲ ਹੋਵੇਗਾ।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ Pi ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ:

    ```sh
    sudo reboot
    ```

    ਤੁਹਾਡਾ `ssh` ਸੈਸ਼ਨ Pi ਦੇ ਮੁੜ ਚਾਲੂ ਹੋਣ 'ਤੇ ਸਮਾਪਤ ਹੋ ਜਾਵੇਗਾ। ਮੁੜ ਜੁੜਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

#### ਰਿਮੋਟ ਪਹੁੰਚ ਲਈ VS Code ਕੌਂਫਿਗਰ ਕਰੋ

Pi ਕੌਂਫਿਗਰ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਇਸ ਨਾਲ Visual Studio Code ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਜੁੜ ਸਕਦੇ ਹੋ (VS Code) ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ—ਇਹ ਇੱਕ ਮੁਫ਼ਤ ਡਿਵੈਲਪਰ ਟੈਕਸਟ ਐਡੀਟਰ ਹੈ, ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ Python ਵਿੱਚ ਆਪਣੀ ਡਿਵਾਈਸ ਦਾ ਕੋਡ ਲਿਖਣ ਲਈ ਕਰੋਗੇ।

##### ਕੰਮ - ਰਿਮੋਟ ਪਹੁੰਚ ਲਈ VS Code ਕੌਂਫਿਗਰ ਕਰੋ

ਲੋੜੀਂਦਾ ਸਾਫ਼ਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਆਪਣੇ Pi ਨਾਲ ਰਿਮੋਟ ਤੌਰ 'ਤੇ ਜੁੜੋ।

1. ਇਸ ਦੀ ਪਾਲਣਾ ਕਰਕੇ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ VS Code ਇੰਸਟਾਲ ਕਰੋ [VS Code ਦਸਤਾਵੇਜ਼](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [SSH ਦੀ ਵਰਤੋਂ ਕਰਕੇ VS Code Remote Development ਦਸਤਾਵੇਜ਼](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ਲੋੜੀਂਦੇ ਹਿੱਸੇ ਇੰਸਟਾਲ ਕਰਨ ਲਈ

1. ਉਹੀ ਹਦਾਇਤਾਂ ਅਪਣਾਉਂਦੇ ਹੋਏ, VS Code ਨੂੰ Pi ਨਾਲ ਜੋੜੋ

1. ਜੁੜ ਜਾਣ ਤੋਂ ਬਾਅਦ, ਇਨ੍ਹਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [ਐਕਸਟੈਂਸ਼ਨਾਂ ਦਾ ਪ੍ਰਬੰਧਨ](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ਦੀਆਂ ਹਦਾਇਤਾਂ ਤਾਂ ਜੋ ਇੰਸਟਾਲ ਕੀਤੀ ਜਾ ਸਕੇ [Pylance ਐਕਸਟੈਂਸ਼ਨ](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi ਉੱਤੇ ਰਿਮੋਟ ਤੌਰ 'ਤੇ

## ਹੈਲੋ ਵਰਲਡ

ਨਵੀਂ ਪ੍ਰੋਗਰਾਮਿੰਗ ਭਾਸ਼ਾ ਜਾਂ ਤਕਨਾਲੋਜੀ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਦੇ ਸਮੇਂ 'Hello World' ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਉਣਾ ਰਵਾਇਤੀ ਗੱਲ ਹੈ—ਇੱਕ ਛੋਟੀ ਐਪਲੀਕੇਸ਼ਨ ਜੋ ਇਸ ਤਰ੍ਹਾਂ ਦਾ ਟੈਕਸਟ ਦਿਖਾਉਂਦੀ ਹੈ `"Hello World"` ਇਹ ਦਿਖਾਉਣ ਲਈ ਕਿ ਸਾਰੇ ਟੂਲ ਠੀਕ ਤਰ੍ਹਾਂ ਕੌਂਫਿਗਰ ਕੀਤੇ ਗਏ ਹਨ।

Pi ਲਈ Hello World ਐਪ ਇਹ ਯਕੀਨੀ ਬਣਾਏਗੀ ਕਿ Python ਅਤੇ Visual Studio Code ਠੀਕ ਤਰ੍ਹਾਂ ਇੰਸਟਾਲ ਹਨ।

ਇਹ ਐਪ ਇੱਕ ਫੋਲਡਰ ਵਿੱਚ ਹੋਵੇਗੀ ਜਿਸਦਾ ਨਾਮ ਹੈ `nightlight`ਅਤੇ ਇਸ ਅਸਾਈਨਮੈਂਟ ਦੇ ਅਗਲੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਨਾਈਟਲਾਈਟ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਉਣ ਲਈ ਵੱਖ-ਵੱਖ ਕੋਡ ਨਾਲ ਇਸਨੂੰ ਮੁੜ ਵਰਤਿਆ ਜਾਵੇਗਾ।

### ਕੰਮ - ਹੈਲੋ ਵਰਲਡ

Hello World ਐਪ ਬਣਾਓ।

1. VS Code ਸਿੱਧਾ Pi ਉੱਤੇ ਚਲਾਓ, ਜਾਂ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਚਲਾ ਕੇ Remote SSH ਐਕਸਟੈਂਸ਼ਨ ਦੀ ਵਰਤੋਂ ਨਾਲ Pi ਨਾਲ ਜੁੜੋ

1. VS Code ਟਰਮੀਨਲ ਖੋਲ੍ਹਣ ਲਈ ਇਹ ਚੁਣੋ *Terminal -> New Terminal, ਜਾਂ ਦਬਾਓ `` CTRL+` ``. `pi` ਇਹ ਤੁਹਾਡੀ ਹੋਮ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ ਖੁੱਲ੍ਹੇਗਾ।

1. ਆਪਣੇ ਕੋਡ ਲਈ ਇੱਕ ਡਾਇਰੈਕਟਰੀ ਬਣਾਉਣ ਅਤੇ ਉਸ ਵਿੱਚ ਇਹ ਨਾਮ ਵਾਲੀ Python ਫ਼ਾਈਲ ਬਣਾਉਣ ਲਈ ਹੇਠ ਲਿਖੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ `app.py` ਉਸ ਡਾਇਰੈਕਟਰੀ ਦੇ ਅੰਦਰ:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. ਇਸ ਫੋਲਡਰ ਨੂੰ VS Code ਵਿੱਚ ਖੋਲ੍ਹਣ ਲਈ ਇਹ ਚੁਣੋ *File -> Open...* ਅਤੇ *nightlight* ਫੋਲਡਰ ਚੁਣੋ, ਫਿਰ **OK**

    ![nightlight ਫੋਲਡਰ ਦਿਖਾਉਂਦਾ VS Code ਖੋਲ੍ਹਣ ਵਾਲਾ ਡਾਇਲਾਗ](../../../../../translated_images/pa/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code ਐਕਸਪਲੋਰਰ ਵਿੱਚੋਂ `app.py` ਫ਼ਾਈਲ ਖੋਲ੍ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    print('Hello World!')
    ```

    ਇਹ `print` ਫੰਕਸ਼ਨ ਇਸਨੂੰ ਦਿੱਤੀ ਗਈ ਹਰ ਚੀਜ਼ ਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਛਾਪਦਾ ਹੈ।

1. ਆਪਣੀ Python ਐਪ ਚਲਾਉਣ ਲਈ VS Code ਟਰਮੀਨਲ ਤੋਂ ਹੇਠ ਲਿਖੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    python app.py
    ```

    > 💁 ਇਸ ਕੋਡ ਨੂੰ ਚਲਾਉਣ ਲਈ ਤੁਹਾਨੂੰ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ `python3` ਚਲਾਉਣ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ, ਜੇ Python 3 ਦੇ ਨਾਲ Python 2 ਵੀ ਇੰਸਟਾਲ ਹੈ (ਨਵੀਨਤਮ ਸੰਸਕਰਣ). ਜੇ Python2 ਇੰਸਟਾਲ ਹੈ, ਤਾਂ `python` ਚਲਾਉਣ ਨਾਲ Python 3 ਦੀ ਬਜਾਏ Python 2 ਵਰਤਿਆ ਜਾਵੇਗਾ। ਮੂਲ ਰੂਪ ਵਿੱਚ, Raspberry Pi OS ਦੇ ਨਵੀਨਤਮ ਸੰਸਕਰਣਾਂ ਵਿੱਚ ਸਿਰਫ਼ Python 3 ਹੀ ਇੰਸਟਾਲ ਹੁੰਦਾ ਹੈ।

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ 'Hello World' ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->