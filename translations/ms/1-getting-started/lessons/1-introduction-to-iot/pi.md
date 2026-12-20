# Raspberry Pi

ialah [Raspberry Pi](https://raspberrypi.org) ialah komputer papan tunggal. Anda boleh menambahkan penderia dan penggerak menggunakan pelbagai peranti dan ekosistem, dan untuk pelajaran ini kita akan menggunakan ekosistem perkakasan yang dipanggil [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Anda akan menulis kod untuk Pi dan mengakses penderia Grove menggunakan Python.

![Raspberry Pi 4](../../../../../translated_images/ms/raspberry-pi-4.fd4590d308c3d456.webp)

## Persediaan

Jika anda menggunakan Raspberry Pi sebagai perkakasan IoT anda, terdapat dua pilihan — anda boleh mengikuti semua pelajaran ini dan menulis kod secara langsung pada Pi, atau menyambung dari jauh ke Pi 'tanpa kepala' dan menulis kod daripada komputer anda.

Sebelum bermula, anda juga perlu menyambungkan Grove Base Hat kepada Pi anda.

### Tugas — persediaan

Pasang Grove Base Hat pada Pi anda dan konfigurasikan Pi

1. Sambungkan Grove Base Hat kepada Pi anda. Soket pada hat ini muat pada semua pin GPIO pada Pi. Luncurkannya sepenuhnya ke bawah pin supaya terpasang kukuh pada tapaknya. Hat ini terletak di atas Pi dan menutupinya.

    ![Memasang Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Tentukan cara anda mahu memprogramkan Pi, kemudian pergi ke bahagian yang berkaitan di bawah:

    * [Bekerja secara langsung pada Pi anda](#work-directly-on-your-pi)
    * [Akses jauh untuk menulis kod pada Pi](#remote-access-to-code-the-pi)

### Bekerja secara langsung pada Pi anda

Jika anda mahu bekerja secara langsung pada Pi, anda boleh menggunakan versi desktop Raspberry Pi OS dan memasang semua alatan yang diperlukan.

#### Tugas — bekerja secara langsung pada Pi anda

Sediakan Pi anda untuk pembangunan.

1. Ikuti arahan dalam [panduan persediaan Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) untuk menyediakan Pi anda, menyambungkannya kepada papan kekunci/tetikus/dan monitor, menyambungkannya kepada rangkaian WiFi atau ethernet anda, serta mengemas kini perisian.

Untuk memprogramkan Pi menggunakan penderia dan penggerak Grove, anda perlu memasang editor yang membolehkan anda menulis kod peranti, serta pelbagai pustaka dan alatan yang berinteraksi dengan perkakasan Grove.

1. Selepas Pi anda dimulakan semula, lancarkan Terminal dengan mengklik **ikon Terminal** pada bar menu atas, atau pilih *Menu -> Aksesori -> Terminal*

1. Jalankan arahan berikut untuk memastikan OS dan perisian yang dipasang dikemas kini:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Jalankan arahan berikut untuk memasang semua pustaka yang diperlukan untuk perkakasan Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Langkah ini bermula dengan memasang Git, bersama-sama Pip untuk memasang pakej Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Mulakan semula Pi sama ada melalui menu atau dengan menjalankan arahan berikut dalam Terminal:

    ```sh
    sudo reboot
    ```

1. Selepas Pi dimulakan semula, lancarkan semula Terminal dan jalankan arahan berikut untuk memasang [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — editor ini akan digunakan untuk menulis kod peranti anda dalam Python.

    ```sh
    sudo apt install code
    ```

    Selepas dipasang, VS Code boleh diakses daripada menu atas.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pasang Pylance. Ini ialah sambungan untuk VS Code yang menyediakan sokongan bahasa Python. Rujuk [dokumentasi sambungan Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk mendapatkan arahan tentang cara memasang sambungan ini dalam VS Code.

### Akses jauh untuk menulis kod pada Pi

Daripada menulis kod secara langsung pada Pi, Pi boleh dijalankan 'tanpa kepala', iaitu tanpa disambungkan kepada papan kekunci/tetikus/dan monitor, kemudian dikonfigurasikan serta digunakan untuk menulis kod daripada komputer anda menggunakan Visual Studio Code.

#### Sediakan Pi OS

Untuk menulis kod dari jauh, Pi OS perlu dipasang pada kad SD.

##### Tugas — sediakan Pi OS

Sediakan Pi OS tanpa kepala.

1. Muat turun **Raspberry Pi Imager** daripada [halaman perisian Raspberry Pi OS](https://www.raspberrypi.org/software/) dan pasangkannya

1. Masukkan kad SD ke dalam komputer anda, menggunakan penyesuai jika perlu

1. Lancarkan Raspberry Pi Imager

1. Dalam Raspberry Pi Imager, pilih butang **CHOOSE OS** , kemudian pilih *Raspberry Pi OS (Other)*, diikuti dengan *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager dengan Raspberry Pi OS Lite dipilih](../../../../../translated_images/ms/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite ialah versi Raspberry Pi OS yang tidak mempunyai UI desktop atau alatan berasaskan UI. Semua ini tidak diperlukan untuk Pi tanpa kepala, dan menjadikan pemasangan lebih kecil serta masa but lebih pantas.

1. Pilih butang **CHOOSE STORAGE** , kemudian pilih kad SD anda

1. Lancarkan **Advanced Options** dengan menekan `Ctrl+Shift+X`. Pilihan ini membolehkan beberapa tetapan awal Raspberry Pi OS dibuat sebelum OS ditulis pada kad SD.

    1. Tandakan kotak pilihan **Enable SSH** , dan tetapkan kata laluan untuk `pi` pengguna. Kata laluan ini akan digunakan untuk log masuk ke Pi kemudian.

    1. Jika anda bercadang untuk menyambung ke Pi melalui WiFi, tandakan kotak pilihan **Configure WiFi** , masukkan SSID dan kata laluan WiFi anda, serta pilih negara WiFi anda. Anda tidak perlu melakukan ini jika menggunakan kabel ethernet. Pastikan rangkaian yang disambungkan sama dengan rangkaian komputer anda.

    1. Tandakan kotak pilihan **Set locale settings** , kemudian tetapkan negara dan zon waktu anda

    1. Pilih butang **SAVE** anda

1. Pilih butang **WRITE** untuk menulis OS pada kad SD. Jika anda menggunakan macOS, anda akan diminta memasukkan kata laluan kerana alat asas yang menulis imej cakera memerlukan akses istimewa.

OS akan ditulis pada kad SD. Setelah selesai, OS akan mengeluarkan kad itu dan memaklumkan anda. Keluarkan kad SD daripada komputer, masukkannya ke dalam Pi, hidupkan Pi dan tunggu kira-kira 2 minit supaya proses but selesai dengan betul.

#### Sambung ke Pi

Langkah seterusnya ialah mengakses Pi dari jauh. Anda boleh melakukannya menggunakan `ssh`, yang tersedia pada macOS, Linux dan versi Windows terkini.

##### Tugas — sambung ke Pi

Akses Pi dari jauh.

1. Lancarkan Terminal atau Command Prompt, kemudian masukkan arahan berikut untuk menyambung ke Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Jika anda menggunakan versi Windows yang lebih lama dan tidak mempunyai `ssh` dipasang, anda boleh menggunakan OpenSSH. Arahan pemasangan boleh didapati dalam [dokumentasi pemasangan OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Arahan ini sepatutnya menyambungkan anda ke Pi dan meminta kata laluan.

    Keupayaan untuk mencari komputer dalam rangkaian anda menggunakan `<hostname>.local` merupakan tambahan yang agak baharu pada Linux dan Windows. Jika anda menggunakan Linux atau Windows dan mendapat ralat yang menyatakan Nama Hos tidak ditemui, anda perlu memasang perisian tambahan untuk mendayakan rangkaian ZeroConf (yang juga dirujuk oleh Apple sebagai Bonjour):

    1. Jika anda menggunakan Linux, pasang Avahi menggunakan arahan berikut:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Jika anda menggunakan Windows, cara paling mudah untuk mendayakan ZeroConf ialah memasang [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Anda juga boleh memasang [iTunes for Windows](https://www.apple.com/itunes/download/) untuk mendapatkan versi utiliti yang lebih baharu (yang tidak tersedia secara berasingan).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Masukkan kata laluan yang anda tetapkan dalam Advanced Options Raspberry Pi Imager

#### Konfigurasikan perisian pada Pi

Selepas anda menyambung ke Pi, anda perlu memastikan OS dikemas kini dan memasang pelbagai pustaka serta alatan yang berinteraksi dengan perkakasan Grove.

##### Tugas — konfigurasikan perisian pada Pi

Konfigurasikan perisian Pi yang dipasang dan pasang pustaka Grove.

1. Daripada sesi `ssh` anda, jalankan arahan berikut untuk mengemas kini dan kemudian memulakan semula Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi akan dikemas kini dan dimulakan semula. Sesi `ssh` akan tamat apabila Pi dimulakan semula, jadi tunggu kira-kira 30 saat sebelum menyambung semula.

1. Daripada sesi `ssh` yang disambungkan semula, jalankan arahan berikut untuk memasang semua pustaka yang diperlukan bagi perkakasan Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Langkah ini bermula dengan memasang Git, bersama-sama Pip untuk memasang pakej Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Mulakan semula Pi dengan menjalankan arahan berikut:

    ```sh
    sudo reboot
    ```

    Sesi `ssh` akan tamat apabila Pi dimulakan semula. Anda tidak perlu menyambung semula.

#### Konfigurasikan VS Code untuk akses jauh

Selepas Pi dikonfigurasikan, anda boleh menyambung kepadanya menggunakan Visual Studio Code (VS Code) daripada komputer anda — ini ialah editor teks pembangunan percuma yang akan anda gunakan untuk menulis kod peranti dalam Python.

##### Tugas — konfigurasikan VS Code untuk akses jauh

Pasang perisian yang diperlukan dan sambung ke Pi anda dari jauh.

1. Pasang VS Code pada komputer anda dengan mengikuti [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Ikuti arahan dalam [dokumentasi VS Code Remote Development menggunakan SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) untuk memasang komponen yang diperlukan

1. Dengan mengikuti arahan yang sama, sambungkan VS Code kepada Pi

1. Selepas disambungkan, ikuti arahan [mengurus sambungan](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) untuk memasang [sambungan Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) pada Pi dari jauh

## Hello world

Sudah menjadi kebiasaan apabila mula mempelajari bahasa pengaturcaraan atau teknologi baharu untuk mencipta aplikasi 'Hello World' — aplikasi kecil yang memaparkan sesuatu seperti teks `"Hello World"` bagi menunjukkan bahawa semua alatan telah dikonfigurasikan dengan betul.

Aplikasi Hello World untuk Pi akan memastikan Python dan Visual Studio Code dipasang dengan betul.

Aplikasi ini akan berada dalam folder bernama `nightlight`, dan folder itu akan digunakan semula dengan kod yang berbeza dalam bahagian tugasan ini yang seterusnya untuk membina aplikasi lampu malam.

### Tugas — hello world

Cipta aplikasi Hello World.

1. Lancarkan VS Code, sama ada secara langsung pada Pi, atau pada komputer anda selepas menyambung ke Pi menggunakan sambungan Remote SSH

1. Lancarkan Terminal VS Code dengan memilih *Terminal -> Terminal Baharu, atau menekan `` CTRL+` ``. Ia akan dibuka dalam `pi` direktori utama pengguna.

1. Jalankan arahan berikut untuk mencipta direktori bagi kod anda dan mencipta fail Python bernama `app.py` di dalam direktori itu:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Buka folder ini dalam VS Code dengan memilih *Fail -> Buka...* dan memilih folder *nightlight* , kemudian pilih **OK**

    ![Dialog buka VS Code yang memaparkan folder nightlight](../../../../../translated_images/ms/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Buka fail `app.py` daripada penjelajah VS Code dan tambahkan kod berikut:

    ```python
    print('Hello World!')
    ```

    Fungsi `print` mencetak apa-apa yang dihantar kepadanya ke konsol.

1. Daripada Terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python app.py
    ```

    > 💁 Anda mungkin perlu memanggil `python3` secara khusus untuk menjalankan kod ini jika Python 2 dipasang selain Python 3 (versi terkini). Jika Python2 dipasang, memanggil `python` akan menggunakan Python 2 dan bukannya Python 3. Secara lalai, versi Raspberry Pi OS terkini hanya memasang Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Program 'Hello World' anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->