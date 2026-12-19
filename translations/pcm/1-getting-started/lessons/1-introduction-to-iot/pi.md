# Raspberry Pi

Di [Raspberry Pi](https://raspberrypi.org) na computer wey dey one board. You fit add sensors and actuators wit plenty different devices and ecosystems, and for dis lesson we go use one hardware ecosystem wey dem dey call [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). You go write code for your Pi and use Python to access di Grove sensors.

![One Raspberry Pi 4](../../../../../translated_images/pcm/raspberry-pi-4.fd4590d308c3d456.webp)

## Setup

If you dey use Raspberry Pi as your IoT hardware, you get two choices — you fit do all dis lessons and write code direct for di Pi, or you fit connect to one 'headless' Pi from far and write code from your computer.

Before you start, you still need connect di Grove Base Hat to your Pi.

### Task - setup

Install di Grove base hat for your Pi and set up di Pi

1. Connect di Grove base hat to your Pi. Di socket for di hat go fit over all di GPIO pins for di Pi. Slide am all di way down di pins make e sit well for di base. E go sit over di Pi and cover am.

    ![How to fit di grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Choose how you wan program your Pi, then go to di section wey dey below wey match your choice:

    * [Work direct for your Pi](#work-directly-on-your-pi)
    * [Use remote access to write code for di Pi](#remote-access-to-code-the-pi)

### Work direct for your Pi

If you wan work direct for your Pi, you fit use di desktop version of Raspberry Pi OS and install all di tools wey you need.

#### Task - work direct for your Pi

Set up your Pi for development.

1. Follow di instructions for di [Raspberry Pi setup guide](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) to set up your Pi, connect am to keyboard/mouse/monitor, connect am to your WiFi or ethernet network, and update di software.

To program di Pi with di Grove sensors and actuators, you go need install editor wey go let you write code for di device, plus different libraries and tools wey dey work with di Grove hardware.

1. After your Pi don restart, open Terminal by clicking di **Terminal** icon for di top menu bar, or choose *Menu -> Accessories -> Terminal*

1. Run dis command to make sure say di OS and software wey you don install dey up to date:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Run dis commands to install all di libraries wey di Grove hardware need:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    E start by installing Git, together with Pip to install Python packages.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Restart di Pi either by using di menu or by running dis command for Terminal:

    ```sh
    sudo reboot
    ```

1. After di Pi don restart, open Terminal again and run dis command to install [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - na di editor wey you go use write your device code for Python.

    ```sh
    sudo apt install code
    ```

    After you install am, you go find VS Code for di top menu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Install Pylance. Na extension for VS Code wey dey provide support for Python language. Check di [Pylance extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) to see how to install dis extension for VS Code.

### Use remote access to write code for di Pi

Instead of writing code direct for di Pi, e fit run 'headless', wey mean say e no dey connected to keyboard/mouse/monitor, and you fit set am up and write code for am from your computer, using Visual Studio Code.

#### Set up di Pi OS

To write code remotely, you need install Pi OS for SD Card.

##### Task - set up di Pi OS

Set up di headless Pi OS.

1. Download di **Raspberry Pi Imager** from di [Raspberry Pi OS software page](https://www.raspberrypi.org/software/) and install am

1. Put SD card inside your computer, using adapter if you need am

1. Open Raspberry Pi Imager

1. For Raspberry Pi Imager, select di **CHOOSE OS** button, then select *Raspberry Pi OS (Other)*, then choose *Raspberry Pi OS Lite (32-bit)*

    ![Di Raspberry Pi Imager with Raspberry Pi OS Lite selected](../../../../../translated_images/pcm/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite na version of Raspberry Pi OS wey no get desktop UI or tools wey depend on UI. You no need dem for headless Pi, and dem dey make di installation bigger and boot-up time longer.

1. Select di **CHOOSE STORAGE** button, then select your SD card

1. Open di **Advanced Options** by pressing `Ctrl+Shift+X`. Dis options dey allow you pre-configure Raspberry Pi OS small before dem write am to di SD card.

    1. Tick di **Enable SSH** check box, and set password for di `pi` user. Na dis password you go use log in to di Pi later.

    1. If you plan to connect to di Pi through WiFi, tick di **Configure WiFi** check box, enter your WiFi SSID and password, and select your WiFi country. You no need do dis if you go use ethernet cable. Make sure say di network wey you connect to na di same one wey your computer dey use.

    1. Tick di **Set locale settings** check box, then set your country and timezone

    1. Select di **SAVE** button

1. Select di **WRITE** button to write di OS to di SD card. If you dey use macOS, dem go ask you to enter your password because di tool wey dey write disk images need special access.

Dem go write di OS to di SD card. When e don finish, di OS go eject di card and notify you. Remove di SD card from your computer, put am inside di Pi, power up di Pi and wait about 2 minutes make e boot well.

#### Connect to di Pi

Di next step na to access di Pi remotely. You fit do dis with `ssh`, wey dey available for macOS, Linux and recent versions of Windows.

##### Task - connect to di Pi

Access di Pi remotely.

1. Open Terminal or Command Prompt, then enter dis command to connect to di Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    If you dey use older version of Windows wey no get `ssh` installed, you fit use OpenSSH. You go find di installation instructions for di [OpenSSH installation documentation](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Dis suppose connect you to your Pi and ask you for di password.

    To find computers for your network by using `<hostname>.local` na something wey Linux and Windows don add fairly recently. If you dey use Linux or Windows and you see error messages say e no fit find di Hostname, you go need install extra software to enable ZeroConf networking (wey Apple still dey call Bonjour):

    1. If you dey use Linux, install Avahi with dis command:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. If you dey use Windows, di easiest way to enable ZeroConf na to install [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). You fit still install [iTunes for Windows](https://www.apple.com/itunes/download/) to get newer version of di utility (wey no dey available by itself).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Enter di password wey you set for Raspberry Pi Imager Advanced Options

#### Set up software for di Pi

After you don connect to di Pi, make sure say di OS dey up to date, and install different libraries and tools wey dey work with di Grove hardware.

##### Task - set up software for di Pi

Set up di Pi software wey don install and install di Grove libraries.

1. From your `ssh` session, run dis command to update di Pi, then restart am:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Dem go update and restart di Pi. Di `ssh` session go end when di Pi restart, so leave am for about 30 seconds, then connect again.

1. From di `ssh` session wey you don connect back to, run dis commands to install all di libraries wey di Grove hardware need:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    E start by installing Git, together with Pip to install Python packages.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Restart di Pi by running dis command:

    ```sh
    sudo reboot
    ```

    Di `ssh` session go end when di Pi restart. You no need connect again.

#### Set up VS Code for remote access

After you don set up di Pi, you fit connect to am with Visual Studio Code (VS Code) from your computer — na free text editor for developers wey you go use write your device code for Python.

##### Task - set up VS Code for remote access

Install di software wey you need and connect to your Pi remotely.

1. Install VS Code for your computer by following di [VS Code documentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Follow di instructions for di [VS Code Remote Development using SSH documentation](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) to install di components wey you need

1. Follow di same instructions to connect VS Code to di Pi

1. After you don connect, follow di [managing extensions](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) instructions to install di [Pylance extension](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) remotely for di Pi

## Hello world

E dey common when you start to learn new programming language or technology to create 'Hello World' application — small application wey go show something like di text `"Hello World"` to show say all di tools don set up well.

Di Hello World app for di Pi go make sure say you don install Python and Visual Studio Code well.

Dis app go dey inside folder wey dem call `nightlight`, and dem go use am again with different code for later parts of dis assignment to build di nightlight application.

### Task - hello world

Create di Hello World app.

1. Open VS Code, either direct for di Pi, or for your computer after you connect am to di Pi with di Remote SSH extension

1. Start di VS Code Terminal by choosing *Terminal -> New Terminal, or press `` CTRL+` ``. E go open for di `pi` users dem home directory.

1. Run dis commands to create one directory for your code, and create one Python file wey dem call `app.py` inside dat directory:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Open dis folder for VS Code by choosing *File -> Open...* and choose di *nightlight* folder, then choose **OK**

    ![Di VS Code open dialog wey dey show di nightlight folder](../../../../../translated_images/pcm/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Open di `app.py` file from di VS Code explorer and add dis code:

    ```python
    print('Hello World!')
    ```

    Di `print` function dey print anything wey dem pass give am to di console.

1. From di VS Code Terminal, run dis to run your Python app:

    ```sh
    python app.py
    ```

    > 💁 You fit need to call `python3` directly to run dis code if you get Python 2 installed along with Python 3 (di latest version). If you get Python2 installed, calling `python` go use Python 2 instead of Python 3. By default, di latest Raspberry Pi OS versions get only Python 3 installed.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 You fit find dis code inside di [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) folder.

😀 Your 'Hello World' program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->