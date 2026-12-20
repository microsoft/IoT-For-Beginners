# Raspberry Pi

ဤ [Raspberry Pi](https://raspberrypi.org) သည် ဘုတ်တစ်ချပ်တည်းပါဝင်သော ကွန်ပျူတာဖြစ်သည်။ ကိရိယာများနှင့် ဂေဟစနစ်အမျိုးမျိုးကို အသုံးပြု၍ အာရုံခံကိရိယာများနှင့် လှုံ့ဆော်ကိရိယာများကို ထည့်သွင်းနိုင်ပြီး၊ ဤသင်ခန်းစာများတွင် [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)ဟုခေါ်သော ဟာ့ဒ်ဝဲဂေဟစနစ်ကို အသုံးပြုမည်ဖြစ်သည်။ သင်၏ Pi အတွက် ကုဒ်ရေးသားပြီး Grove အာရုံခံကိရိယာများကို Python ဖြင့် အသုံးပြုပါမည်။

![Raspberry Pi 4 တစ်လုံး](../../../../../translated_images/my/raspberry-pi-4.fd4590d308c3d456.webp)

## တပ်ဆင်ပြင်ဆင်ခြင်း

သင်၏ IoT ဟာ့ဒ်ဝဲအဖြစ် Raspberry Pi ကို အသုံးပြုပါက ရွေးချယ်စရာ နှစ်ခုရှိသည်။ ဤသင်ခန်းစာများအားလုံးကို လေ့လာပြီး Pi ပေါ်တွင် တိုက်ရိုက်ကုဒ်ရေးနိုင်သလို၊ 'headless' Pi သို့ အဝေးမှ ချိတ်ဆက်ကာ သင့်ကွန်ပျူတာမှ ကုဒ်ရေးနိုင်သည်။

မစတင်မီ Grove Base Hat ကို သင်၏ Pi နှင့် ချိတ်ဆက်ရန်လည်း လိုအပ်သည်။

### လုပ်ငန်းတာဝန် - တပ်ဆင်ပြင်ဆင်ခြင်း

သင်၏ Pi တွင် Grove base hat ကို တပ်ဆင်ပြီး Pi ကို ပြင်ဆင်ပါ

1. Grove base hat ကို သင်၏ Pi နှင့် ချိတ်ဆက်ပါ။ Hat ရှိ socket သည် Pi ရှိ GPIO pin အားလုံးပေါ်တွင် အံဝင်ခွင်ကျစွာ တပ်ဆင်နိုင်သည်။ pin များတစ်လျှောက် အောက်ဆုံးအထိ လျှောချကာ အောက်ခံပေါ်တွင် ခိုင်မြဲစွာ တပ်ဆင်ပါ။ ၎င်းသည် Pi ပေါ်တွင် တပ်ဆင်ပြီး Pi ကို ဖုံးအုပ်ထားမည်ဖြစ်သည်။

    ![Grove hat တပ်ဆင်ခြင်း](../../../../../images/pi-grove-hat-fitting.gif)

1. သင်၏ Pi ကို မည်သို့ပရိုဂရမ်ရေးလိုသည်ကို ဆုံးဖြတ်ပြီး အောက်ပါသက်ဆိုင်ရာ အပိုင်းသို့ သွားပါ။

    * [သင်၏ Pi ပေါ်တွင် တိုက်ရိုက်လုပ်ဆောင်ရန်](#work-directly-on-your-pi)
    * [Pi အတွက် ကုဒ်ရေးရန် အဝေးမှ ချိတ်ဆက်ခြင်း](#remote-access-to-code-the-pi)

### သင်၏ Pi ပေါ်တွင် တိုက်ရိုက်လုပ်ဆောင်ရန်

သင်၏ Pi ပေါ်တွင် တိုက်ရိုက်လုပ်ဆောင်လိုပါက Raspberry Pi OS ၏ desktop ဗားရှင်းကို အသုံးပြုပြီး လိုအပ်သော ကိရိယာအားလုံးကို တပ်ဆင်နိုင်သည်။

#### လုပ်ငန်းတာဝန် - သင်၏ Pi ပေါ်တွင် တိုက်ရိုက်လုပ်ဆောင်ရန်

ဖွံ့ဖြိုးရေးအတွက် သင်၏ Pi ကို ပြင်ဆင်ပါ။

1. ညွှန်ကြားချက်များကို လိုက်နာ၍ [Raspberry Pi တပ်ဆင်ပြင်ဆင်ခြင်း လမ်းညွှန်](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) သင်၏ Pi ကို ပြင်ဆင်ရန်၊ ကီးဘုတ်တစ်ခုနှင့် ချိတ်ဆက်ရန်/မောက်စ်/မော်နီတာတစ်ခုနှင့် ချိတ်ဆက်ရန်၊ WiFi သို့မဟုတ် ethernet ကွန်ရက်သို့ ချိတ်ဆက်ရန်နှင့် ဆော့ဖ်ဝဲကို အပ်ဒိတ်လုပ်ရန်။

Grove အာရုံခံကိရိယာများနှင့် လှုံ့ဆော်ကိရိယာများကို အသုံးပြု၍ Pi အတွက် ပရိုဂရမ်ရေးရန်၊ စက်ပစ္စည်းကုဒ်ကို ရေးသားနိုင်သော editor တစ်ခုနှင့် Grove ဟာ့ဒ်ဝဲနှင့် အပြန်အလှန်လုပ်ဆောင်မည့် စာကြည့်တိုက်များနှင့် ကိရိယာအမျိုးမျိုးကို တပ်ဆင်ရန် လိုအပ်သည်။

1. သင်၏ Pi ပြန်လည်စတင်ပြီးနောက် အပေါ်ပိုင်း menu bar ရှိ **Terminal** အိုင်ကွန်ကို နှိပ်ခြင်းဖြင့်ဖြစ်စေ၊ *မီနူး -> အသုံးအဆောင်များ -> Terminal*

1. OS နှင့် တပ်ဆင်ထားသော ဆော့ဖ်ဝဲများကို နောက်ဆုံးအခြေအနေဖြစ်စေရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ။

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Grove ဟာ့ဒ်ဝဲအတွက် လိုအပ်သော စာကြည့်တိုက်အားလုံးကို တပ်ဆင်ရန် အောက်ပါ command များကို လုပ်ဆောင်ပါ။

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ၎င်းသည် Python package များ တပ်ဆင်ရန် Git နှင့် Pip ကို ဦးစွာတပ်ဆင်ပေးသည်။

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. မီနူးမှဖြစ်စေ Terminal တွင် အောက်ပါ command ကို လုပ်ဆောင်ခြင်းဖြင့်ဖြစ်စေ Pi ကို ပြန်လည်စတင်ပါ။

    ```sh
    sudo reboot
    ```

1. Pi ပြန်လည်စတင်ပြီးနောက် Terminal ကို ပြန်ဖွင့်ပြီး အောက်ပါ command ကို လုပ်ဆောင်ကာ [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ကို တပ်ဆင်ပါ။ ၎င်းသည် သင်၏ စက်ပစ္စည်းကုဒ်ကို Python ဖြင့် ရေးသားရန် အသုံးပြုမည့် editor ဖြစ်သည်။

    ```sh
    sudo apt install code
    ```

    ၎င်းကို တပ်ဆင်ပြီးပါက VS Code ကို အပေါ်ပိုင်း menu မှ ဖွင့်နိုင်မည်ဖြစ်သည်။

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylance ကို တပ်ဆင်ပါ။ ၎င်းသည် Python ဘာသာစကားကို ပံ့ပိုးပေးသော VS Code extension တစ်ခုဖြစ်သည်။ ဤ extension ကို VS Code တွင် တပ်ဆင်ရန် ညွှန်ကြားချက်များကို [Pylance extension စာရွက်စာတမ်း](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) တွင် ကြည့်ပါ။

### Pi အတွက် ကုဒ်ရေးရန် အဝေးမှ ချိတ်ဆက်ခြင်း

Pi ပေါ်တွင် တိုက်ရိုက်ကုဒ်ရေးမည့်အစား ၎င်းကို ကီးဘုတ်/မောက်စ်/နှင့် မော်နီတာတို့ ချိတ်ဆက်မထားသော 'headless' အနေဖြင့် လုပ်ဆောင်စေပြီး၊ သင့်ကွန်ပျူတာမှ Visual Studio Code ကို အသုံးပြု၍ ပြင်ဆင်ကာ ကုဒ်ရေးနိုင်သည်။

#### Pi OS ကို ပြင်ဆင်ခြင်း

အဝေးမှ ကုဒ်ရေးရန် Pi OS ကို SD Card တစ်ခုတွင် တပ်ဆင်ထားရန် လိုအပ်သည်။

##### လုပ်ငန်းတာဝန် - Pi OS ကို ပြင်ဆင်ခြင်း

'headless' Pi OS ကို ပြင်ဆင်ပါ။

1. ဒေါင်းလုဒ်လုပ်ပါ **Raspberry Pi Imager** ကို [Raspberry Pi OS ဆော့ဖ်ဝဲစာမျက်နှာ](https://www.raspberrypi.org/software/) မှ ရယူပြီး တပ်ဆင်ပါ

1. လိုအပ်ပါက adapter ကို အသုံးပြု၍ SD card ကို သင့်ကွန်ပျူတာထဲသို့ ထည့်ပါ

1. Raspberry Pi Imager ကို ဖွင့်ပါ

1. Raspberry Pi Imager မှ **CHOOSE OS** ခလုတ်ကို ရွေးပြီးနောက် *Raspberry Pi OS (Other)*, ကို ရွေးကာ၊ ထို့နောက် *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Lite ကို ရွေးချယ်ထားသော Raspberry Pi Imager](../../../../../translated_images/my/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite သည် desktop UI သို့မဟုတ် UI အခြေပြု ကိရိယာများ မပါဝင်သော Raspberry Pi OS ဗားရှင်းဖြစ်သည်။ 'headless' Pi အတွက် ၎င်းတို့ မလိုအပ်သည့်အပြင် တပ်ဆင်မှုအရွယ်အစားကို သေးငယ်စေပြီး စတင်ဖွင့်ချိန်ကိုလည်း ပိုမြန်စေသည်။

1. ကို ရွေးပါ **CHOOSE STORAGE** ခလုတ်ကို နှိပ်ပြီးနောက် သင်၏ SD card ကို ရွေးပါ

1. ကို ဖွင့်ပါ **Advanced Options** ကို နှိပ်၍ `Ctrl+Shift+X`ဖွင့်ပါ။ ဤရွေးချယ်စရာများက Raspberry Pi OS ကို SD card တွင် ရေးသွင်းခြင်းမပြုမီ ကြိုတင်ပြင်ဆင်မှုအချို့ ပြုလုပ်နိုင်စေသည်။

    1. ကို အမှန်ခြစ်ပါ **Enable SSH** အမှန်ခြစ်ကွက်ကို အမှန်ခြစ်ပြီး `pi` အသုံးပြုသူအတွက် စကားဝှက်တစ်ခု သတ်မှတ်ပါ။ ၎င်းသည် နောက်ပိုင်းတွင် Pi သို့ ဝင်ရောက်ရန် သင်အသုံးပြုမည့် စကားဝှက်ဖြစ်သည်။

    1. WiFi မှတစ်ဆင့် Pi သို့ ချိတ်ဆက်ရန် စီစဉ်ထားပါက **Configure WiFi** အမှန်ခြစ်ကွက်ကို အမှန်ခြစ်ပြီး သင်၏ WiFi SSID နှင့် စကားဝှက်ကို ရိုက်ထည့်ကာ သင်၏ WiFi နိုင်ငံကို ရွေးပါ။ ethernet ကြိုးကို အသုံးပြုမည်ဆိုပါက ဤအဆင့်ကို လုပ်ရန်မလိုပါ။ သင်ချိတ်ဆက်မည့် ကွန်ရက်သည် သင့်ကွန်ပျူတာ ချိတ်ဆက်ထားသည့် ကွန်ရက်နှင့် တူညီကြောင်း သေချာပါစေ။

    1. ကို အမှန်ခြစ်ပါ **Set locale settings** အမှန်ခြစ်ကွက်ကို အမှန်ခြစ်ပြီး သင့်နိုင်ငံနှင့် အချိန်ဇုန်ကို သတ်မှတ်ပါ

    1. ကို ရွေးပါ **SAVE** ခလုတ်

1. ကို ရွေးပါ **WRITE** ခလုတ်ကို နှိပ်၍ OS ကို SD card တွင် ရေးသွင်းပါ။ macOS ကို အသုံးပြုနေပါက disk image များကို ရေးသွင်းသည့် အောက်ခံကိရိယာသည် အထူးခွင့်ပြုချက်လိုအပ်သောကြောင့် သင့်စကားဝှက်ကို ရိုက်ထည့်ရန် တောင်းဆိုပါလိမ့်မည်။

OS ကို SD card တွင် ရေးသွင်းမည်ဖြစ်ပြီး ပြီးဆုံးသည့်အခါ OS က card ကို ထုတ်ပေးကာ သင့်အား အသိပေးမည်ဖြစ်သည်။ သင့်ကွန်ပျူတာမှ SD card ကို ထုတ်ယူပြီး Pi ထဲသို့ ထည့်ကာ Pi ကို ပါဝါဖွင့်ပြီး မှန်ကန်စွာ စတင်ရန် ၂ မိနစ်ခန့် စောင့်ပါ။

#### Pi သို့ ချိတ်ဆက်ခြင်း

နောက်တစ်ဆင့်မှာ Pi သို့ အဝေးမှ ဝင်ရောက်ခြင်းဖြစ်သည်။ ၎င်းကို အသုံးပြု၍ လုပ်ဆောင်နိုင်သည် `ssh`။ ၎င်းကို macOS၊ Linux နှင့် Windows ၏ နောက်ဆုံးဗားရှင်းများတွင် ရရှိနိုင်သည်။

##### လုပ်ငန်းတာဝန် - Pi သို့ ချိတ်ဆက်ခြင်း

Pi သို့ အဝေးမှ ဝင်ရောက်ပါ။

1. Terminal သို့မဟုတ် Command Prompt ကို ဖွင့်ပြီး Pi သို့ ချိတ်ဆက်ရန် အောက်ပါ command ကို ရိုက်ထည့်ပါ။

    ```sh
    ssh pi@raspberrypi.local
    ```

    သင့်တွင် `ssh` မပါဝင်သော Windows ဗားရှင်းဟောင်းကို အသုံးပြုနေပါက OpenSSH ကို အသုံးပြုနိုင်သည်။ တပ်ဆင်ရန် ညွှန်ကြားချက်များကို [OpenSSH တပ်ဆင်ခြင်း စာရွက်စာတမ်း](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. တွင် ရှာဖွေနိုင်သည်။

    ကွန်ရက်ပေါ်ရှိ ကွန်ပျူတာများကို အသုံးပြု၍ ရှာဖွေနိုင်ခြင်း `<hostname>.local` သည် Linux နှင့် Windows တွင် မကြာသေးမီကမှ ထည့်သွင်းထားသော လုပ်ဆောင်ချက်ဖြစ်သည်။ Linux သို့မဟုတ် Windows ကို အသုံးပြုနေစဉ် Hostname ကို ရှာမတွေ့ကြောင်း အမှားတစ်ခုခု ရရှိပါက ZeroConf ကွန်ရက်ချိတ်ဆက်မှုကို ဖွင့်ရန် နောက်ထပ်ဆော့ဖ်ဝဲကို တပ်ဆင်ရန် လိုအပ်မည်ဖြစ်သည် (Apple က Bonjour ဟုလည်း ခေါ်သည်):

    1. Linux ကို အသုံးပြုနေပါက အောက်ပါ command ကို အသုံးပြု၍ Avahi ကို တပ်ဆင်ပါ။

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windows ကို အသုံးပြုနေပါက ZeroConf ကို ဖွင့်ရန် အလွယ်ကူဆုံးနည်းလမ်းမှာ [Windows အတွက် Bonjour Print Services](http://support.apple.com/kb/DL999)ကို တပ်ဆင်ခြင်းဖြစ်သည်။ ထို့အပြင် [Windows အတွက် iTunes](https://www.apple.com/itunes/download/) ကိုလည်း တပ်ဆင်၍ အသုံးဝင်ကိရိယာ၏ ပိုသစ်သော ဗားရှင်းကို ရယူနိုင်သည် (၎င်းကို သီးခြားတပ်ဆင်၍ မရနိုင်ပါ။).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi Imager Advanced Options တွင် သင်သတ်မှတ်ထားသော စကားဝှက်ကို ရိုက်ထည့်ပါ

#### Pi ပေါ်ရှိ ဆော့ဖ်ဝဲကို ပြင်ဆင်ခြင်း

Pi သို့ ချိတ်ဆက်ပြီးပါက OS ကို နောက်ဆုံးအခြေအနေဖြစ်စေရန်၊ Grove ဟာ့ဒ်ဝဲနှင့် အပြန်အလှန်လုပ်ဆောင်မည့် စာကြည့်တိုက်များနှင့် ကိရိယာအမျိုးမျိုးကို တပ်ဆင်ရန် လိုအပ်သည်။

##### လုပ်ငန်းတာဝန် - Pi ပေါ်ရှိ ဆော့ဖ်ဝဲကို ပြင်ဆင်ခြင်း

တပ်ဆင်ထားသော Pi ဆော့ဖ်ဝဲကို ပြင်ဆင်ပြီး Grove စာကြည့်တိုက်များကို တပ်ဆင်ပါ။

1. သင်၏ `ssh` session မှ အောက်ပါ command ကို လုပ်ဆောင်၍ Pi ကို အပ်ဒိတ်လုပ်ပြီး ပြန်လည်စတင်ပါ။

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi ကို အပ်ဒိတ်လုပ်ပြီး ပြန်လည်စတင်ပါမည်။ Pi ပြန်လည်စတင်သည့်အခါ `ssh` session သည် အဆုံးသတ်မည်ဖြစ်သောကြောင့် စက္ကန့် ၃၀ ခန့် စောင့်ပြီးမှ ပြန်လည်ချိတ်ဆက်ပါ။

1. ပြန်လည်ချိတ်ဆက်ထားသော `ssh` session မှ Grove ဟာ့ဒ်ဝဲအတွက် လိုအပ်သော စာကြည့်တိုက်အားလုံးကို တပ်ဆင်ရန် အောက်ပါ command များကို လုပ်ဆောင်ပါ။

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ၎င်းသည် Python package များ တပ်ဆင်ရန် Git နှင့် Pip ကို ဦးစွာတပ်ဆင်ပေးသည်။

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. အောက်ပါ command ကို လုပ်ဆောင်၍ Pi ကို ပြန်လည်စတင်ပါ။

    ```sh
    sudo reboot
    ```

    ဤ `ssh` session သည် Pi ပြန်လည်စတင်သည့်အခါ အဆုံးသတ်မည်ဖြစ်သည်။ ပြန်လည်ချိတ်ဆက်ရန် မလိုအပ်ပါ။

#### အဝေးမှ ဝင်ရောက်နိုင်ရန် VS Code ကို ပြင်ဆင်ခြင်း

Pi ကို ပြင်ဆင်ပြီးပါက Visual Studio Code ကို အသုံးပြု၍ ၎င်းသို့ ချိတ်ဆက်နိုင်သည် (VS Code) ဖြင့် သင့်ကွန်ပျူတာမှ ချိတ်ဆက်နိုင်သည်။ ၎င်းသည် အခမဲ့ developer စာသားတည်းဖြတ်ကိရိယာဖြစ်ပြီး သင့်စက်ပစ္စည်းကုဒ်ကို Python ဖြင့် ရေးသားရန် အသုံးပြုမည်ဖြစ်သည်။

##### လုပ်ငန်းတာဝန် - အဝေးမှ ဝင်ရောက်နိုင်ရန် VS Code ကို ပြင်ဆင်ခြင်း

လိုအပ်သော ဆော့ဖ်ဝဲကို တပ်ဆင်ပြီး သင်၏ Pi သို့ အဝေးမှ ချိတ်ဆက်ပါ။

1. ညွှန်ကြားချက်များကို လိုက်နာ၍ သင့်ကွန်ပျူတာတွင် VS Code ကို တပ်ဆင်ပါ [VS Code စာရွက်စာတမ်း](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ပါ ညွှန်ကြားချက်များကို လိုက်နာပါ [SSH အသုံးပြု၍ VS Code Remote Development လုပ်ဆောင်ခြင်းဆိုင်ရာ စာရွက်စာတမ်း](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) လိုအပ်သော အစိတ်အပိုင်းများကို တပ်ဆင်ရန်

1. တူညီသော ညွှန်ကြားချက်များကို လိုက်နာ၍ VS Code ကို Pi နှင့် ချိတ်ဆက်ပါ

1. ချိတ်ဆက်ပြီးသည်နှင့် [extension များကို စီမံခန့်ခွဲခြင်း](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ဆိုင်ရာ ညွှန်ကြားချက်များကို လိုက်နာ၍ [Pylance extension](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ကို Pi ပေါ်တွင် အဝေးမှ တပ်ဆင်ပါ

## Hello world

ပရိုဂရမ်းမင်းဘာသာစကား သို့မဟုတ် နည်းပညာအသစ်ကို စတင်လေ့လာသည့်အခါ စာသားကဲ့သို့သော အရာတစ်ခုကို ထုတ်ပြသည့် အသေးစားအက်ပ်တစ်ခုဖြစ်သော 'Hello World' အက်ပ်ကို ဖန်တီးခြင်းသည် ရိုးရာအစဉ်အလာတစ်ခုဖြစ်သည် `"Hello World"` ကိရိယာအားလုံးကို မှန်ကန်စွာ ပြင်ဆင်ထားကြောင်း ပြသရန်။

Pi အတွက် Hello World အက်ပ်သည် Python နှင့် Visual Studio Code ကို မှန်ကန်စွာ တပ်ဆင်ထားကြောင်း သေချာစေမည်ဖြစ်သည်။

ဤအက်ပ်ကို အမည်ရှိသော ဖိုလ်ဒါတစ်ခုတွင် ထားရှိမည် `nightlight`ဖြစ်ပြီး၊ nightlight အက်ပ်ကို တည်ဆောက်ရန် ဤလုပ်ငန်းတာဝန်၏ နောက်ပိုင်းအပိုင်းများတွင် မတူညီသော ကုဒ်များဖြင့် ပြန်လည်အသုံးပြုမည်ဖြစ်သည်။

### လုပ်ငန်းတာဝန် - hello world

Hello World အက်ပ်ကို ဖန်တီးပါ။

1. Pi ပေါ်တွင် တိုက်ရိုက်ဖြစ်စေ၊ Remote SSH extension ကို အသုံးပြု၍ Pi နှင့် ချိတ်ဆက်ထားသော သင့်ကွန်ပျူတာပေါ်တွင်ဖြစ်စေ VS Code ကို ဖွင့်ပါ

1. အောက်ပါ menu ကိုရွေးချယ်၍ VS Code Terminal ကို ဖွင့်ပါ *Terminal -> New Terminal ကိုရွေးချယ်ခြင်း သို့မဟုတ် `` CTRL+` ``။ `pi` အသုံးပြုသူ၏ home directory တွင်

1. သင့်ကုဒ်အတွက် directory တစ်ခုဖန်တီးပြီး ထို directory အတွင်းတွင် `app.py` ဟုအမည်ပေးထားသော Python ဖိုင်တစ်ခု ဖန်တီးရန် အောက်ပါ command များကို run ပါ။

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. အောက်ပါအတိုင်းရွေးချယ်၍ ဤ folder ကို VS Code တွင် ဖွင့်ပါ။ *File -> Open...* ကိုရွေးချယ်ပြီး *nightlight* folder ကိုရွေးချယ်ကာ **OK**

    ![nightlight folder ကိုပြသထားသော VS Code ဖွင့်ရန် dialog](../../../../../translated_images/my/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. VS Code explorer မှ `app.py` ဖိုင်ကိုဖွင့်ပြီး အောက်ပါ code ကို ထည့်ပါ။

    ```python
    print('Hello World!')
    ```

    ဤ `print` function သည် ၎င်းထံသို့ ပေးပို့သည့် မည်သည့်အရာကိုမဆို console တွင် ထုတ်ပြပေးသည်။

1. Python app ကို run ရန် VS Code Terminal မှ အောက်ပါအတိုင်း run ပါ။

    ```sh
    python app.py
    ```

    > 💁 သင့်ကွန်ပျူတာတွင် Python 3 အပြင် Python 2 ကိုပါ ထည့်သွင်းထားပါက ဤ code ကို run ရန် `python3` ကို တိတိကျကျ ခေါ်သုံးရန် လိုအပ်နိုင်သည်။ (နောက်ဆုံးထွက်ဗားရှင်း)ဖြစ်သည်။ Python2 ကို ထည့်သွင်းထားပါက `python` ကို ခေါ်သုံးခြင်းသည် Python 3 အစား Python 2 ကို အသုံးပြုမည်ဖြစ်သည်။ ပုံမှန်အားဖြင့် Raspberry Pi OS ၏ နောက်ဆုံးထွက်ဗားရှင်းများတွင် Python 3 ကိုသာ ထည့်သွင်းထားသည်။

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 ဤ code ကို [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) folder တွင် တွေ့နိုင်သည်။

😀 သင့် 'Hello World' ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->