# Raspberry Pi

ឧបករណ៍ [Raspberry Pi](https://raspberrypi.org) គឺជាកុំព្យូទ័របន្ទះតែមួយ។ អ្នកអាចបន្ថែមឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍បញ្ជាសកម្មភាព ដោយប្រើឧបករណ៍ និងប្រព័ន្ធអេកូឡូស៊ីជាច្រើនប្រភេទ ហើយសម្រាប់មេរៀនទាំងនេះ យើងនឹងប្រើប្រព័ន្ធអេកូឡូស៊ីផ្នែករឹងមួយដែលមានឈ្មោះថា [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)។ អ្នកនឹងសរសេរកូដសម្រាប់ Pi របស់អ្នក និងចូលប្រើឧបករណ៍ចាប់សញ្ញា Grove ដោយប្រើ Python។

![Raspberry Pi 4](../../../../../translated_images/km/raspberry-pi-4.fd4590d308c3d456.webp)

## ការរៀបចំ

ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi ជាផ្នែករឹង IoT របស់អ្នក អ្នកមានជម្រើសពីរ គឺអាចធ្វើមេរៀនទាំងអស់នេះ និងសរសេរកូដដោយផ្ទាល់នៅលើ Pi ឬអាចភ្ជាប់ពីចម្ងាយទៅកាន់ Pi ដែលដំណើរការដោយគ្មានម៉ូនីទ័រ ក្តារចុច និងកណ្ដុរ ហើយសរសេរកូដពីកុំព្យូទ័ររបស់អ្នក។

មុនពេលចាប់ផ្តើម អ្នកក៏ត្រូវភ្ជាប់ Grove Base Hat ទៅនឹង Pi របស់អ្នកផងដែរ។

### កិច្ចការ - ការរៀបចំ

ដំឡើង Grove base hat នៅលើ Pi របស់អ្នក និងកំណត់រចនាសម្ព័ន្ធ Pi

1. ភ្ជាប់ Grove base hat ទៅនឹង Pi របស់អ្នក។ រន្ធនៅលើ hat នឹងគ្របលើម្ជុល GPIO ទាំងអស់របស់ Pi ដោយរុញចុះតាមម្ជុលរហូតដល់វាជាប់ណែននៅលើបន្ទះ។ វានៅពីលើ Pi និងគ្របវា។

    ![ការដំឡើង Grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. សម្រេចចិត្តថាអ្នកចង់សរសេរកម្មវិធីសម្រាប់ Pi របស់អ្នកតាមរបៀបណា ហើយទៅកាន់ផ្នែកពាក់ព័ន្ធខាងក្រោម៖

    * [ធ្វើការដោយផ្ទាល់នៅលើ Pi របស់អ្នក](#work-directly-on-your-pi)
    * [ចូលប្រើពីចម្ងាយដើម្បីសរសេរកូដសម្រាប់ Pi](#remote-access-to-code-the-pi)

### ធ្វើការដោយផ្ទាល់នៅលើ Pi របស់អ្នក

ប្រសិនបើអ្នកចង់ធ្វើការដោយផ្ទាល់នៅលើ Pi របស់អ្នក អ្នកអាចប្រើកំណែ desktop របស់ Raspberry Pi OS ហើយដំឡើងឧបករណ៍ទាំងអស់ដែលអ្នកត្រូវការ។

#### កិច្ចការ - ធ្វើការដោយផ្ទាល់នៅលើ Pi របស់អ្នក

រៀបចំ Pi របស់អ្នកសម្រាប់ការអភិវឌ្ឍ។

1. អនុវត្តតាមសេចក្ដីណែនាំក្នុង [មគ្គុទ្ទេសក៍រៀបចំ Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) ដើម្បីរៀបចំ Pi របស់អ្នក សូមភ្ជាប់វាទៅនឹងក្តារចុច/កណ្ដុរ/និងម៉ូនីទ័រ ភ្ជាប់វាទៅនឹងបណ្តាញ WiFi ឬ Ethernet របស់អ្នក ហើយធ្វើបច្ចុប្បន្នភាពកម្មវិធី។

ដើម្បីសរសេរកម្មវិធីសម្រាប់ Pi ដោយប្រើឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍បញ្ជាសកម្មភាព Grove អ្នកត្រូវដំឡើងកម្មវិធីកែសម្រួលមួយ ដើម្បីអាចសរសេរកូដឧបករណ៍ ព្រមទាំងបណ្ណាល័យ និងឧបករណ៍ផ្សេងៗដែលធ្វើអន្តរកម្មជាមួយផ្នែករឹង Grove។

1. បន្ទាប់ពី Pi របស់អ្នកបានចាប់ផ្ដើមឡើងវិញ សូមបើក Terminal ដោយចុចលើរូបតំណាង **Terminal** នៅលើរបារម៉ឺនុយខាងលើ ឬជ្រើសរើស *ម៉ឺនុយ -> គ្រឿងបន្លាស់ -> Terminal*

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីធានាថា OS និងកម្មវិធីដែលបានដំឡើងទាន់សម័យ៖

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីដំឡើងបណ្ណាល័យទាំងអស់ដែលត្រូវការសម្រាប់ផ្នែករឹង Grove៖

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ដំណើរការនេះចាប់ផ្ដើមដោយដំឡើង Git រួមជាមួយ Pip សម្រាប់ដំឡើងកញ្ចប់ Python។

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ចាប់ផ្ដើម Pi ឡើងវិញ ដោយប្រើម៉ឺនុយ ឬដំណើរការពាក្យបញ្ជាខាងក្រោមក្នុង Terminal៖

    ```sh
    sudo reboot
    ```

1. បន្ទាប់ពី Pi បានចាប់ផ្ដើមឡើងវិញ សូមបើក Terminal ឡើងវិញ ហើយដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីដំឡើង [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - នេះគឺជាកម្មវិធីកែសម្រួលដែលអ្នកនឹងប្រើដើម្បីសរសេរកូដឧបករណ៍របស់អ្នកជា Python។

    ```sh
    sudo apt install code
    ```

    បន្ទាប់ពីដំឡើងរួច VS Code នឹងអាចបើកបានពីម៉ឺនុយខាងលើ។

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. ដំឡើង Pylance។ នេះជាផ្នែកបន្ថែមសម្រាប់ VS Code ដែលផ្ដល់ការគាំទ្រភាសា Python។ សូមមើល [ឯកសារណែនាំអំពីផ្នែកបន្ថែម Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) សម្រាប់សេចក្ដីណែនាំអំពីការដំឡើងផ្នែកបន្ថែមនេះក្នុង VS Code។

### ចូលប្រើពីចម្ងាយដើម្បីសរសេរកូដសម្រាប់ Pi

ជំនួសឱ្យការសរសេរកូដដោយផ្ទាល់នៅលើ Pi អ្នកអាចឱ្យវាដំណើរការដោយគ្មានម៉ូនីទ័រ ក្តារចុច/កណ្ដុរ/និងម៉ូនីទ័រ ហើយកំណត់រចនាសម្ព័ន្ធ និងសរសេរកូដនៅលើវាពីកុំព្យូទ័ររបស់អ្នក ដោយប្រើ Visual Studio Code។

#### រៀបចំ Pi OS

ដើម្បីសរសេរកូដពីចម្ងាយ ត្រូវដំឡើង Pi OS នៅលើកាត SD។

##### កិច្ចការ - រៀបចំ Pi OS

រៀបចំ Pi OS ដែលដំណើរការដោយគ្មានម៉ូនីទ័រ។

1. ទាញយក **Raspberry Pi Imager** ពី [ទំព័រកម្មវិធី Raspberry Pi OS](https://www.raspberrypi.org/software/) ហើយដំឡើងវា

1. បញ្ចូលកាត SD ទៅក្នុងកុំព្យូទ័ររបស់អ្នក ដោយប្រើអាដាប់ទ័រប្រសិនបើចាំបាច់

1. បើក Raspberry Pi Imager

1. នៅក្នុង Raspberry Pi Imager សូមជ្រើសរើសប៊ូតុង **CHOOSE OS** បន្ទាប់មកជ្រើសរើស *Raspberry Pi OS (ផ្សេងទៀត)*, បន្ទាប់មកជ្រើសរើស *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager ដែលបានជ្រើសរើស Raspberry Pi OS Lite](../../../../../translated_images/km/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite គឺជាកំណែរបស់ Raspberry Pi OS ដែលមិនមាន UI ផ្ទៃតុ ឬឧបករណ៍ផ្អែកលើ UI ទេ។ វាមិនចាំបាច់សម្រាប់ Pi ដែលដំណើរការដោយគ្មានម៉ូនីទ័រទេ ហើយធ្វើឱ្យការដំឡើងមានទំហំតូចជាងមុន និងពេលចាប់ផ្ដើមលឿនជាងមុន។

1. ជ្រើសរើសប៊ូតុង **CHOOSE STORAGE** បន្ទាប់មកជ្រើសរើសកាត SD របស់អ្នក

1. បើក **Advanced Options** ដោយចុច `Ctrl+Shift+X`។ ជម្រើសទាំងនេះអនុញ្ញាតឱ្យកំណត់រចនាសម្ព័ន្ធ Raspberry Pi OS មួយចំនួនជាមុន មុនពេលសរសេរវាទៅកាន់កាត SD។

    1. ធីកប្រអប់ **Enable SSH** ហើយកំណត់ពាក្យសម្ងាត់សម្រាប់ `pi` អ្នកប្រើ។ នេះគឺជាពាក្យសម្ងាត់ដែលអ្នកនឹងប្រើដើម្បីចូលទៅកាន់ Pi នៅពេលក្រោយ។

    1. ប្រសិនបើអ្នកមានគម្រោងភ្ជាប់ទៅ Pi តាមរយៈ WiFi សូមធីកប្រអប់ **Configure WiFi** ហើយបញ្ចូល SSID និងពាក្យសម្ងាត់ WiFi របស់អ្នក ព្រមទាំងជ្រើសរើសប្រទេស WiFi របស់អ្នក។ អ្នកមិនចាំបាច់ធ្វើដូច្នេះទេ ប្រសិនបើអ្នកនឹងប្រើខ្សែ Ethernet។ ត្រូវប្រាកដថាបណ្តាញដែលអ្នកភ្ជាប់គឺជាបណ្តាញតែមួយដែលកុំព្យូទ័ររបស់អ្នកកំពុងប្រើ។

    1. ធីកប្រអប់ **Set locale settings** ហើយកំណត់ប្រទេស និងតំបន់ម៉ោងរបស់អ្នក

    1. ជ្រើសរើសប៊ូតុង **SAVE** ។

1. ជ្រើសរើសប៊ូតុង **WRITE** ដើម្បីសរសេរ OS ទៅកាន់កាត SD។ ប្រសិនបើអ្នកកំពុងប្រើ macOS អ្នកនឹងត្រូវបានស្នើឱ្យបញ្ចូលពាក្យសម្ងាត់របស់អ្នក ព្រោះឧបករណ៍មូលដ្ឋានដែលសរសេររូបភាពថាសត្រូវការសិទ្ធិចូលប្រើកម្រិតខ្ពស់។

OS នឹងត្រូវបានសរសេរទៅកាន់កាត SD ហើយនៅពេលបញ្ចប់ OS នឹងដកកាតចេញ ហើយជូនដំណឹងដល់អ្នក។ ដកកាត SD ចេញពីកុំព្យូទ័រ បញ្ចូលវាទៅក្នុង Pi បើកថាមពល Pi ហើយរង់ចាំប្រហែល 2 នាទី ដើម្បីឱ្យវាចាប់ផ្ដើមបានត្រឹមត្រូវ។

#### ភ្ជាប់ទៅ Pi

ជំហានបន្ទាប់គឺចូលប្រើ Pi ពីចម្ងាយ។ អ្នកអាចធ្វើដូច្នេះដោយប្រើ `ssh`ដែលមាននៅលើ macOS, Linux និង Windows កំណែថ្មីៗ។

##### កិច្ចការ - ភ្ជាប់ទៅ Pi

ចូលប្រើ Pi ពីចម្ងាយ។

1. បើក Terminal ឬ Command Prompt ហើយបញ្ចូលពាក្យបញ្ជាខាងក្រោម ដើម្បីភ្ជាប់ទៅ Pi៖

    ```sh
    ssh pi@raspberrypi.local
    ```

    ប្រសិនបើអ្នកកំពុងប្រើ Windows កំណែចាស់ដែលមិនមាន `ssh` បានដំឡើង អ្នកអាចប្រើ OpenSSH បាន។ អ្នកអាចស្វែងរកសេចក្ដីណែនាំអំពីការដំឡើងនៅក្នុង [ឯកសារណែនាំអំពីការដំឡើង OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. វាគួរតែភ្ជាប់ទៅ Pi របស់អ្នក ហើយស្នើឱ្យបញ្ចូលពាក្យសម្ងាត់។

    ការស្វែងរកកុំព្យូទ័រនៅលើបណ្តាញរបស់អ្នកដោយប្រើ `<hostname>.local` គឺជាមុខងារដែលទើបតែមាននៅក្នុង Linux និង Windows។ ប្រសិនបើអ្នកកំពុងប្រើ Linux ឬ Windows ហើយមានកំហុសណាមួយអំពីការរកមិនឃើញ Hostname អ្នកត្រូវដំឡើងកម្មវិធីបន្ថែម ដើម្បីបើកដំណើរការបណ្តាញ ZeroConf (ដែល Apple ហៅថា Bonjour ផងដែរ):

    1. ប្រសិនបើអ្នកកំពុងប្រើ Linux សូមដំឡើង Avahi ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. ប្រសិនបើអ្នកកំពុងប្រើ Windows វិធីងាយស្រួលបំផុតក្នុងការបើក ZeroConf គឺដំឡើង [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)។ អ្នកក៏អាចដំឡើង [iTunes for Windows](https://www.apple.com/itunes/download/) ដើម្បីទទួលបានកំណែថ្មីជាងនេះនៃឧបករណ៍ប្រើប្រាស់ (ដែលមិនមានជាកម្មវិធីឯករាជ្យទេ).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. បញ្ចូលពាក្យសម្ងាត់ដែលអ្នកបានកំណត់ក្នុង Advanced Options របស់ Raspberry Pi Imager

#### កំណត់រចនាសម្ព័ន្ធកម្មវិធីនៅលើ Pi

នៅពេលអ្នកបានភ្ជាប់ទៅ Pi ហើយ អ្នកត្រូវធានាថា OS ទាន់សម័យ ហើយដំឡើងបណ្ណាល័យ និងឧបករណ៍ផ្សេងៗដែលធ្វើអន្តរកម្មជាមួយផ្នែករឹង Grove។

##### កិច្ចការ - កំណត់រចនាសម្ព័ន្ធកម្មវិធីនៅលើ Pi

កំណត់រចនាសម្ព័ន្ធកម្មវិធីដែលបានដំឡើងនៅលើ Pi និងដំឡើងបណ្ណាល័យ Grove។

1. ពីសម័យ `ssh` របស់អ្នក សូមដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីធ្វើបច្ចុប្បន្នភាព រួចចាប់ផ្ដើម Pi ឡើងវិញ៖

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi នឹងត្រូវបានធ្វើបច្ចុប្បន្នភាព និងចាប់ផ្ដើមឡើងវិញ។ សម័យ `ssh` នឹងបញ្ចប់នៅពេល Pi ចាប់ផ្ដើមឡើងវិញ ដូច្នេះទុកវាប្រហែល 30 វិនាទី រួចភ្ជាប់ឡើងវិញ។

1. ពីសម័យ `ssh` ដែលបានភ្ជាប់ឡើងវិញ សូមដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីដំឡើងបណ្ណាល័យទាំងអស់ដែលត្រូវការសម្រាប់ផ្នែករឹង Grove៖

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ដំណើរការនេះចាប់ផ្ដើមដោយដំឡើង Git រួមជាមួយ Pip សម្រាប់ដំឡើងកញ្ចប់ Python។

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. ចាប់ផ្ដើម Pi ឡើងវិញ ដោយដំណើរការពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    sudo reboot
    ```

    សម័យ `ssh` នឹងបញ្ចប់នៅពេល Pi ចាប់ផ្ដើមឡើងវិញ។ មិនចាំបាច់ភ្ជាប់ឡើងវិញទេ។

#### កំណត់រចនាសម្ព័ន្ធ VS Code សម្រាប់ការចូលប្រើពីចម្ងាយ

នៅពេល Pi ត្រូវបានកំណត់រចនាសម្ព័ន្ធរួច អ្នកអាចភ្ជាប់ទៅវាដោយប្រើ Visual Studio Code (VS Code) ពីកុំព្យូទ័ររបស់អ្នក - នេះគឺជាកម្មវិធីកែសម្រួលអត្ថបទសម្រាប់អ្នកអភិវឌ្ឍន៍ដោយឥតគិតថ្លៃ ដែលអ្នកនឹងប្រើដើម្បីសរសេរកូដឧបករណ៍របស់អ្នកជា Python។

##### កិច្ចការ - កំណត់រចនាសម្ព័ន្ធ VS Code សម្រាប់ការចូលប្រើពីចម្ងាយ

ដំឡើងកម្មវិធីដែលត្រូវការ និងភ្ជាប់ទៅ Pi របស់អ្នកពីចម្ងាយ។

1. ដំឡើង VS Code នៅលើកុំព្យូទ័ររបស់អ្នក ដោយអនុវត្តតាម [ឯកសារណែនាំអំពី VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. អនុវត្តតាមសេចក្ដីណែនាំក្នុង [ឯកសារណែនាំអំពី VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) ដើម្បីដំឡើងសមាសធាតុដែលត្រូវការ

1. អនុវត្តតាមសេចក្ដីណែនាំដូចគ្នា ដើម្បីភ្ជាប់ VS Code ទៅ Pi

1. បន្ទាប់ពីបានភ្ជាប់រួច សូមអនុវត្តតាម [សេចក្ដីណែនាំអំពីការគ្រប់គ្រងផ្នែកបន្ថែម](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) ដើម្បីដំឡើង [ផ្នែកបន្ថែម Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ពីចម្ងាយទៅកាន់ Pi

## សួស្តី ពិភពលោក

តាមប្រពៃណី នៅពេលចាប់ផ្ដើមរៀនភាសាសរសេរកម្មវិធី ឬបច្ចេកវិទ្យាថ្មី គេបង្កើតកម្មវិធី «សួស្តី ពិភពលោក» មួយ ដែលជាកម្មវិធីតូចមួយបង្ហាញអ្វីមួយដូចជាអត្ថបទ `"Hello World"` ដើម្បីបង្ហាញថាឧបករណ៍ទាំងអស់ត្រូវបានកំណត់រចនាសម្ព័ន្ធត្រឹមត្រូវ។

កម្មវិធី Hello World សម្រាប់ Pi នឹងធានាថា Python និង Visual Studio Code ត្រូវបានដំឡើងត្រឹមត្រូវ។

កម្មវិធីនេះនឹងស្ថិតនៅក្នុងថតមួយដែលមានឈ្មោះថា `nightlight`ហើយវានឹងត្រូវបានប្រើឡើងវិញជាមួយកូដផ្សេងៗក្នុងផ្នែកបន្ទាប់នៃកិច្ចការនេះ ដើម្បីបង្កើតកម្មវិធីភ្លើងរាត្រី។

### កិច្ចការ - សួស្តី ពិភពលោក

បង្កើតកម្មវិធី Hello World។

1. បើក VS Code ដោយផ្ទាល់នៅលើ Pi ឬនៅលើកុំព្យូទ័ររបស់អ្នក ហើយភ្ជាប់ទៅ Pi ដោយប្រើផ្នែកបន្ថែម Remote SSH

1. បើកស្ថានីយ VS Code ដោយជ្រើសរើស *ស្ថានីយ -> ស្ថានីយថ្មី ឬចុច `` CTRL+` ``. វានឹងបើកទៅកាន់ `pi` ថតផ្ទះរបស់អ្នកប្រើ។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមដើម្បីបង្កើតថតសម្រាប់កូដរបស់អ្នក និងបង្កើតឯកសារ Python មួយឈ្មោះ `app.py` នៅក្នុងថតនោះ៖

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. បើកថតនេះក្នុង VS Code ដោយជ្រើសរើស *ឯកសារ -> បើក...* ហើយជ្រើសរើសថត *nightlight* បន្ទាប់មកជ្រើសរើស **យល់ព្រម**

    ![ប្រអប់បើកឯកសាររបស់ VS Code ដែលបង្ហាញថត nightlight](../../../../../translated_images/km/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. បើកឯកសារ `app.py` ពីកម្មវិធីរុករកឯកសាររបស់ VS Code ហើយបន្ថែមកូដខាងក្រោម៖

    ```python
    print('Hello World!')
    ```

    អនុគមន៍ `print` បោះពុម្ពអ្វីក៏ដោយដែលបានបញ្ជូនទៅវា នៅក្នុងកុងសូល។

1. ពីស្ថានីយ VS Code ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីដំណើរការកម្មវិធី Python របស់អ្នក៖

    ```sh
    python app.py
    ```

    > 💁 អ្នកប្រហែលជាត្រូវហៅ `python3` យ៉ាងច្បាស់ ដើម្បីដំណើរការកូដនេះ ប្រសិនបើអ្នកបានដំឡើង Python 2 បន្ថែមពីលើ Python 3 ((កំណែចុងក្រោយបំផុត)). ប្រសិនបើអ្នកបានដំឡើង Python2 នោះការហៅ `python` នឹងប្រើ Python 2 ជំនួសឱ្យ Python 3។ តាមលំនាំដើម កំណែ Raspberry Pi OS ចុងក្រោយបំផុតមានតែ Python 3 ប៉ុណ្ណោះដែលបានដំឡើង។

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) ។

😀 កម្មវិធី 'Hello World' របស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->