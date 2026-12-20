# Sediakan mikrofon dan pembesar suara anda - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan mikrofon dan pembesar suara pada Wio Terminal anda. Wio Terminal sudah mempunyai mikrofon terbina dalam, dan mikrofon ini boleh digunakan untuk menangkap pertuturan.

## Perkakasan

Wio Terminal sudah mempunyai mikrofon terbina dalam, dan mikrofon ini boleh digunakan untuk menangkap audio bagi pengecaman pertuturan.

![Mikrofon pada Wio Terminal](../../../../../translated_images/ms/wio-mic.3f8c843dbe8ad917.webp)

Untuk menambahkan pembesar suara, anda boleh menggunakan [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Ini ialah papan luaran yang mengandungi 2 mikrofon MEMS, serta penyambung pembesar suara dan soket fon kepala.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/ms/respeaker.f5d19d1c6b14ab16.webp)

Anda perlu menambahkan sama ada fon kepala, pembesar suara dengan bicu 3.5 mm, atau pembesar suara dengan sambungan JST seperti [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Untuk menyambungkan ReSpeaker 2-Mics Pi Hat, anda memerlukan 40 pin-ke-pin (juga dikenali sebagai lelaki-ke-lelaki) kabel pelompat.

> 💁 Jika anda mahir memateri, anda boleh menggunakan [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) untuk menyambungkan ReSpeaker.

Anda juga memerlukan kad SD untuk memuat turun dan memainkan audio. Wio Terminal hanya menyokong kad SD bersaiz sehingga 16GB, dan kad ini perlu diformatkan sebagai FAT32 atau exFAT.

### Tugasan - sambungkan ReSpeaker Pi Hat

1. Dengan Wio Terminal dimatikan, sambungkan ReSpeaker 2-Mics Pi Hat kepada Wio Terminal menggunakan wayar pelompat dan soket GPIO di bahagian belakang Wio Terminal:

    Pin perlu disambungkan seperti berikut:

    ![Rajah pin](../../../../../translated_images/ms/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Letakkan ReSpeaker dan Wio Terminal dengan soket GPIO menghadap ke atas dan di sebelah kiri.

1. Mulakan dari soket di bahagian kiri atas soket GPIO pada ReSpeaker. Sambungkan kabel pelompat pin-ke-pin dari soket kiri atas ReSpeaker ke soket kiri atas Wio Terminal.

1. Ulangi langkah ini hingga ke hujung soket GPIO di sebelah kiri. Pastikan pin terpasang dengan kukuh.

    ![ReSpeaker dengan pin di sebelah kiri disambungkan kepada pin di sebelah kiri Wio Terminal](../../../../../translated_images/ms/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker dengan pin di sebelah kiri disambungkan kepada pin di sebelah kiri Wio Terminal](../../../../../translated_images/ms/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Jika kabel pelompat anda disambungkan menjadi reben, biarkan semuanya bersama-sama - ini memudahkan anda memastikan semua kabel disambungkan mengikut turutan.

1. Ulangi proses ini menggunakan soket GPIO sebelah kanan pada ReSpeaker dan Wio Terminal. Kabel ini perlu dilalukan mengelilingi kabel yang sudah terpasang.

    ![ReSpeaker dengan pin di sebelah kanan disambungkan kepada pin di sebelah kanan Wio Terminal](../../../../../translated_images/ms/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker dengan pin di sebelah kanan disambungkan kepada pin di sebelah kanan Wio Terminal](../../../../../translated_images/ms/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Jika kabel pelompat anda disambungkan menjadi reben, pisahkannya kepada dua reben. Lalukan satu di setiap sisi kabel sedia ada.

    > 💁 Anda boleh menggunakan pita pelekat untuk menahan pin supaya membentuk satu blok dan mengelakkannya daripada tercabut semasa anda menyambungkan semuanya.
    >
    > ![Pin yang dilekatkan dengan pita](../../../../../translated_images/ms/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Anda perlu menambahkan pembesar suara.

    * Jika anda menggunakan pembesar suara dengan kabel JST, sambungkannya ke port JST pada ReSpeaker.

      ![Pembesar suara disambungkan kepada ReSpeaker dengan kabel JST](../../../../../translated_images/ms/respeaker-jst-speaker.a441d177809df945.webp)

    * Jika anda menggunakan pembesar suara dengan bicu 3.5 mm atau fon kepala, pasangkannya pada soket bicu 3.5 mm.

      ![Pembesar suara disambungkan kepada ReSpeaker melalui soket bicu 3.5 mm](../../../../../translated_images/ms/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tugasan - sediakan kad SD

1. Sambungkan kad SD ke komputer anda, menggunakan pembaca luaran jika komputer anda tiada slot kad SD.

1. Formatkan kad SD menggunakan alat yang sesuai pada komputer anda, dan pastikan anda menggunakan sistem fail FAT32 atau exFAT.

1. Masukkan kad SD ke dalam slot kad SD di sebelah kiri Wio Terminal, betul-betul di bawah butang kuasa. Pastikan kad dimasukkan sepenuhnya sehingga berbunyi klik - anda mungkin memerlukan alat nipis atau kad SD lain untuk menolaknya masuk sepenuhnya.

    ![Memasukkan kad SD ke dalam slot kad SD di bawah suis kuasa](../../../../../translated_images/ms/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Untuk mengeluarkan kad SD, tekan kad ke dalam sedikit dan kad itu akan terkeluar. Anda memerlukan alat nipis untuk melakukannya, seperti pemutar skru kepala rata atau kad SD lain.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->