# Raspberry Pi

ஒரு [Raspberry Pi](https://raspberrypi.org) ஒற்றை பலகைக் கணினியாகும். பல்வேறு சாதனங்கள் மற்றும் சூழலமைப்புகளைப் பயன்படுத்தி உணரிகளையும் இயக்கிகளையும் இதில் சேர்க்கலாம். இந்தப் பாடங்களில் [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)எனப்படும் வன்பொருள் சூழலமைப்பைப் பயன்படுத்துகிறோம். உங்கள் Pi-க்கான நிரல்களை Python-இல் எழுதுவதுடன், Grove உணரிகளையும் அணுகுவீர்கள்.

![Raspberry Pi 4](../../../../../translated_images/ta/raspberry-pi-4.fd4590d308c3d456.webp)

## அமைத்தல்

உங்கள் IoT வன்பொருளாக Raspberry Pi-ஐப் பயன்படுத்தினால், உங்களுக்கு இரண்டு தேர்வுகள் உள்ளன — இந்தப் பாடங்கள் அனைத்தையும் Pi-யிலேயே நேரடியாக நிரலெழுதி முடிக்கலாம் அல்லது 'headless' Pi-யுடன் தொலைவிலிருந்து இணைந்து, உங்கள் கணினியிலிருந்து நிரலெழுதலாம்.

தொடங்குவதற்கு முன், Grove Base Hat-ஐயும் உங்கள் Pi-யுடன் இணைக்க வேண்டும்.

### செயல் — அமைத்தல்

உங்கள் Pi-யில் Grove base hat-ஐ பொருத்தி, Pi-யை உள்ளமைக்கவும்

1. Grove base hat-ஐ உங்கள் Pi-யுடன் இணைக்கவும். Hat-இல் உள்ள சாக்கெட் Pi-யின் GPIO ஊசிகளின் மேல் பொருந்தும். அதை ஊசிகளின் வழியே முழுவதுமாக கீழே தள்ளி, அடிப்பகுதியில் உறுதியாகப் பொருத்தவும். இது Pi-யின் மேல் அமர்ந்து, அதை மூடும்.

    ![Grove hat-ஐப் பொருத்துதல்](../../../../../images/pi-grove-hat-fitting.gif)

1. உங்கள் Pi-யை எவ்வாறு நிரலெழுத விரும்புகிறீர்கள் என்பதைத் தீர்மானித்து, கீழே உள்ள பொருத்தமான பகுதியைப் பார்க்கவும்:

    * [உங்கள் Pi-யிலேயே நேரடியாகப் பணியாற்றுதல்](#work-directly-on-your-pi)
    * [Pi-யில் நிரலெழுத தொலைவிலிருந்து அணுகுதல்](#remote-access-to-code-the-pi)

### உங்கள் Pi-யிலேயே நேரடியாகப் பணியாற்றுதல்

உங்கள் Pi-யிலேயே நேரடியாகப் பணியாற்ற விரும்பினால், Raspberry Pi OS-இன் டெஸ்க்டாப் பதிப்பைப் பயன்படுத்தி, தேவையான அனைத்து கருவிகளையும் நிறுவலாம்.

#### செயல் — உங்கள் Pi-யிலேயே நேரடியாகப் பணியாற்றுதல்

உங்கள் Pi-யை நிரலாக்கத்திற்காக அமைக்கவும்.

1. உள்ள வழிமுறைகளைப் பின்பற்றவும் [Raspberry Pi அமைப்பு வழிகாட்டி](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) உங்கள் Pi-யை அமைக்கவும், அதனுடன் விசைப்பலகை/மவுஸ்/திரையையும் இணைக்கவும்; WiFi அல்லது ஈதர்நெட் நெட்வொர்க்குடன் இணைத்து, மென்பொருளைப் புதுப்பிக்கவும்.

Grove உணரிகளையும் இயக்கிகளையும் பயன்படுத்தி Pi-யை நிரலாக்க, சாதனக் குறியீட்டை எழுதுவதற்கான ஒரு திருத்தியையும், Grove வன்பொருளுடன் தொடர்புகொள்ளும் பல்வேறு நூலகங்களையும் கருவிகளையும் நிறுவ வேண்டும்.

1. உங்கள் Pi மறுதொடக்கம் ஆனதும், மேல் பட்டியில் உள்ள **Terminal** ஐகானைக் கிளிக் செய்து Terminal-ஐத் திறக்கவும் அல்லது *Menu -> Accessories -> Terminal*

1. இயங்குதளமும் நிறுவப்பட்ட மென்பொருளும் புதுப்பித்த நிலையில் இருப்பதை உறுதிசெய்ய, பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove வன்பொருளுக்குத் தேவையான அனைத்து நூலகங்களையும் நிறுவ பின்வரும் கட்டளைகளை இயக்கவும்:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    இது Python தொகுப்புகளை நிறுவுவதற்கான Pip-உடன் Git-ஐயும் முதலில் நிறுவுகிறது.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. மெனுவைப் பயன்படுத்தியோ அல்லது Terminal-இல் பின்வரும் கட்டளையை இயக்கியோ Pi-யை மறுதொடக்கம் செய்யவும்:

    ```sh
    sudo reboot
    ```

1. Pi மறுதொடக்கம் ஆனதும், Terminal-ஐ மீண்டும் திறந்து, நிறுவுவதற்குப் பின்வரும் கட்டளையை இயக்கவும் [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — உங்கள் சாதனக் குறியீட்டை Python-இல் எழுத நீங்கள் பயன்படுத்தும் திருத்தி இதுவாகும்.

    ```sh
    sudo apt install code
    ```

    இது நிறுவப்பட்டதும், மேல் மெனுவிலிருந்து VS Code-ஐத் திறக்கலாம்.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance-ஐ நிறுவவும். இது Python மொழிக்கான ஆதரவை வழங்கும் VS Code நீட்டிப்பாகும். இந்த நீட்டிப்பை VS Code-இல் நிறுவுவதற்கான வழிமுறைகளுக்கு, [Pylance நீட்டிப்பு ஆவணங்களைப்](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) பார்க்கவும்.

### Pi-யில் நிரலெழுத தொலைவிலிருந்து அணுகுதல்

Pi-யிலேயே நேரடியாக நிரலெழுதுவதற்குப் பதிலாக, அதை 'headless' முறையில் இயக்கலாம்; அதாவது விசைப்பலகை/மவுஸ்/அல்லது திரையுடன் இணைக்காமல், உங்கள் கணினியிலிருந்து Visual Studio Code-ஐப் பயன்படுத்தி அதை உள்ளமைத்து நிரலெழுதலாம்.

#### Pi OS-ஐ அமைத்தல்

தொலைவிலிருந்து நிரலெழுத, Pi OS-ஐ SD கார்டில் நிறுவ வேண்டும்.

##### செயல் — Pi OS-ஐ அமைத்தல்

headless Pi OS-ஐ அமைக்கவும்.

1. பதிவிறக்கவும் **Raspberry Pi Imager-ஐ** இங்கிருந்து [Raspberry Pi OS மென்பொருள் பக்கம்](https://www.raspberrypi.org/software/) அதை நிறுவவும்

1. தேவைப்பட்டால் அடாப்டரைப் பயன்படுத்தி, SD கார்டை உங்கள் கணினியில் செருகவும்

1. Raspberry Pi Imager-ஐத் திறக்கவும்

1. Raspberry Pi Imager-இல், **CHOOSE OS** பொத்தானைத் தேர்ந்தெடுத்து, பின்னர் *Raspberry Pi OS (Other)*, என்பதைத் தேர்ந்தெடுத்து, அதன்பின் *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite தேர்ந்தெடுக்கப்பட்டுள்ள Raspberry Pi Imager](../../../../../translated_images/ta/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite என்பது டெஸ்க்டாப் UI அல்லது UI அடிப்படையிலான கருவிகள் இல்லாத Raspberry Pi OS பதிப்பாகும். headless Pi-க்கு இவை தேவையில்லை; இதனால் நிறுவல் அளவு குறைவதுடன், தொடங்கும் நேரமும் வேகமாகும்.

1. தேர்ந்தெடுக்கவும் **CHOOSE STORAGE** பொத்தானைத் தேர்ந்தெடுத்து, உங்கள் SD கார்டைத் தேர்ந்தெடுக்கவும்

1. திறக்கவும் **Advanced Options-ஐ** அழுத்துவதன் மூலம் `Ctrl+Shift+X`. இந்த விருப்பங்கள், SD கார்டில் பதிவு செய்வதற்கு முன் Raspberry Pi OS-ஐ முன்கூட்டியே உள்ளமைக்க உதவுகின்றன.

    1. தேர்வுப்பெட்டியைத் தேர்ந்தெடுக்கவும் **Enable SSH** தேர்வுப்பெட்டியைத் தேர்ந்தெடுத்து, `pi` பயனருக்கான கடவுச்சொல்லை அமைக்கவும். பின்னர் Pi-யில் உள்நுழைய இந்தக் கடவுச்சொல்லைப் பயன்படுத்துவீர்கள்.

    1. WiFi வழியாக Pi-யுடன் இணைக்கத் திட்டமிட்டால், **Configure WiFi** தேர்வுப்பெட்டியைத் தேர்ந்தெடுத்து, உங்கள் WiFi SSID மற்றும் கடவுச்சொல்லை உள்ளிடுவதுடன், உங்கள் WiFi நாட்டையும் தேர்ந்தெடுக்கவும். ஈதர்நெட் கேபிளைப் பயன்படுத்தப் போகிறீர்கள் என்றால் இதைச் செய்யத் தேவையில்லை. நீங்கள் இணைக்கும் நெட்வொர்க், உங்கள் கணினி இணைந்துள்ள அதே நெட்வொர்க் என்பதை உறுதிசெய்யவும்.

    1. தேர்வுப்பெட்டியைத் தேர்ந்தெடுக்கவும் **Set locale settings** தேர்வுப்பெட்டியைத் தேர்ந்தெடுத்து, உங்கள் நாட்டையும் நேர மண்டலத்தையும் அமைக்கவும்

    1. தேர்ந்தெடுக்கவும் **SAVE** பொத்தானை

1. தேர்ந்தெடுக்கவும் **WRITE** பொத்தானைத் தேர்ந்தெடுத்து, OS-ஐ SD கார்டில் எழுதவும். macOS-ஐப் பயன்படுத்தினால், வட்டு பிம்பங்களை எழுதும் அடிப்படைக் கருவிக்கு சிறப்புரிமை அணுகல் தேவைப்படுவதால், உங்கள் கடவுச்சொல்லை உள்ளிடுமாறு கேட்கப்படும்.

OS SD கார்டில் எழுதப்படும். அது முடிந்ததும், OS அந்தக் கார்டை வெளியேற்றி, உங்களுக்குத் தெரிவிக்கும். உங்கள் கணினியிலிருந்து SD கார்டை எடுத்து, Pi-யில் செருகி, Pi-க்கு மின்சாரத்தை வழங்கி, அது முழுமையாகத் தொடங்க சுமார் 2 நிமிடங்கள் காத்திருக்கவும்.

#### Pi-யுடன் இணைதல்

அடுத்ததாக Pi-யைத் தொலைவிலிருந்து அணுக வேண்டும். இதை `ssh`பயன்படுத்திச் செய்யலாம்; இது macOS, Linux மற்றும் அண்மைய Windows பதிப்புகளில் கிடைக்கிறது.

##### செயல் — Pi-யுடன் இணைதல்

Pi-யைத் தொலைவிலிருந்து அணுகவும்.

1. Terminal அல்லது Command Prompt-ஐத் திறந்து, Pi-யுடன் இணைக்கப் பின்வரும் கட்டளையை உள்ளிடவும்:

    ```sh
    ssh pi@raspberrypi.local
    ```

    OpenSSH இல்லாத பழைய பதிப்பைப் பயன்படுத்தும் Windows பயனராக இருந்தால், `ssh` ஐப் பயன்படுத்தலாம். நிறுவுவதற்கான வழிமுறைகளை [OpenSSH நிறுவல் ஆவணங்களில்](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. காணலாம்.

    இது உங்கள் Pi-யுடன் இணைத்து, கடவுச்சொல்லைக் கேட்கும். `<hostname>.local` உங்கள் நெட்வொர்க்கில் உள்ள கணினிகளைக் கண்டறிய இதைப் பயன்படுத்தும் வசதி Linux மற்றும் Windows-இல் ஒப்பீட்டளவில் அண்மையில் சேர்க்கப்பட்டது. Linux அல்லது Windows-ஐப் பயன்படுத்தும்போது Hostname கண்டறியப்படவில்லை என்ற பிழை வந்தால், ZeroConf நெட்வொர்க்கிங்கைச் செயல்படுத்த கூடுதல் மென்பொருளை நிறுவ வேண்டும் (Apple இதை Bonjour என்றும் குறிப்பிடுகிறது):

    1. Linux-ஐப் பயன்படுத்தினால், பின்வரும் கட்டளையைப் பயன்படுத்தி Avahi-ஐ நிறுவவும்:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windows-ஐப் பயன்படுத்தினால், ZeroConf-ஐச் செயல்படுத்துவதற்கான எளிய வழி, [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)ஐ நிறுவுவதாகும். நீங்கள் [iTunes for Windows](https://www.apple.com/itunes/download/) ஐயும் நிறுவி, இந்தப் பயன்பாட்டின் புதிய பதிப்பைப் பெறலாம் (இது தனியாகக் கிடைக்காது).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager Advanced Options-இல் நீங்கள் அமைத்த கடவுச்சொல்லை உள்ளிடவும்

#### Pi-யில் மென்பொருளை உள்ளமைத்தல்

Pi-யுடன் இணைந்ததும், OS புதுப்பித்த நிலையில் இருப்பதை உறுதிசெய்து, Grove வன்பொருளுடன் தொடர்புகொள்ளும் பல்வேறு நூலகங்களையும் கருவிகளையும் நிறுவ வேண்டும்.

##### செயல் — Pi-யில் மென்பொருளை உள்ளமைத்தல்

நிறுவப்பட்ட Pi மென்பொருளை உள்ளமைத்து, Grove நூலகங்களை நிறுவவும்.

1. உங்கள் `ssh` அமர்விலிருந்து, Pi-யைப் புதுப்பித்து மறுதொடக்கம் செய்யப் பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi புதுப்பிக்கப்பட்டு மறுதொடக்கம் செய்யப்படும். Pi மறுதொடக்கம் ஆகும்போது `ssh` அமர்வு முடிவடையும்; எனவே சுமார் 30 விநாடிகள் காத்திருந்து மீண்டும் இணைக்கவும்.

1. மீண்டும் இணைக்கப்பட்ட `ssh` அமர்விலிருந்து, Grove வன்பொருளுக்குத் தேவையான அனைத்து நூலகங்களையும் நிறுவப் பின்வரும் கட்டளைகளை இயக்கவும்:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    இது Python தொகுப்புகளை நிறுவுவதற்கான Pip-உடன் Git-ஐயும் முதலில் நிறுவுகிறது.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. பின்வரும் கட்டளையை இயக்கி Pi-யை மறுதொடக்கம் செய்யவும்:

    ```sh
    sudo reboot
    ```

    இந்த `ssh` அமர்வு Pi மறுதொடக்கம் ஆகும்போது முடிவடையும். மீண்டும் இணைக்க வேண்டியதில்லை.

#### தொலைநிலை அணுகலுக்காக VS Code-ஐ உள்ளமைத்தல்

Pi-ஐ உள்ளமைத்ததும், உங்கள் கணினியிலிருந்து Visual Studio Code ((VS Code)) ஐப் பயன்படுத்தி அதனுடன் இணைக்கலாம் — உங்கள் சாதனக் குறியீட்டை Python-இல் எழுதப் பயன்படுத்தவிருக்கும் இலவச நிரலாக்க உரைத் திருத்தி இது.

##### செயல் — தொலைநிலை அணுகலுக்காக VS Code-ஐ உள்ளமைத்தல்

தேவையான மென்பொருளை நிறுவி, உங்கள் Pi-யுடன் தொலைவிலிருந்து இணைக்கவும்.

1. உங்கள் கணினியில் VS Code-ஐ நிறுவ, [VS Code ஆவணங்களில் உள்ள](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. வழிமுறைகளைப் பின்பற்றவும் [VS Code-இல் SSH வழியாகத் தொலைநிலை மேம்பாடு செய்வதற்கான ஆவணங்களில் உள்ள](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) தேவையான கூறுகளை நிறுவுவதற்கான வழிமுறைகளைப் பின்பற்றவும்

1. அதே வழிமுறைகளைப் பின்பற்றி, VS Code-ஐ Pi-யுடன் இணைக்கவும்

1. இணைந்ததும், [நீட்டிப்புகளை நிர்வகிப்பதற்கான](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) வழிமுறைகளைப் பின்பற்றி, [Pylance நீட்டிப்பை](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) Pi-யில் தொலைவிலிருந்து நிறுவவும்

## வணக்கம், உலகம்

புதிய நிரலாக்க மொழி அல்லது தொழில்நுட்பத்தைத் தொடங்கும்போது, 'Hello World' பயன்பாட்டை உருவாக்குவது ஒரு மரபாகும் — கருவிகள் அனைத்தும் சரியாக உள்ளமைக்கப்பட்டுள்ளன என்பதைக் காட்டும் வகையில், உரை போன்ற ஒன்றை வெளியிடும் சிறிய பயன்பாடு அது `"Hello World"` .

Pi-க்கான Hello World பயன்பாடு, Python மற்றும் Visual Studio Code சரியாக நிறுவப்பட்டுள்ளனவா என்பதை உறுதிசெய்யும்.

இந்தப் பயன்பாடு `nightlight`எனப்படும் கோப்புறையில் இருக்கும். இந்தப் பணியின் அடுத்த பகுதிகளில், இரவு விளக்கு பயன்பாட்டை உருவாக்குவதற்காக இதை வெவ்வேறு குறியீடுகளுடன் மீண்டும் பயன்படுத்துவீர்கள்.

### செயல் — Hello World

Hello World பயன்பாட்டை உருவாக்கவும்.

1. Pi-யிலேயே நேரடியாகவோ, அல்லது Remote SSH நீட்டிப்பைப் பயன்படுத்தி உங்கள் கணினியிலிருந்து Pi-யுடன் இணைந்தோ VS Code-ஐத் திறக்கவும்

1. VS Code முனையத்தைத் திறக்க, இதைத் தேர்ந்தெடுக்கவும் *Terminal -> New Terminal, அல்லது `` CTRL+` ``ஐ அழுத்தவும். இது திறப்பது `pi` பயனரின் முகப்பு அடைவில்.

1. உங்கள் குறியீட்டுக்காக ஒரு கோப்பகத்தை உருவாக்கவும், மேலும் Python கோப்பை உருவாக்கவும் பின்வரும் கட்டளைகளை இயக்கவும்: `app.py` அந்தக் கோப்பகத்துக்குள்:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. VS Code-இல் இந்தக் கோப்புறையைத் திறக்க, இதைத் தேர்ந்தெடுக்கவும் *File -> Open...* என்பதைத் தேர்ந்தெடுத்து *nightlight* கோப்புறையைத் தேர்ந்தெடுத்து, பின்னர் **OK**

    ![nightlight கோப்புறையைக் காட்டும் VS Code திறப்பு உரையாடல்](../../../../../translated_images/ta/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. திறக்க வேண்டிய `app.py` கோப்பை VS Code எக்ஸ்ப்ளோரரில் திறந்து, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    print('Hello World!')
    ```

    இந்த `print` செயல்பாடு, அதற்கு அனுப்பப்படும் எதையும் கன்சோலில் அச்சிடுகிறது.

1. உங்கள் Python செயலியை இயக்க, VS Code முனையத்தில் பின்வருவதை இயக்கவும்:

    ```sh
    python app.py
    ```

    > 💁 வெளிப்படையாக `python3` ஐ அழைத்து இந்தக் குறியீட்டை இயக்க வேண்டியிருக்கலாம்; Python 3-க்கு கூடுதலாக Python 2-ஐ நிறுவியிருந்தால் (சமீபத்திய பதிப்பு). Python 2 நிறுவப்பட்டிருந்தால், `python` ஐ அழைப்பது Python 3-க்குப் பதிலாக Python 2-ஐப் பயன்படுத்தும். இயல்பாக, சமீபத்திய Raspberry Pi OS பதிப்புகளில் Python 3 மட்டுமே நிறுவப்பட்டிருக்கும்.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 இந்தக் குறியீட்டை [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) கோப்புறையில் காணலாம்.

😀 உங்கள் 'Hello World' நிரல் வெற்றிகரமாக இயங்கியது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->