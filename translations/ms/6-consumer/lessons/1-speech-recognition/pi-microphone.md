# Konfigurasikan mikrofon dan pembesar suara anda - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan mikrofon dan pembesar suara pada Raspberry Pi anda.

## Perkakasan

Raspberry Pi memerlukan mikrofon.

Pi tidak mempunyai mikrofon terbina dalam, jadi anda perlu menambahkan mikrofon luaran. Terdapat beberapa cara untuk melakukannya:

* Mikrofon USB
* Set kepala USB
* Pembesar suara telefon semua-dalam-satu USB
* Penyesuai audio USB dan mikrofon dengan bicu 3.5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Mikrofon Bluetooth tidak semuanya disokong pada Raspberry Pi, jadi jika anda mempunyai mikrofon atau set kepala Bluetooth, anda mungkin menghadapi masalah untuk memasangkannya atau menangkap audio.

Raspberry Pi dilengkapi dengan bicu fon kepala 3.5 mm. Anda boleh menggunakannya untuk menyambungkan fon kepala, set kepala atau pembesar suara. Anda juga boleh menambahkan pembesar suara menggunakan:

* Audio HDMI melalui monitor atau TV
* Pembesar suara USB
* Set kepala USB
* Pembesar suara telefon semua-dalam-satu USB
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) dengan pembesar suara yang disambungkan, sama ada ke bicu 3.5 mm atau port JST

## Sambungkan dan konfigurasikan mikrofon dan pembesar suara

Mikrofon dan pembesar suara perlu disambungkan dan dikonfigurasikan.

### Tugasan - sambungkan dan konfigurasikan mikrofon

1. Sambungkan mikrofon menggunakan kaedah yang sesuai. Contohnya, sambungkannya melalui salah satu port USB.

1. Jika anda menggunakan ReSpeaker 2-Mics Pi HAT, anda boleh menanggalkan Grove base hat, kemudian memasang ReSpeaker hat pada tempatnya.

    ![Raspberry Pi dengan ReSpeaker hat](../../../../../translated_images/ms/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Anda akan memerlukan butang Grove kemudian dalam pelajaran ini, tetapi hat ini sudah mempunyai butang terbina dalam, jadi Grove base hat tidak diperlukan.

    Setelah hat dipasang, anda perlu memasang beberapa pemacu. Rujuk [arahan permulaan Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) untuk arahan pemasangan pemacu.

    > ⚠️ Arahan tersebut menggunakan `git` untuk mengklon repositori. Jika anda tidak mempunyai `git` dipasang pada Pi anda, anda boleh memasangnya dengan menjalankan arahan berikut:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Jalankan arahan berikut dalam Terminal pada Pi, atau sambung menggunakan VS Code dan sesi SSH jauh, untuk melihat maklumat tentang mikrofon yang disambungkan:

    ```sh
    arecord -l
    ```

    Anda akan melihat senarai mikrofon yang disambungkan. Senarainya akan kelihatan seperti berikut:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Dengan andaian anda hanya mempunyai satu mikrofon, anda sepatutnya melihat satu entri sahaja. Mengkonfigurasikan mikrofon boleh menjadi rumit pada Linux, jadi cara paling mudah ialah menggunakan satu mikrofon sahaja dan mencabut mikrofon yang lain.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tugasan - sambungkan dan konfigurasikan pembesar suara

1. Sambungkan pembesar suara menggunakan kaedah yang sesuai.

1. Jalankan arahan berikut dalam Terminal pada Pi, atau sambung menggunakan VS Code dan sesi SSH jauh, untuk melihat maklumat tentang pembesar suara yang disambungkan:

    ```sh
    aplay -l
    ```

    Anda akan melihat senarai pembesar suara yang disambungkan. Senarainya akan kelihatan seperti berikut:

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

    Anda akan sentiasa melihat `card 0: Headphones` kerana ini ialah bicu fon kepala terbina dalam. Jika anda telah menambahkan pembesar suara lain, seperti pembesar suara USB, pembesar suara itu juga akan disenaraikan di sini.

1. Jika anda menggunakan pembesar suara tambahan, dan bukannya pembesar suara atau fon kepala yang disambungkan kepada bicu fon kepala terbina dalam, anda perlu menetapkannya sebagai lalai. Untuk berbuat demikian, jalankan arahan berikut:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Ini akan membuka fail konfigurasi dalam `nano`, penyunting teks berasaskan terminal. Tatal ke bawah menggunakan kekunci anak panah pada papan kekunci anda sehingga anda menemukan baris berikut:

    ```output
    defaults.pcm.card 0
    ```

    Tukar nilai daripada `0` kepada nombor kad yang ingin anda gunakan daripada senarai yang dipaparkan selepas arahan `aplay -l`. Contohnya, dalam output di atas terdapat kad bunyi kedua yang dipanggil `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, menggunakan kad 1. Untuk menggunakannya, saya akan mengemas kini baris tersebut menjadi:

    ```output
    defaults.pcm.card 1
    ```

    Tetapkan nilai ini kepada nombor kad yang sesuai. Anda boleh beralih ke nombor itu menggunakan kekunci anak panah pada papan kekunci, kemudian padamkan nombor tersebut dan taip nombor baharu seperti biasa semasa menyunting fail teks.

1. Simpan perubahan dan tutup fail dengan menekan `Ctrl+x`. Tekan `y` untuk menyimpan fail, kemudian tekan `return` untuk memilih nama fail.

### Tugasan - uji mikrofon dan pembesar suara

1. Jalankan arahan berikut untuk merakam audio selama 5 saat melalui mikrofon:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Semasa arahan ini berjalan, keluarkan bunyi melalui mikrofon, contohnya dengan bercakap, menyanyi, membuat beatbox, memainkan alat muzik atau apa-apa sahaja yang anda suka.

1. Selepas 5 saat, rakaman akan berhenti. Jalankan arahan berikut untuk memainkan audio tersebut:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Anda akan mendengar audio dimainkan semula melalui pembesar suara. Laraskan kelantangan output pada pembesar suara anda mengikut keperluan.

1. Jika anda perlu melaraskan kelantangan port mikrofon terbina dalam atau melaraskan gandaan mikrofon, anda boleh menggunakan utiliti `alsamixer` . Anda boleh membaca lebih lanjut tentang utiliti ini di [halaman manual Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Jika berlaku ralat semasa memainkan semula audio, semak kad yang anda tetapkan sebagai `defaults.pcm.card` dalam fail `alsa.conf` . fail.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->