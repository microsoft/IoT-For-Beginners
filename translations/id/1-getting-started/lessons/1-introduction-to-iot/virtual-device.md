# Komputer papan tunggal virtual

Alih-alih membeli perangkat IoT beserta sensor dan aktuator, Anda dapat menggunakan komputer untuk menyimulasikan perangkat keras IoT. Proyek [CounterFit](https://github.com/CounterFit-IoT/CounterFit) memungkinkan Anda menjalankan aplikasi secara lokal yang menyimulasikan perangkat keras IoT seperti sensor dan aktuator, serta mengakses sensor dan aktuator tersebut dari kode Python lokal yang ditulis dengan cara yang sama seperti kode yang akan Anda tulis di Raspberry Pi menggunakan perangkat keras fisik.

## Penyiapan

Untuk menggunakan CounterFit, Anda perlu menginstal beberapa perangkat lunak gratis di komputer.

### Tugas

Instal perangkat lunak yang diperlukan.

1. Instal Python. Lihat [halaman unduhan Python](https://www.python.org/downloads/) untuk mendapatkan petunjuk tentang cara menginstal versi Python terbaru.

1. Instal Visual Studio Code (VS Code). Ini adalah editor yang akan Anda gunakan untuk menulis kode perangkat virtual dalam Python. Lihat [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk mendapatkan petunjuk tentang cara menginstal VS Code.

    > 💁 Anda bebas menggunakan IDE atau editor Python apa pun untuk pelajaran ini jika memiliki alat pilihan, tetapi pelajaran ini akan memberikan petunjuk berdasarkan penggunaan VS Code.

1. Instal ekstensi Pylance untuk VS Code. Ini adalah ekstensi untuk VS Code yang menyediakan dukungan bahasa Python. Lihat [dokumentasi ekstensi Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) untuk mendapatkan petunjuk tentang cara menginstal ekstensi ini di VS Code.

Petunjuk untuk menginstal dan mengonfigurasi aplikasi CounterFit akan diberikan pada waktu yang sesuai dalam petunjuk tugas, karena aplikasi ini diinstal untuk setiap proyek.

## Halo dunia

Dalam memulai bahasa pemrograman atau teknologi baru, sudah menjadi tradisi untuk membuat aplikasi 'Hello World'—aplikasi kecil yang menampilkan sesuatu seperti teks `"Hello World"` untuk menunjukkan bahwa semua alat telah dikonfigurasi dengan benar.

Aplikasi Hello World untuk perangkat keras IoT virtual akan memastikan bahwa Python dan Visual Studio Code telah terinstal dengan benar. Aplikasi ini juga akan terhubung ke CounterFit untuk sensor dan aktuator IoT virtual. Aplikasi ini tidak akan menggunakan perangkat keras apa pun; aplikasi ini hanya akan terhubung untuk membuktikan bahwa semuanya berfungsi.

Aplikasi ini akan berada di folder bernama `nightlight`, dan akan digunakan kembali dengan kode berbeda pada bagian tugas ini selanjutnya untuk membuat aplikasi lampu malam.

### Konfigurasikan lingkungan virtual Python

Salah satu fitur Python yang hebat adalah kemampuannya untuk menginstal [paket Pip](https://pypi.org) —paket ini adalah kumpulan kode yang ditulis orang lain dan dipublikasikan di Internet. Anda dapat menginstal paket Pip di komputer dengan satu perintah, lalu menggunakan paket tersebut dalam kode Anda. Anda akan menggunakan Pip untuk menginstal paket agar dapat berkomunikasi dengan CounterFit.

Secara default, saat Anda menginstal sebuah paket, paket tersebut tersedia di seluruh komputer. Hal ini dapat menimbulkan masalah terkait versi paket—misalnya, satu aplikasi bergantung pada versi paket tertentu yang tidak lagi berfungsi setelah Anda menginstal versi baru untuk aplikasi lain. Untuk mengatasi masalah ini, Anda dapat menggunakan [lingkungan virtual Python](https://docs.python.org/3/library/venv.html), yang pada dasarnya merupakan salinan Python di folder khusus. Saat Anda menginstal paket Pip, paket tersebut hanya diinstal di folder itu.

> 💁 Jika Anda menggunakan Raspberry Pi, Anda tidak menyiapkan lingkungan virtual di perangkat tersebut untuk mengelola paket Pip. Sebagai gantinya, Anda menggunakan paket global, karena paket Grove diinstal secara global oleh skrip penginstal.

#### Tugas - konfigurasikan lingkungan virtual Python

Konfigurasikan lingkungan virtual Python dan instal paket Pip untuk CounterFit.

1. Dari terminal atau baris perintah, jalankan perintah berikut di lokasi pilihan Anda untuk membuat direktori baru dan berpindah ke direktori tersebut:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Sekarang jalankan perintah berikut untuk membuat lingkungan virtual di folder `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Anda perlu memanggil `python3` secara eksplisit untuk membuat lingkungan virtual, untuk berjaga-jaga jika Python 2 terinstal selain Python 3 (versi terbaru). Jika Python2 terinstal, memanggil `python` akan menggunakan Python 2, bukan Python 3

1. Aktifkan lingkungan virtual:

    * Di Windows:
        * Jika Anda menggunakan Command Prompt, atau Command Prompt melalui Windows Terminal, jalankan:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jika Anda menggunakan PowerShell, jalankan:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Jika Anda mendapatkan pesan kesalahan bahwa skrip tidak dapat dijalankan di sistem ini, Anda perlu mengizinkan eksekusi skrip dengan menetapkan kebijakan eksekusi yang sesuai. Anda dapat melakukannya dengan membuka PowerShell sebagai administrator, lalu menjalankan perintah berikut:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Masukkan `Y` saat diminta untuk mengonfirmasi. Kemudian buka kembali PowerShell dan coba lagi.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Perintah-perintah ini harus dijalankan dari lokasi yang sama dengan tempat Anda menjalankan perintah untuk membuat lingkungan virtual. Anda tidak perlu berpindah ke folder `.venv` , Anda harus selalu menjalankan perintah aktivasi dan perintah apa pun untuk menginstal paket atau menjalankan kode dari folder tempat Anda membuat lingkungan virtual.

1. Setelah lingkungan virtual diaktifkan, perintah default `python` akan menjalankan versi Python yang digunakan untuk membuat lingkungan virtual. Jalankan perintah berikut untuk mengetahui versinya:

    ```sh
    python --version
    ```

    Keluaran akan berisi teks berikut:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Versi Python Anda mungkin berbeda—selama versinya 3.6 atau lebih tinggi, berarti semuanya siap. Jika tidak, hapus folder ini, instal versi Python yang lebih baru, lalu coba lagi.

1. Jalankan perintah berikut untuk menginstal paket Pip untuk CounterFit. Paket-paket ini mencakup aplikasi utama CounterFit serta shim untuk perangkat keras Grove. Shim ini memungkinkan Anda menulis kode seolah-olah Anda memprogram menggunakan sensor dan aktuator fisik dari ekosistem Grove, tetapi terhubung ke perangkat IoT virtual.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Paket pip ini hanya akan diinstal di lingkungan virtual dan tidak akan tersedia di luarnya.

### Tulis kodenya

Setelah lingkungan virtual Python siap, Anda dapat menulis kode untuk aplikasi 'Hello World'

#### Tugas - tulis kodenya

Buat aplikasi Python untuk mencetak `"Hello World"` ke konsol.

1. Dari terminal atau baris perintah, jalankan perintah berikut di dalam lingkungan virtual untuk membuat file Python bernama `app.py`:

    * Di Windows, jalankan:

        ```cmd
        type nul > app.py
        ```

    * Di macOS atau Linux, jalankan:

        ```cmd
        touch app.py
        ```

1. Buka folder saat ini di VS Code:

    ```sh
    code .
    ```

    > 💁 Jika terminal Anda menampilkan `command not found` di macOS, artinya VS Code belum ditambahkan ke PATH Anda. Anda dapat menambahkan VS Code ke PATH dengan mengikuti petunjuk di bagian [Meluncurkan dari baris perintah pada dokumentasi VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) lalu jalankan perintah tersebut. Secara default, VS Code ditambahkan ke PATH di Windows dan Linux.

1. Saat VS Code diluncurkan, lingkungan virtual Python akan diaktifkan. Lingkungan virtual yang dipilih akan muncul di bilah status bawah:

    ![VS Code menampilkan lingkungan virtual yang dipilih](../../../../../translated_images/id/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jika Terminal VS Code sudah berjalan saat VS Code dimulai, lingkungan virtual belum akan diaktifkan di dalamnya. Cara termudah adalah menghentikan terminal menggunakan tombol **Hentikan instans terminal aktif** :

    ![Tombol Hentikan instans terminal aktif di VS Code](../../../../../translated_images/id/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Anda dapat mengetahui apakah lingkungan virtual telah diaktifkan di terminal karena nama lingkungan virtual akan muncul sebagai awalan pada prompt terminal. Contohnya, mungkin terlihat seperti ini:

    ```sh
    (.venv) ➜  nightlight
    ```

    Jika prompt tidak memiliki `.venv` sebagai awalan, berarti lingkungan virtual tidak aktif di terminal.

1. Buka Terminal VS Code baru dengan memilih *Terminal -> Terminal Baru, atau menekan `` CTRL+` ``. Terminal baru akan memuat lingkungan virtual, dan perintah untuk mengaktifkannya akan muncul di terminal. Nama lingkungan virtual juga akan muncul di prompt (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Buka file `app.py` dari penjelajah VS Code dan tambahkan kode berikut:

    ```python
    print('Hello World!')
    ```

    Fungsi `print` mencetak apa pun yang diberikan kepadanya ke konsol.

1. Dari terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python app.py
    ```

    Teks berikut akan muncul dalam keluaran:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Program 'Hello World' Anda berhasil!

### Hubungkan 'perangkat keras'

Sebagai langkah 'Hello World' kedua, Anda akan menjalankan aplikasi CounterFit dan menghubungkan kode Anda ke aplikasi tersebut. Ini adalah padanan virtual dari menghubungkan perangkat keras IoT ke kit pengembangan.

#### Tugas - hubungkan 'perangkat keras'

1. Dari terminal VS Code, luncurkan aplikasi CounterFit dengan perintah berikut:

    ```sh
    counterfit
    ```

    Aplikasi akan mulai berjalan dan terbuka di peramban web Anda:

    ![The Counter Fit app running in a browser](../../../../../translated_images/id/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Tambahkan kode berikut di bagian atas `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Kode ini mengimpor kelas `CounterFitConnection` dari modul `counterfit_connection` , yang berasal dari paket `counterfit-connection` pip yang Anda instal sebelumnya. Kode ini kemudian menginisialisasi koneksi ke aplikasi CounterFit yang berjalan di `127.0.0.1`, yaitu alamat IP yang selalu dapat Anda gunakan untuk mengakses komputer lokal (yang sering disebut *localhost*), pada port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Anda perlu membuka terminal VS Code baru dengan memilih tombol **Buat terminal terintegrasi baru** . Ini karena aplikasi CounterFit sedang berjalan di terminal saat ini.

    ![Tombol Buat terminal terintegrasi baru di VS Code](../../../../../translated_images/id/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Di terminal baru ini, jalankan file `app.py` seperti sebelumnya. Status CounterFit akan berubah menjadi **Terhubung** dan LED akan menyala.

    ![CounterFit menunjukkan status terhubung](../../../../../translated_images/id/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Anda dapat menemukan kode ini di folder [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Koneksi Anda ke perangkat keras berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->