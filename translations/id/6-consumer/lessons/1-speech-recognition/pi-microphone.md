# Konfigurasikan mikrofon dan speaker Anda - Raspberry Pi

Di bagian pelajaran ini, Anda akan menambahkan mikrofon dan speaker ke Raspberry Pi.

## Perangkat keras

Raspberry Pi memerlukan mikrofon.

Pi tidak memiliki mikrofon bawaan, jadi Anda perlu menambahkan mikrofon eksternal. Ada beberapa cara untuk melakukannya:

* Mikrofon USB
* Headset USB
* Speakerphone USB all-in-one
* Adaptor audio USB dan mikrofon dengan jack 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Tidak semua mikrofon Bluetooth didukung pada Raspberry Pi, jadi jika Anda memiliki mikrofon atau headset Bluetooth, Anda mungkin mengalami masalah saat memasangkan perangkat atau menangkap audio.

Raspberry Pi dilengkapi jack headphone 3,5 mm. Anda dapat menggunakannya untuk menyambungkan headphone, headset, atau speaker. Anda juga dapat menambahkan speaker menggunakan:

* Audio HDMI melalui monitor atau TV
* Speaker USB
* Headset USB
* Speakerphone USB all-in-one
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) dengan speaker yang terpasang, baik ke jack 3,5 mm maupun ke port JST

## Sambungkan dan konfigurasikan mikrofon dan speaker

Mikrofon dan speaker harus disambungkan dan dikonfigurasikan.

### Tugas - menyambungkan dan mengonfigurasikan mikrofon

1. Sambungkan mikrofon menggunakan metode yang sesuai. Misalnya, sambungkan melalui salah satu port USB.

1. Jika Anda menggunakan ReSpeaker 2-Mics Pi HAT, Anda dapat melepas Grove base hat, lalu memasang ReSpeaker hat sebagai gantinya.

    ![Raspberry Pi dengan ReSpeaker hat](../../../../../translated_images/id/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Anda akan memerlukan tombol Grove nanti dalam pelajaran ini, tetapi tombol tersebut sudah terpasang pada hat ini, jadi Grove base hat tidak diperlukan.

    Setelah hat terpasang, Anda perlu menginstal beberapa driver. Lihat [petunjuk memulai Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) untuk petunjuk penginstalan driver.

    > ⚠️ Petunjuk tersebut menggunakan `git` untuk mengkloning repositori. Jika `git` belum terinstal di Pi Anda, Anda dapat menginstalnya dengan menjalankan perintah berikut:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Jalankan perintah berikut di Terminal pada Pi, atau sambungkan menggunakan VS Code dan sesi SSH jarak jauh, untuk melihat informasi tentang mikrofon yang tersambung:

    ```sh
    arecord -l
    ```

    Anda akan melihat daftar mikrofon yang tersambung. Daftarnya akan terlihat seperti berikut:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Dengan asumsi Anda hanya memiliki satu mikrofon, Anda seharusnya hanya melihat satu entri. Konfigurasi mikrofon bisa rumit di Linux, jadi paling mudah menggunakan satu mikrofon saja dan mencabut mikrofon lainnya.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tugas - menyambungkan dan mengonfigurasikan speaker

1. Sambungkan speaker menggunakan metode yang sesuai.

1. Jalankan perintah berikut di Terminal pada Pi, atau sambungkan menggunakan VS Code dan sesi SSH jarak jauh, untuk melihat informasi tentang speaker yang tersambung:

    ```sh
    aplay -l
    ```

    Anda akan melihat daftar speaker yang tersambung. Daftarnya akan terlihat seperti berikut:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Anda akan selalu melihat `card 0: Headphones` karena ini adalah jack headphone bawaan. Jika Anda menambahkan speaker tambahan, seperti speaker USB, speaker tersebut juga akan ditampilkan.

1. Jika Anda menggunakan speaker tambahan, bukan speaker atau headphone yang tersambung ke jack headphone bawaan, Anda perlu mengaturnya sebagai perangkat default. Untuk melakukannya, jalankan perintah berikut:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Perintah ini akan membuka file konfigurasi di `nano`, editor teks berbasis terminal. Gulir ke bawah menggunakan tombol panah pada keyboard hingga Anda menemukan baris berikut:

    ```output
    defaults.pcm.card 0
    ```

    Ubah nilainya dari `0` menjadi nomor kartu yang ingin Anda gunakan dari daftar yang ditampilkan setelah menjalankan `aplay -l`. Misalnya, pada keluaran di atas terdapat kartu suara kedua bernama `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, menggunakan kartu 1. Untuk menggunakannya, saya akan memperbarui baris tersebut menjadi:

    ```output
    defaults.pcm.card 1
    ```

    Atur nilai ini ke nomor kartu yang sesuai. Anda dapat berpindah ke nomor tersebut menggunakan tombol panah pada keyboard, lalu menghapus dan mengetik nomor baru seperti biasa saat mengedit file teks.

1. Simpan perubahan dan tutup file dengan menekan `Ctrl+x`. Tekan `y` untuk menyimpan file, lalu tekan `return` untuk memilih nama file.

### Tugas - menguji mikrofon dan speaker

1. Jalankan perintah berikut untuk merekam audio selama 5 detik melalui mikrofon:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Saat perintah ini berjalan, buat suara ke arah mikrofon, misalnya dengan berbicara, bernyanyi, beatboxing, memainkan alat musik, atau apa pun yang Anda suka.

1. Setelah 5 detik, perekaman akan berhenti. Jalankan perintah berikut untuk memutar audio:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Anda akan mendengar audio diputar melalui speaker. Sesuaikan volume keluaran pada speaker sesuai kebutuhan.

1. Jika perlu menyesuaikan volume port mikrofon bawaan atau mengatur penguatan mikrofon, Anda dapat menggunakan utilitas `alsamixer` . Anda dapat membaca lebih lanjut tentang utilitas ini di [halaman manual Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Jika terjadi kesalahan saat memutar audio, periksa kartu yang Anda tetapkan sebagai `defaults.pcm.card` di file `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->