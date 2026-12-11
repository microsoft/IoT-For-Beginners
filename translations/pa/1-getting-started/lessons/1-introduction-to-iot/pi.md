# Raspberry Pi

ਇੱਕ [Raspberry Pi](https://raspberrypi.org) ਇੱਕ ਸਿੰਗਲ-ਬੋਰਡ ਕੰਪਿਊਟਰ ਹੈ। ਤੁਸੀਂ ਕਈ ਤਰ੍ਹਾਂ ਦੇ ਡਿਵਾਈਸਾਂ ਅਤੇ ਈਕੋਸਿਸਟਮਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸੈਂਸਰ ਅਤੇ ਐਕਚੂਏਟਰ ਜੋੜ ਸਕਦੇ ਹੋ, ਅਤੇ ਇਨ੍ਹਾਂ ਪਾਠਾਂ ਲਈ ਅਸੀਂ ਇੱਕ ਹਾਰਡਵੇਅਰ ਈਕੋਸਿਸਟਮ ਵਰਤਾਂਗੇ ਜਿਸਨੂੰ [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਤੁਸੀਂ ਆਪਣੇ Pi ਲਈ ਕੋਡ ਲਿਖੋਗੇ ਅਤੇ Python ਦੀ ਵਰਤੋਂ ਕਰਕੇ Grove ਸੈਂਸਰਾਂ ਤੱਕ ਪਹੁੰਚ ਕਰੋਗੇ।

![Raspberry Pi 4](../../../../../translated_images/pa/raspberry-pi-4.fd4590d308c3d456.webp)

## ਸੈੱਟਅੱਪ

ਜੇਕਰ ਤੁਸੀਂ ਆਪਣੇ IoT ਹਾਰਡਵੇਅਰ ਵਜੋਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਹਾਡੇ ਕੋਲ ਦੋ ਚੋਣਾਂ ਹਨ - ਤੁਸੀਂ ਇਹ ਸਾਰੇ ਪਾਠ ਪੂਰੇ ਕਰਕੇ ਸਿੱਧਾ Pi ਉੱਤੇ ਕੋਡ ਲਿਖ ਸਕਦੇ ਹੋ, ਜਾਂ 'ਹੈੱਡਲੈੱਸ' Pi ਨਾਲ ਦੂਰੋਂ ਜੁੜ ਕੇ ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ ਕੋਡ ਲਿਖ ਸਕਦੇ ਹੋ।

ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਤੁਹਾਨੂੰ Grove Base Hat ਨੂੰ ਆਪਣੇ Pi ਨਾਲ ਜੋੜਨ ਦੀ ਵੀ ਲੋੜ ਹੈ।

### ਕੰਮ - ਸੈੱਟਅੱਪ

ਆਪਣੇ Pi ਉੱਤੇ Grove base hat ਲਗਾਓ ਅਤੇ Pi ਨੂੰ ਕੌਂਫਿਗਰ ਕਰੋ

1. Grove base hat ਨੂੰ ਆਪਣੇ Pi ਨਾਲ ਜੋੜੋ। Hat ਦਾ ਸਾਕਟ Pi ਦੇ ਸਾਰੇ GPIO ਪਿੰਨਾਂ ਉੱਤੇ ਫਿੱਟ ਹੁੰਦਾ ਹੈ। ਇਸਨੂੰ ਪਿੰਨਾਂ ਉੱਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਹੇਠਾਂ ਸਰਕਾਓ ਤਾਂ ਜੋ ਇਹ ਬੇਸ ਉੱਤੇ ਮਜ਼ਬੂਤੀ ਨਾਲ ਬੈਠ ਜਾਵੇ। ਇਹ Pi ਉੱਤੇ ਬੈਠ ਕੇ ਉਸਨੂੰ ਢੱਕ ਲੈਂਦਾ ਹੈ।

    ![Grove hat ਲਗਾਉਣਾ](../../../../../images/pi-grove-hat-fitting.gif)

1. ਤੈਅ ਕਰੋ ਕਿ ਤੁਸੀਂ ਆਪਣੇ Pi ਨੂੰ ਕਿਵੇਂ ਪ੍ਰੋਗਰਾਮ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤੇ ਸੰਬੰਧਿਤ ਭਾਗ ਉੱਤੇ ਜਾਓ:

    * [ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰੋ](#work-directly-on-your-pi)
    * [Pi ਲਈ ਕੋਡ ਲਿਖਣ ਵਾਸਤੇ ਦੂਰੋਂ ਪਹੁੰਚ](#remote-access-to-code-the-pi)

### ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰੋ

ਜੇਕਰ ਤੁਸੀਂ ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ Raspberry Pi OS ਦਾ ਡੈਸਕਟਾਪ ਵਰਜਨ ਵਰਤ ਸਕਦੇ ਹੋ ਅਤੇ ਲੋੜੀਂਦੇ ਸਾਰੇ ਟੂਲ ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ।

#### ਕੰਮ - ਸਿੱਧਾ ਆਪਣੇ Pi ਉੱਤੇ ਕੰਮ ਕਰੋ

ਵਿਕਾਸ ਲਈ ਆਪਣਾ Pi ਸੈੱਟ ਅੱਪ ਕਰੋ।

1. ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [Raspberry Pi ਸੈੱਟਅੱਪ ਗਾਈਡ](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ਆਪਣਾ Pi ਸੈੱਟ ਅੱਪ ਕਰਨ ਲਈ, ਇਸਨੂੰ ਕੀਬੋਰਡ ਨਾਲ ਜੋੜੋ/ਮਾਊਸ/ਮਾਨੀਟਰ ਨਾਲ ਜੋੜੋ, ਇਸਨੂੰ ਆਪਣੇ WiFi ਜਾਂ ਈਥਰਨੈੱਟ ਨੈੱਟਵਰਕ ਨਾਲ ਕਨੈਕਟ ਕਰੋ ਅਤੇ ਸਾਫਟਵੇਅਰ ਅੱਪਡੇਟ ਕਰੋ।

Grove ਸੈਂਸਰਾਂ ਅਤੇ ਐਕਚੂਏਟਰਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Pi ਲਈ ਪ੍ਰੋਗਰਾਮ ਲਿਖਣ ਵਾਸਤੇ, ਤੁਹਾਨੂੰ ਡਿਵਾਈਸ ਕੋਡ ਲਿਖਣ ਲਈ ਇੱਕ ਐਡੀਟਰ ਅਤੇ Grove ਹਾਰਡਵੇਅਰ ਨਾਲ ਕੰਮ ਕਰਨ ਵਾਲੀਆਂ ਵੱਖ-ਵੱਖ ਲਾਇਬ੍ਰੇਰੀਆਂ ਅਤੇ ਟੂਲ ਇੰਸਟਾਲ ਕਰਨੇ ਪੈਣਗੇ।

1. ਤੁਹਾਡਾ Pi ਮੁੜ ਚਾਲੂ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ, ਉੱਪਰਲੀ ਮੀਨੂ ਬਾਰ ਵਿੱਚ **ਟਰਮੀਨਲ** ਆਈਕਨ ਉੱਤੇ ਕਲਿੱਕ ਕਰਕੇ Terminal ਖੋਲ੍ਹੋ, ਜਾਂ ਚੁਣੋ *ਮੀਨੂ -> ਸਹਾਇਕ ਉਪਕਰਣ -> ਟਰਮੀਨਲ*

1. OS ਅਤੇ ਇੰਸਟਾਲ ਕੀਤੇ ਸਾਫਟਵੇਅਰ ਨੂੰ ਅੱਪ-ਟੂ-ਡੇਟ ਰੱਖਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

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

    ਇਸ ਨਾਲ Git ਇੰਸਟਾਲ ਹੋਣਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ Python ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਲਈ Pip ਵੀ ਇੰਸਟਾਲ ਹੁੰਦਾ ਹੈ।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ਮੀਨੂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਜਾਂ Terminal ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ Pi ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ:

    ```sh
    sudo reboot
    ```

1. Pi ਮੁੜ ਚਾਲੂ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ, Terminal ਨੂੰ ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ ਅਤੇ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - ਇਹ ਉਹ ਐਡੀਟਰ ਹੈ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ Python ਵਿੱਚ ਆਪਣੇ ਡਿਵਾਈਸ ਦਾ ਕੋਡ ਲਿਖੋਗੇ।

    ```sh
    sudo apt install code
    ```

    ਇਹ ਇੰਸਟਾਲ ਹੋਣ ਤੋਂ ਬਾਅਦ, VS Code ਉੱਪਰਲੀ ਮੀਨੂ ਵਿੱਚੋਂ ਖੋਲ੍ਹਿਆ ਜਾ ਸਕੇਗਾ।

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance ਇੰਸਟਾਲ ਕਰੋ। ਇਹ VS Code ਲਈ ਇੱਕ ਐਕਸਟੈਂਸ਼ਨ ਹੈ ਜੋ Python ਭਾਸ਼ਾ ਲਈ ਸਹਾਇਤਾ ਦਿੰਦੀ ਹੈ। ਹਦਾਇਤਾਂ ਲਈ [Pylance ਐਕਸਟੈਂਸ਼ਨ ਦੇ ਦਸਤਾਵੇਜ਼](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ਵੇਖੋ ਕਿ VS Code ਵਿੱਚ ਇਹ ਐਕਸਟੈਂਸ਼ਨ ਕਿਵੇਂ ਇੰਸਟਾਲ ਕਰਨੀ ਹੈ।

### Pi ਲਈ ਕੋਡ ਲਿਖਣ ਵਾਸਤੇ ਦੂਰੋਂ ਪਹੁੰਚ

ਸਿੱਧਾ Pi ਉੱਤੇ ਕੋਡ ਲਿਖਣ ਦੀ ਬਜਾਏ, ਇਸਨੂੰ 'ਹੈੱਡਲੈੱਸ' ਚਲਾਇਆ ਜਾ ਸਕਦਾ ਹੈ, ਮਤਲਬ ਕਿ ਇਹ ਕੀਬੋਰਡ ਨਾਲ ਜੁੜਿਆ ਨਹੀਂ ਹੁੰਦਾ/ਮਾਊਸ/ਜਾਂ ਮਾਨੀਟਰ ਨਾਲ, ਅਤੇ ਇਸਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ ਕੌਂਫਿਗਰ ਕਰਕੇ ਇਸ ਉੱਤੇ ਕੋਡ ਲਿਖਿਆ ਜਾ ਸਕਦਾ ਹੈ; ਇਸ ਲਈ Visual Studio Code ਵਰਤੋ।

#### Pi OS ਸੈੱਟ ਅੱਪ ਕਰੋ

ਦੂਰੋਂ ਕੋਡ ਲਿਖਣ ਲਈ, Pi OS ਨੂੰ SD Card ਉੱਤੇ ਇੰਸਟਾਲ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ।

##### ਕੰਮ - Pi OS ਸੈੱਟ ਅੱਪ ਕਰੋ

ਹੈੱਡਲੈੱਸ Pi OS ਸੈੱਟ ਅੱਪ ਕਰੋ।

1. ਡਾਊਨਲੋਡ ਕਰੋ **Raspberry Pi Imager** ਤੋਂ [Raspberry Pi OS ਸਾਫਟਵੇਅਰ ਪੰਨਾ](https://www.raspberrypi.org/software/) ਅਤੇ ਇਸਨੂੰ ਇੰਸਟਾਲ ਕਰੋ

1. ਆਪਣੇ ਕੰਪਿਊਟਰ ਵਿੱਚ SD ਕਾਰਡ ਪਾਓ; ਲੋੜ ਪੈਣ 'ਤੇ ਅਡੈਪਟਰ ਵਰਤੋ

1. Raspberry Pi Imager ਖੋਲ੍ਹੋ

1. Raspberry Pi Imager ਵਿੱਚੋਂ **OS ਚੁਣੋ** ਬਟਨ ਚੁਣੋ, ਫਿਰ ਚੁਣੋ *Raspberry Pi OS (ਹੋਰ)*, ਅਤੇ ਫਿਰ ਚੁਣੋ *Raspberry Pi OS Lite (32-ਬਿੱਟ)*

    ![Raspberry Pi Imager ਵਿੱਚ Raspberry Pi OS Lite ਚੁਣਿਆ ਹੋਇਆ](../../../../../translated_images/pa/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite, Raspberry Pi OS ਦਾ ਉਹ ਵਰਜਨ ਹੈ ਜਿਸ ਵਿੱਚ ਡੈਸਕਟਾਪ UI ਜਾਂ UI-ਅਧਾਰਿਤ ਟੂਲ ਨਹੀਂ ਹਨ। ਹੈੱਡਲੈੱਸ Pi ਲਈ ਇਹਨਾਂ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਕਰਕੇ ਇੰਸਟਾਲੇਸ਼ਨ ਛੋਟੀ ਅਤੇ ਬੂਟ ਹੋਣ ਦਾ ਸਮਾਂ ਤੇਜ਼ ਹੁੰਦਾ ਹੈ।

1. ਚੁਣੋ **ਸਟੋਰੇਜ ਚੁਣੋ** ਬਟਨ, ਫਿਰ ਆਪਣਾ SD ਕਾਰਡ ਚੁਣੋ

1. ਖੋਲ੍ਹੋ **ਉੱਨਤ ਵਿਕਲਪ** ਦਬਾ ਕੇ `Ctrl+Shift+X`। ਇਹ ਵਿਕਲਪ SD ਕਾਰਡ ਉੱਤੇ ਇਮੇਜ ਲਿਖਣ ਤੋਂ ਪਹਿਲਾਂ Raspberry Pi OS ਦੀ ਕੁਝ ਮੁੱਢਲੀ ਕੌਂਫਿਗਰੇਸ਼ਨ ਕਰਨ ਦਿੰਦੇ ਹਨ।

    1. ਚੈੱਕ ਕਰੋ **SSH ਚਾਲੂ ਕਰੋ** ਚੈੱਕਬਾਕਸ, ਅਤੇ ਲਈ ਪਾਸਵਰਡ ਸੈੱਟ ਕਰੋ `pi` ਯੂਜ਼ਰ। ਇਹ ਉਹ ਪਾਸਵਰਡ ਹੈ ਜੋ ਤੁਸੀਂ ਬਾਅਦ ਵਿੱਚ Pi ਵਿੱਚ ਲੌਗ ਇਨ ਕਰਨ ਲਈ ਵਰਤੋਗੇ।

    1. ਜੇਕਰ ਤੁਸੀਂ WiFi ਰਾਹੀਂ Pi ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋ, ਤਾਂ ਚੈੱਕ ਕਰੋ **WiFi ਕੌਂਫਿਗਰ ਕਰੋ** ਚੈੱਕਬਾਕਸ, ਅਤੇ ਆਪਣਾ WiFi SSID ਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ, ਨਾਲ ਹੀ ਆਪਣਾ WiFi ਦੇਸ਼ ਚੁਣੋ। ਜੇਕਰ ਤੁਸੀਂ ਈਥਰਨੈੱਟ ਕੇਬਲ ਵਰਤੋਗੇ ਤਾਂ ਇਹ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ ਉਸੇ ਨੈੱਟਵਰਕ ਨਾਲ ਕਨੈਕਟ ਹੋ ਜਿਸ ਉੱਤੇ ਤੁਹਾਡਾ ਕੰਪਿਊਟਰ ਹੈ।

    1. ਚੈੱਕ ਕਰੋ **ਲੋਕੇਲ ਸੈਟਿੰਗਾਂ ਸੈੱਟ ਕਰੋ** ਚੈੱਕਬਾਕਸ, ਅਤੇ ਆਪਣਾ ਦੇਸ਼ ਤੇ ਸਮਾਂ ਖੇਤਰ ਸੈੱਟ ਕਰੋ

    1. ਚੁਣੋ **ਸੰਭਾਲੋ** ਬਟਨ

1. ਚੁਣੋ **ਲਿਖੋ** ਬਟਨ ਨਾਲ OS ਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਲਿਖੋ। ਜੇਕਰ ਤੁਸੀਂ macOS ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਹਾਨੂੰ ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰਨ ਲਈ ਕਿਹਾ ਜਾਵੇਗਾ, ਕਿਉਂਕਿ ਡਿਸਕ ਇਮੇਜ ਲਿਖਣ ਵਾਲੇ ਅੰਦਰੂਨੀ ਟੂਲ ਨੂੰ ਵਿਸ਼ੇਸ਼ ਅਧਿਕਾਰਾਂ ਵਾਲੀ ਪਹੁੰਚ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।

OS ਨੂੰ SD ਕਾਰਡ ਉੱਤੇ ਲਿਖਿਆ ਜਾਵੇਗਾ ਅਤੇ ਪੂਰਾ ਹੋਣ ਤੋਂ ਬਾਅਦ OS ਕਾਰਡ ਨੂੰ ਬਾਹਰ ਕੱਢ ਦੇਵੇਗਾ ਅਤੇ ਤੁਹਾਨੂੰ ਸੂਚਿਤ ਕਰੇਗਾ। ਆਪਣੇ ਕੰਪਿਊਟਰ ਵਿੱਚੋਂ SD ਕਾਰਡ ਕੱਢੋ, ਇਸਨੂੰ Pi ਵਿੱਚ ਪਾਓ, Pi ਨੂੰ ਚਾਲੂ ਕਰੋ ਅਤੇ ਇਸਦੇ ਠੀਕ ਤਰ੍ਹਾਂ ਬੂਟ ਹੋਣ ਲਈ ਲਗਭਗ 2 ਮਿੰਟ ਉਡੀਕੋ।

#### Pi ਨਾਲ ਕਨੈਕਟ ਕਰੋ

ਅਗਲਾ ਕਦਮ Pi ਤੱਕ ਦੂਰੋਂ ਪਹੁੰਚਣਾ ਹੈ। ਤੁਸੀਂ ਇਹ ਵਰਤ ਕੇ ਕਰ ਸਕਦੇ ਹੋ `ssh`, ਜੋ macOS, Linux ਅਤੇ Windows ਦੇ ਹਾਲੀਆ ਵਰਜਨਾਂ ਉੱਤੇ ਉਪਲਬਧ ਹੈ।

##### ਕੰਮ - Pi ਨਾਲ ਕਨੈਕਟ ਕਰੋ

Pi ਤੱਕ ਦੂਰੋਂ ਪਹੁੰਚੋ।

1. Terminal ਜਾਂ Command Prompt ਖੋਲ੍ਹੋ ਅਤੇ Pi ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦਰਜ ਕਰੋ:

    ```sh
    ssh pi@raspberrypi.local
    ```

    ਜੇਕਰ ਤੁਸੀਂ Windows ਦਾ ਪੁਰਾਣਾ ਵਰਜਨ ਵਰਤ ਰਹੇ ਹੋ ਜਿਸ ਵਿੱਚ `ssh` ਇੰਸਟਾਲ ਨਹੀਂ ਹੈ, ਤਾਂ ਤੁਸੀਂ OpenSSH ਵਰਤ ਸਕਦੇ ਹੋ। ਇੰਸਟਾਲੇਸ਼ਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਇੱਥੇ ਮਿਲਣਗੀਆਂ [OpenSSH ਇੰਸਟਾਲੇਸ਼ਨ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. ਇਸ ਨਾਲ ਤੁਹਾਡਾ Pi ਕਨੈਕਟ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਇਹ ਪਾਸਵਰਡ ਪੁੱਛੇਗਾ।

    ਆਪਣੇ ਨੈੱਟਵਰਕ ਉੱਤੇ ਕੰਪਿਊਟਰਾਂ ਨੂੰ ਲੱਭਣ ਲਈ `<hostname>.local` ਦੀ ਵਰਤੋਂ ਕਰਨਾ Linux ਅਤੇ Windows ਵਿੱਚ ਕਾਫ਼ੀ ਨਵੀਂ ਸਹੂਲਤ ਹੈ। ਜੇਕਰ ਤੁਸੀਂ Linux ਜਾਂ Windows ਵਰਤ ਰਹੇ ਹੋ ਅਤੇ Hostname ਨਾ ਲੱਭਣ ਬਾਰੇ ਕੋਈ ਗਲਤੀ ਆਉਂਦੀ ਹੈ, ਤਾਂ ZeroConf ਨੈੱਟਵਰਕਿੰਗ ਚਾਲੂ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ ਵਾਧੂ ਸਾਫਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰਨਾ ਪਵੇਗਾ (ਜਿਸਨੂੰ Apple Bonjour ਵੀ ਕਹਿੰਦਾ ਹੈ):

    1. ਜੇਕਰ ਤੁਸੀਂ Linux ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ Avahi ਇੰਸਟਾਲ ਕਰੋ:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. ਜੇਕਰ ਤੁਸੀਂ Windows ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ZeroConf ਚਾਲੂ ਕਰਨ ਦਾ ਸਭ ਤੋਂ ਆਸਾਨ ਤਰੀਕਾ ਇੰਸਟਾਲ ਕਰਨਾ ਹੈ [Windows ਲਈ Bonjour Print Services](http://support.apple.com/kb/DL999)। ਤੁਸੀਂ ਇਹ ਵੀ ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ [Windows ਲਈ iTunes](https://www.apple.com/itunes/download/) ਇਸ ਯੂਟਿਲਿਟੀ ਦਾ ਨਵਾਂ ਵਰਜਨ ਲੈਣ ਲਈ (ਜੋ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager ਦੇ Advanced Options ਵਿੱਚ ਸੈੱਟ ਕੀਤਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ

#### Pi ਉੱਤੇ ਸਾਫਟਵੇਅਰ ਕੌਂਫਿਗਰ ਕਰੋ

Pi ਨਾਲ ਕਨੈਕਟ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਹਾਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣਾ ਚਾਹੀਦਾ ਹੈ ਕਿ OS ਅੱਪ-ਟੂ-ਡੇਟ ਹੈ ਅਤੇ Grove ਹਾਰਡਵੇਅਰ ਨਾਲ ਕੰਮ ਕਰਨ ਵਾਲੀਆਂ ਵੱਖ-ਵੱਖ ਲਾਇਬ੍ਰੇਰੀਆਂ ਤੇ ਟੂਲ ਇੰਸਟਾਲ ਕਰਨੇ ਚਾਹੀਦੇ ਹਨ।

##### ਕੰਮ - Pi ਉੱਤੇ ਸਾਫਟਵੇਅਰ ਕੌਂਫਿਗਰ ਕਰੋ

ਇੰਸਟਾਲ ਕੀਤੇ Pi ਸਾਫਟਵੇਅਰ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰੋ ਅਤੇ Grove ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰੋ।

1. ਆਪਣੇ `ssh` ਸੈਸ਼ਨ ਵਿੱਚੋਂ Pi ਨੂੰ ਅੱਪਡੇਟ ਕਰਨ ਅਤੇ ਫਿਰ ਮੁੜ ਚਾਲੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi ਅੱਪਡੇਟ ਹੋ ਕੇ ਮੁੜ ਚਾਲੂ ਹੋ ਜਾਵੇਗਾ। `ssh` ਸੈਸ਼ਨ Pi ਦੇ ਮੁੜ ਚਾਲੂ ਹੋਣ 'ਤੇ ਖਤਮ ਹੋ ਜਾਵੇਗਾ, ਇਸ ਲਈ ਲਗਭਗ 30 ਸਕਿੰਟ ਉਡੀਕੋ ਅਤੇ ਫਿਰ ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰੋ।

1. ਦੁਬਾਰਾ ਕਨੈਕਟ ਕੀਤੇ `ssh` ਸੈਸ਼ਨ ਵਿੱਚੋਂ Grove ਹਾਰਡਵੇਅਰ ਲਈ ਲੋੜੀਂਦੀਆਂ ਸਾਰੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ਇਸ ਨਾਲ Git ਇੰਸਟਾਲ ਹੋਣਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਅਤੇ Python ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਲਈ Pip ਵੀ ਇੰਸਟਾਲ ਹੁੰਦਾ ਹੈ।

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ Pi ਨੂੰ ਮੁੜ ਚਾਲੂ ਕਰੋ:

    ```sh
    sudo reboot
    ```

    ਤੁਹਾਡਾ `ssh` ਸੈਸ਼ਨ Pi ਦੇ ਮੁੜ ਚਾਲੂ ਹੋਣ 'ਤੇ ਖਤਮ ਹੋ ਜਾਵੇਗਾ। ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

#### ਦੂਰੋਂ ਪਹੁੰਚ ਲਈ VS Code ਕੌਂਫਿਗਰ ਕਰੋ

Pi ਕੌਂਫਿਗਰ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਇਸ ਨਾਲ Visual Studio Code ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕਨੈਕਟ ਕਰ ਸਕਦੇ ਹੋ (VS Code) ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ - ਇਹ ਇੱਕ ਮੁਫ਼ਤ ਡਿਵੈਲਪਰ ਟੈਕਸਟ ਐਡੀਟਰ ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ Python ਵਿੱਚ ਆਪਣੇ ਡਿਵਾਈਸ ਦਾ ਕੋਡ ਲਿਖਣ ਲਈ ਕਰੋਗੇ।

##### ਕੰਮ - ਦੂਰੋਂ ਪਹੁੰਚ ਲਈ VS Code ਕੌਂਫਿਗਰ ਕਰੋ

ਲੋੜੀਂਦਾ ਸਾਫਟਵੇਅਰ ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਆਪਣੇ Pi ਨਾਲ ਦੂਰੋਂ ਕਨੈਕਟ ਕਰੋ।

1. ਇਹਨਾਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰਕੇ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ VS Code ਇੰਸਟਾਲ ਕਰੋ [VS Code ਦਸਤਾਵੇਜ਼](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ਵਿੱਚ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [SSH ਰਾਹੀਂ VS Code Remote Development ਦੇ ਦਸਤਾਵੇਜ਼](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ਲੋੜੀਂਦੇ ਕੰਪੋਨੈਂਟ ਇੰਸਟਾਲ ਕਰਨ ਲਈ

1. ਉਹੀ ਹਦਾਇਤਾਂ ਵਰਤ ਕੇ VS Code ਨੂੰ Pi ਨਾਲ ਕਨੈਕਟ ਕਰੋ

1. ਕਨੈਕਟ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਇਹਨਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [ਐਕਸਟੈਂਸ਼ਨਾਂ ਦਾ ਪ੍ਰਬੰਧਨ](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ਹਦਾਇਤਾਂ, ਤਾਂ ਜੋ ਇੰਸਟਾਲ ਕੀਤੀ ਜਾ ਸਕੇ [Pylance ਐਕਸਟੈਂਸ਼ਨ](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi ਉੱਤੇ ਦੂਰੋਂ

## ਹੈਲੋ ਵਰਲਡ

ਨਵੀਂ ਪ੍ਰੋਗਰਾਮਿੰਗ ਭਾਸ਼ਾ ਜਾਂ ਤਕਨਾਲੋਜੀ ਸ਼ੁਰੂ ਕਰਦੇ ਸਮੇਂ 'Hello World' ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਉਣਾ ਰਵਾਇਤੀ ਤਰੀਕਾ ਹੈ - ਇੱਕ ਛੋਟੀ ਐਪਲੀਕੇਸ਼ਨ ਜੋ ਇਸ ਤਰ੍ਹਾਂ ਦਾ ਲਿਖਤ ਸੁਨੇਹਾ ਦਿਖਾਉਂਦੀ ਹੈ `"Hello World"` ਇਹ ਦਿਖਾਉਣ ਲਈ ਕਿ ਸਾਰੇ ਟੂਲ ਠੀਕ ਤਰ੍ਹਾਂ ਕੌਂਫਿਗਰ ਹੋਏ ਹਨ।

Pi ਲਈ Hello World ਐਪ ਇਹ ਯਕੀਨੀ ਬਣਾਏਗੀ ਕਿ Python ਅਤੇ Visual Studio Code ਠੀਕ ਤਰ੍ਹਾਂ ਇੰਸਟਾਲ ਹਨ।

ਇਹ ਐਪ ਨਾਮ ਵਾਲੇ ਫੋਲਡਰ ਵਿੱਚ ਹੋਵੇਗੀ `nightlight`, ਅਤੇ ਇਸ ਅਸਾਈਨਮੈਂਟ ਦੇ ਅਗਲੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਨਾਈਟਲਾਈਟ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਉਣ ਲਈ ਵੱਖ-ਵੱਖ ਕੋਡਾਂ ਨਾਲ ਇਸਨੂੰ ਦੁਬਾਰਾ ਵਰਤਿਆ ਜਾਵੇਗਾ।

### ਕੰਮ - ਹੈਲੋ ਵਰਲਡ

Hello World ਐਪ ਬਣਾਓ।

1. VS Code ਖੋਲ੍ਹੋ, ਸਿੱਧਾ Pi ਉੱਤੇ ਜਾਂ ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਅਤੇ Remote SSH ਐਕਸਟੈਂਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Pi ਨਾਲ ਕਨੈਕਟ ਹੋ ਕੇ

1. VS Code ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ, ਇਹ ਚੁਣ ਕੇ *ਟਰਮੀਨਲ -> ਨਵਾਂ ਟਰਮੀਨਲ, ਜਾਂ ਦਬਾ ਕੇ `` CTRL+` ``. `pi` ਵਰਤੋਂਕਾਰ ਦੀ ਹੋਮ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ।

1. ਆਪਣੇ ਕੋਡ ਲਈ ਇੱਕ ਡਾਇਰੈਕਟਰੀ ਬਣਾਉਣ ਅਤੇ ਉਸ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ `app.py` ਨਾਂ ਦੀ Python ਫ਼ਾਈਲ ਬਣਾਉਣ ਲਈ ਹੇਠ ਲਿਖੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. VS Code ਵਿੱਚ ਇਹ ਫੋਲਡਰ ਖੋਲ੍ਹੋ, ਇਹ ਚੁਣ ਕੇ *ਫ਼ਾਈਲ -> ਖੋਲ੍ਹੋ...* ਅਤੇ *nightlight* ਫੋਲਡਰ ਚੁਣੋ, ਫਿਰ **ਠੀਕ ਹੈ**

    ![VS Code ਦਾ ਖੋਲ੍ਹਣ ਵਾਲਾ ਡਾਇਲਾਗ, ਜਿਸ ਵਿੱਚ nightlight ਫੋਲਡਰ ਦਿਖਾਇਆ ਗਿਆ ਹੈ](../../../../../translated_images/pa/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code ਐਕਸਪਲੋਰਰ ਵਿੱਚੋਂ `app.py` ਫ਼ਾਈਲ ਖੋਲ੍ਹੋ ਅਤੇ ਹੇਠ ਲਿਖਿਆ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    print('Hello World!')
    ```

    ਫੰਕਸ਼ਨ `print` ਜੋ ਵੀ ਮੁੱਲ ਇਸ ਨੂੰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਉਸਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ।

1. ਆਪਣੀ Python ਐਪ ਚਲਾਉਣ ਲਈ, VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠ ਲਿਖਿਆ ਚਲਾਓ:

    ```sh
    python app.py
    ```

    > 💁 ਤੁਹਾਨੂੰ ਇਸ ਕੋਡ ਨੂੰ ਚਲਾਉਣ ਲਈ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ `python3` ਚਲਾਉਣ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ, ਜੇ ਤੁਹਾਡੇ ਕੋਲ Python 3 ਤੋਂ ਇਲਾਵਾ Python 2 ਵੀ ਇੰਸਟਾਲ ਹੈ (ਨਵੀਨਤਮ ਵਰਜਨ). ਜੇ ਤੁਹਾਡੇ ਕੋਲ Python2 ਇੰਸਟਾਲ ਹੈ, ਤਾਂ `python` ਚਲਾਉਣ ਨਾਲ Python 3 ਦੀ ਬਜਾਏ Python 2 ਵਰਤਿਆ ਜਾਵੇਗਾ। ਮੂਲ ਰੂਪ ਵਿੱਚ, Raspberry Pi OS ਦੇ ਨਵੀਨਤਮ ਵਰਜਨਾਂ ਵਿੱਚ ਸਿਰਫ਼ Python 3 ਹੀ ਇੰਸਟਾਲ ਹੁੰਦਾ ਹੈ।

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ 'Hello World' ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->