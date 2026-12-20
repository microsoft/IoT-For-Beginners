# Konfigurasikan mikrofon dan speaker - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan speaker ke Wio Terminal. Wio Terminal sudah dilengkapi mikrofon bawaan, yang dapat digunakan untuk merekam ucapan.

## Perangkat keras

Wio Terminal sudah dilengkapi mikrofon bawaan, yang dapat digunakan untuk merekam audio untuk pengenalan ucapan.

![Mikrofon pada Wio Terminal](../../../../../translated_images/id/wio-mic.3f8c843dbe8ad917.webp)

Untuk menambahkan speaker, Anda dapat menggunakan [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Ini adalah papan eksternal yang berisi 2 mikrofon MEMS, serta konektor speaker dan soket headphone.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/id/respeaker.f5d19d1c6b14ab16.webp)

Anda perlu menambahkan headphone, speaker dengan jack 3,5 mm, atau speaker dengan koneksi JST seperti [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Untuk menyambungkan ReSpeaker 2-Mics Pi Hat, Anda memerlukan kabel jumper 40 pin-ke-pin (juga disebut male-to-male) .

> 💁 Jika Anda nyaman menyolder, Anda dapat menggunakan [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) untuk menyambungkan ReSpeaker.

Anda juga memerlukan kartu SD untuk mengunduh dan memutar audio. Wio Terminal hanya mendukung kartu SD berkapasitas hingga 16 GB, dan kartu tersebut harus diformat sebagai FAT32 atau exFAT.

### Tugas - sambungkan ReSpeaker Pi Hat

1. Saat Wio Terminal dimatikan, sambungkan ReSpeaker 2-Mics Pi Hat ke Wio Terminal menggunakan kabel jumper dan soket GPIO di bagian belakang Wio Terminal:

    Pin harus disambungkan dengan cara berikut:

    ![Diagram pin](../../../../../translated_images/id/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Posisikan ReSpeaker dan Wio Terminal dengan soket GPIO menghadap ke atas dan berada di sisi kiri.

1. Mulailah dari soket di kiri atas soket GPIO pada ReSpeaker. Sambungkan kabel jumper pin-ke-pin dari soket kiri atas ReSpeaker ke soket kiri atas Wio Terminal.

1. Ulangi langkah ini hingga ke bagian bawah soket GPIO di sisi kiri. Pastikan pin terpasang dengan kuat.

    ![ReSpeaker dengan pin sisi kiri yang disambungkan ke pin sisi kiri Wio Terminal](../../../../../translated_images/id/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker dengan pin sisi kiri yang disambungkan ke pin sisi kiri Wio Terminal](../../../../../translated_images/id/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Jika kabel jumper Anda tersambung dalam bentuk pita, satukan semuanya—ini memudahkan Anda memastikan semua kabel tersambung secara berurutan.

1. Ulangi proses menggunakan soket GPIO sisi kanan pada ReSpeaker dan Wio Terminal. Kabel-kabel ini harus melewati sisi luar kabel yang sudah terpasang.

    ![ReSpeaker dengan pin sisi kanan yang disambungkan ke pin sisi kanan Wio Terminal](../../../../../translated_images/id/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker dengan pin sisi kanan yang disambungkan ke pin sisi kanan Wio Terminal](../../../../../translated_images/id/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Jika kabel jumper Anda tersambung dalam bentuk pita, pisahkan menjadi dua pita. Lewatkan masing-masing pita di sisi kabel yang sudah terpasang.

    > 💁 Anda dapat menggunakan selotip untuk menyatukan pin menjadi satu blok agar tidak ada pin yang terlepas saat Anda menyambungkan semuanya.
    >
    > ![Pin yang direkatkan dengan selotip](../../../../../translated_images/id/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Anda perlu menambahkan speaker.

    * Jika Anda menggunakan speaker dengan kabel JST, sambungkan kabel tersebut ke port JST pada ReSpeaker.

      ![Speaker yang tersambung ke ReSpeaker dengan kabel JST](../../../../../translated_images/id/respeaker-jst-speaker.a441d177809df945.webp)

    * Jika Anda menggunakan speaker dengan jack 3,5 mm atau headphone, colokkan ke soket jack 3,5 mm.

      ![Speaker yang tersambung ke ReSpeaker melalui soket jack 3,5 mm](../../../../../translated_images/id/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tugas - siapkan kartu SD

1. Sambungkan kartu SD ke komputer Anda, menggunakan pembaca eksternal jika komputer Anda tidak memiliki slot kartu SD.

1. Format kartu SD menggunakan alat yang sesuai di komputer Anda, dan pastikan untuk menggunakan sistem file FAT32 atau exFAT.

1. Masukkan kartu SD ke slot kartu SD di sisi kiri Wio Terminal, tepat di bawah tombol daya. Pastikan kartu masuk sepenuhnya dan berbunyi klik—Anda mungkin memerlukan alat tipis atau kartu SD lain untuk mendorongnya masuk sepenuhnya.

    ![Memasukkan kartu SD ke slot kartu SD di bawah sakelar daya](../../../../../translated_images/id/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Untuk mengeluarkan kartu SD, tekan sedikit kartu tersebut dan kartu akan keluar. Anda memerlukan alat tipis untuk melakukannya, seperti obeng pipih atau kartu SD lain.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->