# Komputer papan tunggal maya

Daripada membeli peranti IoT bersama penderia dan penggerak, anda boleh menggunakan komputer anda untuk mensimulasikan perkakasan IoT. Projek [CounterFit](https://github.com/CounterFit-IoT/CounterFit) membolehkan anda menjalankan aplikasi secara setempat yang mensimulasikan perkakasan IoT seperti penderia dan penggerak, serta mengakses penderia dan penggerak daripada kod Python setempat yang ditulis dengan cara yang sama seperti kod yang akan anda tulis pada Raspberry Pi menggunakan perkakasan fizikal.

## Persediaan

Untuk menggunakan CounterFit, anda perlu memasang beberapa perisian percuma pada komputer anda.

### Tugasan

Pasang perisian yang diperlukan.

1. Pasang Python. Rujuk [halaman muat turun Python](https://www.python.org/downloads/) untuk mendapatkan arahan tentang pemasangan versi Python terkini.

1. Pasang Visual Studio Code (VS Code). Ini ialah editor yang akan anda gunakan untuk menulis kod peranti maya dalam Python. Rujuk [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk mendapatkan arahan tentang pemasangan VS Code.

    > 💁 Anda boleh menggunakan mana-mana IDE atau editor Python untuk pelajaran ini jika anda mempunyai alat pilihan, tetapi arahan dalam pelajaran ini adalah berdasarkan penggunaan VS Code.

1. Pasang sambungan Pylance VS Code. Sambungan ini menyediakan sokongan bahasa Python untuk VS Code. Rujuk [dokumentasi sambungan Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk mendapatkan arahan tentang pemasangan sambungan ini dalam VS Code.

Arahan untuk memasang dan mengkonfigurasi aplikasi CounterFit akan diberikan pada masa yang sesuai dalam arahan tugasan, kerana aplikasi ini dipasang untuk setiap projek.

## Hello world

Apabila mula menggunakan bahasa pengaturcaraan atau teknologi baharu, sudah menjadi kebiasaan untuk mencipta aplikasi 'Hello World' - aplikasi kecil yang memaparkan sesuatu seperti teks `"Hello World"` untuk menunjukkan bahawa semua alat dikonfigurasi dengan betul.

Aplikasi Hello World untuk perkakasan IoT maya akan memastikan Python dan Visual Studio Code dipasang dengan betul. Aplikasi ini juga akan bersambung kepada CounterFit untuk penderia dan penggerak IoT maya. Aplikasi ini tidak akan menggunakan sebarang perkakasan; ia hanya akan bersambung untuk membuktikan bahawa semuanya berfungsi.

Aplikasi ini akan berada dalam folder bernama `nightlight`, dan folder ini akan digunakan semula dengan kod yang berbeza dalam bahagian tugasan yang seterusnya untuk membina aplikasi lampu malam.

### Konfigurasikan persekitaran maya Python

Salah satu ciri Python yang hebat ialah keupayaan untuk memasang [pakej Pip](https://pypi.org) - pakej ini ialah pakej kod yang ditulis oleh orang lain dan diterbitkan di Internet. Anda boleh memasang pakej Pip pada komputer anda dengan satu arahan, kemudian menggunakan pakej itu dalam kod anda. Anda akan menggunakan Pip untuk memasang pakej bagi berkomunikasi dengan CounterFit.

Secara lalai, apabila anda memasang pakej, pakej itu tersedia di seluruh komputer anda. Hal ini boleh menyebabkan masalah dengan versi pakej - contohnya, apabila sesuatu aplikasi bergantung pada satu versi pakej yang rosak setelah anda memasang versi baharu untuk aplikasi lain. Untuk mengatasi masalah ini, anda boleh menggunakan [persekitaran maya Python](https://docs.python.org/3/library/venv.html), iaitu salinan Python dalam folder khusus. Apabila anda memasang pakej Pip, pakej itu hanya dipasang dalam folder tersebut.

> 💁 Jika anda menggunakan Raspberry Pi, anda tidak menyediakan persekitaran maya pada peranti itu untuk menguruskan pakej Pip. Sebaliknya, anda menggunakan pakej global, kerana pakej Grove dipasang secara global oleh skrip pemasang.

#### Tugasan - konfigurasi persekitaran maya Python

Konfigurasikan persekitaran maya Python dan pasang pakej Pip untuk CounterFit.

1. Daripada terminal atau baris arahan, jalankan arahan berikut di lokasi pilihan anda untuk mencipta direktori baharu dan beralih ke direktori itu:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Sekarang jalankan arahan berikut untuk mencipta persekitaran maya dalam folder `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Anda perlu memanggil secara jelas `python3` untuk mencipta persekitaran maya sekiranya Python 2 turut dipasang selain Python 3 (versi terkini). Jika Python2 dipasang, memanggil `python` akan menggunakan Python 2 dan bukannya Python 3

1. Aktifkan persekitaran maya:

    * Pada Windows:
        * Jika anda menggunakan Command Prompt atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika anda menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Jika anda mendapat ralat yang menyatakan bahawa skrip tidak dibenarkan berjalan pada sistem ini, anda perlu membenarkan skrip dijalankan dengan menetapkan dasar pelaksanaan yang sesuai. Anda boleh melakukannya dengan melancarkan PowerShell sebagai pentadbir, kemudian menjalankan arahan berikut:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Masukkan `Y` apabila diminta untuk mengesahkan. Kemudian lancarkan semula PowerShell dan cuba sekali lagi.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Arahan ini hendaklah dijalankan dari lokasi yang sama dengan lokasi anda menjalankan arahan untuk mencipta persekitaran maya. Anda tidak perlu beralih ke folder `.venv` , anda hendaklah sentiasa menjalankan arahan pengaktifan serta sebarang arahan untuk memasang pakej atau menjalankan kod dari folder tempat anda mencipta persekitaran maya.

1. Setelah persekitaran maya diaktifkan, arahan `python` lalai akan menjalankan versi Python yang digunakan untuk mencipta persekitaran maya. Jalankan arahan berikut untuk mendapatkan versi tersebut:

    ```sh
    python --version
    ```

    Output sepatutnya mengandungi perkara berikut:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Versi Python anda mungkin berbeza - asalkan versi 3.6 atau lebih tinggi, semuanya baik. Jika tidak, padamkan folder ini, pasang versi Python yang lebih baharu dan cuba sekali lagi.

1. Jalankan arahan berikut untuk memasang pakej Pip bagi CounterFit. Pakej ini merangkumi aplikasi CounterFit utama serta shim untuk perkakasan Grove. Shim ini membolehkan anda menulis kod seolah-olah anda memprogram menggunakan penderia dan penggerak fizikal daripada ekosistem Grove, tetapi disambungkan kepada peranti IoT maya.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Pakej pip ini hanya akan dipasang dalam persekitaran maya dan tidak akan tersedia di luarnya.

### Tulis kod

Setelah persekitaran maya Python tersedia, anda boleh menulis kod untuk aplikasi 'Hello World'

#### Tugasan - tulis kod

Cipta aplikasi Python untuk mencetak `"Hello World"` ke konsol.

1. Daripada terminal atau baris arahan, jalankan arahan berikut dalam persekitaran maya untuk mencipta fail Python bernama `app.py`:

    * Jalankan arahan berikut pada Windows:

        ```cmd
        type nul > app.py
        ```

    * Pada macOS atau Linux, jalankan:

        ```cmd
        touch app.py
        ```

1. Buka folder semasa dalam VS Code:

    ```sh
    code .
    ```

    > 💁 Jika terminal anda memaparkan `command not found` pada macOS, ini bermakna VS Code belum ditambahkan pada PATH anda. Anda boleh menambahkan VS Code pada PATH dengan mengikuti arahan dalam [bahagian Melancarkan daripada baris arahan dalam dokumentasi VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) dan menjalankan arahan itu selepas itu. VS Code dipasang pada PATH anda secara lalai dalam Windows dan Linux.

1. Apabila VS Code dilancarkan, persekitaran maya Python akan diaktifkan. Persekitaran maya yang dipilih akan dipaparkan dalam bar status di bahagian bawah:

    ![VS Code memaparkan persekitaran maya yang dipilih](../../../../../translated_images/ms/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jika Terminal VS Code sudah berjalan semasa VS Code dimulakan, persekitaran maya tidak akan diaktifkan di dalamnya. Cara paling mudah ialah menamatkan terminal menggunakan butang **Tamatkan tika terminal aktif** :

    ![Butang Tamatkan tika terminal aktif dalam VS Code](../../../../../translated_images/ms/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Anda boleh mengetahui sama ada persekitaran maya diaktifkan dalam terminal dengan melihat nama persekitaran maya sebagai awalan pada gesaan terminal. Contohnya, mungkin tertera:

    ```sh
    (.venv) ➜  nightlight
    ```

    Jika anda tidak melihat `.venv` sebagai awalan pada gesaan, persekitaran maya tidak aktif dalam terminal.

1. Lancarkan Terminal VS Code baharu dengan memilih *Terminal -> New Terminal, atau menekan `` CTRL+` ``. Terminal baharu akan memuatkan persekitaran maya dan arahan untuk mengaktifkannya akan dipaparkan dalam terminal. Gesaan itu juga akan memaparkan nama persekitaran maya (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Buka fail `app.py` daripada penjelajah VS Code dan tambahkan kod berikut:

    ```python
    print('Hello World!')
    ```

    Fungsi `print` mencetak apa sahaja yang diberikan kepadanya ke konsol.

1. Daripada terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python app.py
    ```

    Perkara berikut akan dipaparkan dalam output:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Program 'Hello World' anda berjaya!

### Sambungkan 'perkakasan'

Sebagai langkah 'Hello World' yang kedua, anda akan menjalankan aplikasi CounterFit dan menyambungkan kod anda kepadanya. Ini ialah padanan maya bagi menyambungkan perkakasan IoT kepada kit pembangunan.

#### Tugasan - sambungkan 'perkakasan'

1. Daripada terminal VS Code, lancarkan aplikasi CounterFit dengan arahan berikut:

    ```sh
    counterfit
    ```

    Aplikasi akan mula berjalan dan dibuka dalam pelayar web anda:

    ![The Counter Fit app running in a browser](../../../../../translated_images/ms/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Tambahkan kod berikut pada bahagian atas `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Kod ini mengimport `CounterFitConnection` kelas daripada modul `counterfit_connection` , yang berasal daripada pakej `counterfit-connection` pip yang anda pasang sebelum ini. Kemudian kod ini memulakan sambungan kepada aplikasi CounterFit yang berjalan pada `127.0.0.1`, iaitu alamat IP yang boleh anda gunakan pada bila-bila masa untuk mengakses komputer setempat anda (yang sering dirujuk sebagai *localhost*), pada port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Anda perlu melancarkan terminal VS Code baharu dengan memilih butang **Cipta terminal bersepadu baharu** . Hal ini kerana aplikasi CounterFit sedang berjalan dalam terminal semasa.

    ![Butang Cipta terminal bersepadu baharu dalam VS Code](../../../../../translated_images/ms/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Dalam terminal baharu ini, jalankan fail `app.py` seperti sebelum ini. Status CounterFit akan berubah kepada **Bersambung** dan LED akan menyala.

    ![CounterFit menunjukkan status bersambung](../../../../../translated_images/ms/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Anda boleh menemui kod ini dalam folder [kod/peranti-maya](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Sambungan anda kepada perkakasan berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->