# Membaca data GPS - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan sensor GPS ke Raspberry Pi, lalu membaca nilainya.

## Perangkat keras

Raspberry Pi memerlukan sensor GPS.

Sensor yang akan Anda gunakan adalah [sensor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Sensor ini dapat terhubung ke beberapa sistem GPS agar memperoleh lokasi dengan cepat dan akurat. Sensor ini terdiri dari 2 bagian: rangkaian elektronik inti sensor dan antena eksternal yang dihubungkan dengan kabel tipis untuk menangkap gelombang radio dari satelit.

Ini adalah sensor UART, jadi sensor ini mengirimkan data GPS melalui UART.

## Menghubungkan sensor GPS

Sensor GPS Grove dapat dihubungkan ke Raspberry Pi.

### Tugas - menghubungkan sensor GPS

Hubungkan sensor GPS.

![Sensor GPS Grove](../../../../../translated_images/id/grove-gps-sensor.247943bf69b03f0d.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor GPS. Kabel hanya dapat dimasukkan dengan satu arah.

1. Saat Raspberry Pi dalam keadaan mati, hubungkan ujung kabel Grove lainnya ke soket UART yang bertanda **UART** pada Grove Base hat yang terpasang pada Pi. Soket ini berada di baris tengah, di sisi yang paling dekat dengan slot Kartu SD, di ujung yang berlawanan dari port USB dan soket ethernet.

    ![Sensor GPS Grove yang terhubung ke soket UART](../../../../../translated_images/id/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Posisikan sensor GPS agar antena yang terpasang memiliki pandangan ke langit—idealnya di dekat jendela yang terbuka atau di luar ruangan. Sinyal akan lebih jelas jika tidak ada penghalang di sekitar antena.

## Memprogram sensor GPS

Sekarang Raspberry Pi dapat diprogram untuk menggunakan sensor GPS yang terpasang.

### Tugas - memprogram sensor GPS

Program perangkat.

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Sensor GPS memiliki 2 LED: LED biru yang berkedip saat data dikirimkan, dan LED hijau yang berkedip setiap detik saat menerima data dari satelit. Pastikan LED biru berkedip saat Anda menyalakan Pi. Setelah beberapa menit, LED hijau akan berkedip. Jika tidak, Anda mungkin perlu mengubah posisi antena.

1. Jalankan VS Code, baik langsung di Pi maupun dengan menghubungkan melalui ekstensi Remote SSH.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk menyiapkan dan menjalankan VS Code di pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Pada versi Raspberry Pi yang lebih baru dan mendukung Bluetooth, terjadi konflik antara port serial yang digunakan Bluetooth dan port yang digunakan oleh port Grove UART. Untuk mengatasinya, lakukan langkah-langkah berikut:

    1. Dari terminal VS Code, edit file `/boot/config.txt` dengan menggunakan `nano`, editor teks terminal bawaan, dengan perintah berikut:

        ```sh
        sudo nano /boot/config.txt
        ```

        > File ini tidak dapat diedit menggunakan VS Code karena Anda perlu mengeditnya dengan `sudo` izin, yaitu izin tingkat lanjut. VS Code tidak berjalan dengan izin ini.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Anda dapat menempelkan teks menggunakan pintasan papan ketik biasa di perangkat Anda (`Ctrl+v` di Windows, Linux, atau Raspberry Pi OS, `Cmd+v` di macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. File ini memiliki sejumlah pasangan/kunci-nilai yang dipisahkan oleh spasi. Hapus semua pasangan kunci/nilai untuk kunci `console`. Pasangan tersebut mungkin terlihat seperti ini:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Anda dapat menggunakan tombol panah untuk menavigasi ke entri ini, lalu menghapusnya menggunakan tombol `del` atau `backspace` yang biasa.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Versi barunya akan menjadi:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Ikuti langkah-langkah di atas untuk menyimpan file ini dan keluar dari nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Dari terminal, buat folder baru di `pi` direktori home pengguna bernama `gps-sensor`. Buat file di dalam folder ini bernama `app.py`.

1. Buka folder ini di VS Code

1. Modul GPS mengirimkan data UART melalui port serial. Instal paket `pyserial` Pip untuk berkomunikasi dengan port serial dari kode Python Anda:

    ```sh
    pip3 install pyserial
    ```

1. Tambahkan kode berikut ke file `app.py` Anda:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Kode ini mengimpor modul `serial` dari paket `pyserial` Pip. Kemudian, kode ini terhubung ke port serial `/dev/ttyAMA0` —alamat port serial yang digunakan Grove Pi Base Hat untuk port UART-nya. Kemudian, kode ini menghapus data apa pun yang sudah ada dari koneksi serial tersebut.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Jalankan kode ini. Anda akan melihat keluaran mentah dari sensor GPS, kurang lebih seperti berikut:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Jika Anda mengalami salah satu kesalahan berikut saat menghentikan dan menjalankan ulang kode, tambahkan blok `try - except` ke perulangan while Anda.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Program sensor GPS Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->