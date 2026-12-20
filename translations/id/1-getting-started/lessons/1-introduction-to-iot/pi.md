# Raspberry Pi

Raspberry Pi [Raspberry Pi](https://raspberrypi.org) adalah komputer papan tunggal. Anda dapat menambahkan sensor dan aktuator menggunakan berbagai perangkat dan ekosistem, dan untuk pelajaran ini kita akan menggunakan ekosistem perangkat keras bernama [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Anda akan menulis kode untuk Pi dan mengakses sensor Grove menggunakan Python.

![Raspberry Pi 4](../../../../../translated_images/id/raspberry-pi-4.fd4590d308c3d456.webp)

## Penyiapan

Jika Anda menggunakan Raspberry Pi sebagai perangkat keras IoT, ada dua pilihan—Anda dapat mengikuti semua pelajaran ini dan menulis kode langsung di Pi, atau mengakses Pi 'headless' dari jarak jauh dan menulis kode dari komputer Anda.

Sebelum memulai, Anda juga perlu memasang Grove Base Hat ke Pi.

### Tugas - penyiapan

Pasang Grove base hat pada Pi dan konfigurasikan Pi

1. Sambungkan Grove base hat ke Pi. Soket pada hat dipasang di atas semua pin GPIO pada Pi, lalu didorong sepenuhnya ke bawah pada pin agar terpasang erat di atas papan. Hat ini dipasang di atas Pi dan menutupinya.

    ![Memasang grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Tentukan cara Anda ingin memprogram Pi, lalu buka bagian yang sesuai di bawah ini:

    * [Bekerja langsung di Pi](#work-directly-on-your-pi)
    * [Akses jarak jauh untuk menulis kode pada Pi](#remote-access-to-code-the-pi)

### Bekerja langsung di Pi

Jika Anda ingin bekerja langsung di Pi, Anda dapat menggunakan Raspberry Pi OS versi desktop dan memasang semua alat yang diperlukan.

#### Tugas - bekerja langsung di Pi

Siapkan Pi untuk pengembangan.

1. Ikuti petunjuk dalam [panduan penyiapan Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) untuk menyiapkan Pi, menyambungkannya ke keyboard,/mouse,/dan monitor, menyambungkannya ke jaringan WiFi atau ethernet, serta memperbarui perangkat lunaknya.

Untuk memprogram Pi menggunakan sensor dan aktuator Grove, Anda perlu memasang editor untuk menulis kode perangkat, serta berbagai pustaka dan alat yang berinteraksi dengan perangkat keras Grove.

1. Setelah Pi dimulai ulang, buka Terminal dengan mengeklik ikon **Terminal** di bilah menu atas, atau pilih *Menu -> Accessories -> Terminal*

1. Jalankan perintah berikut untuk memastikan OS dan perangkat lunak yang terpasang sudah diperbarui:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Jalankan perintah berikut untuk memasang semua pustaka yang diperlukan untuk perangkat keras Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Langkah ini dimulai dengan memasang Git, beserta Pip untuk memasang paket Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Mulai ulang Pi melalui menu atau dengan menjalankan perintah berikut di Terminal:

    ```sh
    sudo reboot
    ```

1. Setelah Pi dimulai ulang, buka kembali Terminal dan jalankan perintah berikut untuk memasang [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - editor ini akan Anda gunakan untuk menulis kode perangkat dengan Python.

    ```sh
    sudo apt install code
    ```

    Setelah terpasang, VS Code akan tersedia dari menu atas.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pasang Pylance. Ini adalah ekstensi untuk VS Code yang menyediakan dukungan bahasa Python. Lihat [dokumentasi ekstensi Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk petunjuk memasang ekstensi ini di VS Code.

### Akses jarak jauh untuk menulis kode pada Pi

Alih-alih menulis kode langsung di Pi, Anda dapat menjalankannya secara 'headless', yaitu tanpa terhubung ke keyboard,/mouse,/dan monitor, lalu mengonfigurasi serta menulis kode untuknya dari komputer menggunakan Visual Studio Code.

#### Menyiapkan Pi OS

Untuk menulis kode dari jarak jauh, Pi OS harus dipasang pada kartu SD.

##### Tugas - menyiapkan Pi OS

Siapkan Pi OS headless.

1. Unduh **Raspberry Pi Imager** dari [halaman perangkat lunak Raspberry Pi OS](https://www.raspberrypi.org/software/) dan pasang

1. Masukkan kartu SD ke komputer, gunakan adaptor jika perlu

1. Jalankan Raspberry Pi Imager

1. Di Raspberry Pi Imager, pilih tombol **CHOOSE OS** , lalu pilih *Raspberry Pi OS (Other)*, diikuti dengan *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager dengan Raspberry Pi OS Lite yang dipilih](../../../../../translated_images/id/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite adalah versi Raspberry Pi OS yang tidak memiliki antarmuka desktop atau alat berbasis antarmuka. Semua itu tidak diperlukan untuk Pi headless, dan ketiadaannya membuat pemasangan lebih kecil serta waktu mulai lebih cepat.

1. Pilih tombol **CHOOSE STORAGE** , lalu pilih kartu SD Anda

1. Buka **Advanced Options** dengan menekan `Ctrl+Shift+X`. Opsi ini memungkinkan beberapa konfigurasi awal Raspberry Pi OS sebelum sistem ditulis ke kartu SD.

    1. Centang kotak **Enable SSH** dan tetapkan kata sandi untuk `pi` pengguna. Kata sandi ini akan Anda gunakan nanti untuk masuk ke Pi.

    1. Jika Anda berencana menyambungkan Pi melalui WiFi, centang kotak **Configure WiFi** dan masukkan SSID serta kata sandi WiFi, lalu pilih negara WiFi Anda. Anda tidak perlu melakukannya jika akan menggunakan kabel ethernet. Pastikan jaringan yang Anda sambungkan sama dengan jaringan komputer Anda.

    1. Centang kotak **Set locale settings** dan tetapkan negara serta zona waktu Anda

    1. Pilih tombol **SAVE** ;

1. Pilih tombol **WRITE** untuk menulis OS ke kartu SD. Jika Anda menggunakan macOS, Anda akan diminta memasukkan kata sandi karena alat yang digunakan untuk menulis image disk memerlukan akses khusus.

OS akan ditulis ke kartu SD. Setelah selesai, kartu akan dikeluarkan oleh OS dan Anda akan diberi tahu. Keluarkan kartu SD dari komputer, masukkan ke Pi, nyalakan Pi, lalu tunggu sekitar 2 menit agar proses boot selesai dengan benar.

#### Menyambungkan ke Pi

Langkah berikutnya adalah mengakses Pi dari jarak jauh. Anda dapat melakukannya menggunakan `ssh`, yang tersedia di macOS, Linux, dan versi Windows terbaru.

##### Tugas - menyambungkan ke Pi

Akses Pi dari jarak jauh.

1. Buka Terminal atau Command Prompt, lalu masukkan perintah berikut untuk menyambungkan ke Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Jika Anda menggunakan Windows versi lama yang belum memiliki `ssh` terpasang, Anda dapat menggunakan OpenSSH. Petunjuk pemasangannya tersedia di [dokumentasi pemasangan OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Ini akan menyambungkan Anda ke Pi dan meminta kata sandi.

    Kemampuan menemukan komputer di jaringan menggunakan `<hostname>.local` merupakan fitur yang relatif baru di Linux dan Windows. Jika Anda menggunakan Linux atau Windows dan mendapatkan pesan kesalahan bahwa Hostname tidak ditemukan, Anda perlu memasang perangkat lunak tambahan untuk mengaktifkan jaringan ZeroConf (yang juga disebut Bonjour oleh Apple):

    1. Jika Anda menggunakan Linux, pasang Avahi menggunakan perintah berikut:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Jika Anda menggunakan Windows, cara termudah untuk mengaktifkan ZeroConf adalah dengan memasang [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Anda juga dapat memasang [iTunes for Windows](https://www.apple.com/itunes/download/) untuk mendapatkan versi utilitas yang lebih baru (yang tidak tersedia secara terpisah).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Masukkan kata sandi yang Anda tetapkan di Advanced Options Raspberry Pi Imager

#### Mengonfigurasi perangkat lunak di Pi

Setelah tersambung ke Pi, pastikan OS sudah diperbarui, lalu pasang berbagai pustaka dan alat yang berinteraksi dengan perangkat keras Grove.

##### Tugas - mengonfigurasi perangkat lunak di Pi

Konfigurasikan perangkat lunak Pi yang terpasang dan pasang pustaka Grove.

1. Dari sesi `ssh` Anda, jalankan perintah berikut untuk memperbarui lalu memulai ulang Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi akan diperbarui dan dimulai ulang. Sesi `ssh` akan berakhir saat Pi dimulai ulang, jadi tunggu sekitar 30 detik sebelum menyambungkan kembali.

1. Dari sesi `ssh` yang tersambung kembali, jalankan perintah berikut untuk memasang semua pustaka yang diperlukan untuk perangkat keras Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Langkah ini dimulai dengan memasang Git, beserta Pip untuk memasang paket Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Mulai ulang Pi dengan menjalankan perintah berikut:

    ```sh
    sudo reboot
    ```

    Sesi `ssh` akan berakhir saat Pi dimulai ulang. Anda tidak perlu menyambungkan kembali.

#### Mengonfigurasi VS Code untuk akses jarak jauh

Setelah Pi dikonfigurasi, Anda dapat menyambungkannya menggunakan Visual Studio Code ((VS Code)) dari komputer Anda—ini adalah editor teks gratis untuk pengembang yang akan Anda gunakan untuk menulis kode perangkat dengan Python.

##### Tugas - mengonfigurasi VS Code untuk akses jarak jauh

Pasang perangkat lunak yang diperlukan dan sambungkan ke Pi dari jarak jauh.

1. Pasang VS Code di komputer dengan mengikuti [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Ikuti petunjuk dalam [dokumentasi VS Code Remote Development menggunakan SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) untuk memasang komponen yang diperlukan

1. Dengan mengikuti petunjuk yang sama, sambungkan VS Code ke Pi

1. Setelah tersambung, ikuti petunjuk [mengelola ekstensi](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) untuk memasang [ekstensi Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) dari jarak jauh ke Pi

## Hello world

Sudah menjadi tradisi saat mulai mempelajari bahasa pemrograman atau teknologi baru untuk membuat aplikasi 'Hello World'—aplikasi kecil yang menampilkan teks seperti `"Hello World"` untuk menunjukkan bahwa semua alat telah dikonfigurasi dengan benar.

Aplikasi Hello World untuk Pi akan memastikan Python dan Visual Studio Code telah terpasang dengan benar.

Aplikasi ini akan berada di folder bernama `nightlight`, dan folder tersebut akan digunakan kembali dengan kode yang berbeda pada bagian selanjutnya dari tugas ini untuk membuat aplikasi lampu malam.

### Tugas - hello world

Buat aplikasi Hello World.

1. Jalankan VS Code, baik langsung di Pi maupun di komputer yang tersambung ke Pi menggunakan ekstensi Remote SSH

1. Luncurkan Terminal VS Code dengan memilih *Terminal -> Terminal Baru, atau menekan `` CTRL+` ``. Terminal akan terbuka di `pi` direktori home pengguna.

1. Jalankan perintah berikut untuk membuat direktori bagi kode Anda, dan membuat file Python bernama `app.py` di dalam direktori tersebut:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Buka folder ini di VS Code dengan memilih *File -> Buka...* dan memilih folder *nightlight* , lalu pilih **OK**

    ![Dialog buka VS Code yang menampilkan folder nightlight](../../../../../translated_images/id/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Buka file `app.py` dari penjelajah VS Code dan tambahkan kode berikut:

    ```python
    print('Hello World!')
    ```

    Fungsi `print` mencetak apa pun yang diteruskan kepadanya ke konsol.

1. Dari Terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python app.py
    ```

    > 💁 Anda mungkin perlu secara eksplisit memanggil `python3` untuk menjalankan kode ini jika Anda menginstal Python 2 selain Python 3 (versi terbaru). Jika Anda menginstal Python2, memanggil `python` akan menggunakan Python 2 alih-alih Python 3. Secara default, versi terbaru Raspberry Pi OS hanya menginstal Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Anda dapat menemukan kode ini di folder [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Program 'Hello World' Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->