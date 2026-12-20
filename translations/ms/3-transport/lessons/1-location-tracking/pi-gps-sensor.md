# Baca data GPS - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan sensor GPS pada Raspberry Pi anda dan membaca nilai daripadanya.

## Perkakasan

Raspberry Pi memerlukan sensor GPS.

Sensor yang akan anda gunakan ialah [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Sensor ini boleh bersambung kepada berbilang sistem GPS untuk mendapatkan kedudukan dengan pantas dan tepat. Sensor ini terdiri daripada 2 bahagian - elektronik teras sensor dan antena luaran yang disambungkan dengan wayar nipis untuk menangkap gelombang radio daripada satelit.

Ini ialah sensor UART, jadi ia menghantar data GPS melalui UART.

## Sambungkan sensor GPS

Sensor GPS Grove boleh disambungkan kepada Raspberry Pi.

### Tugasan - sambungkan sensor GPS

Sambungkan sensor GPS.

![Sensor GPS Grove](../../../../../translated_images/ms/grove-gps-sensor.247943bf69b03f0d.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada sensor GPS. Kabel itu hanya boleh dimasukkan dengan satu arah.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi ke soket UART yang berlabel **UART** pada Grove Base hat yang dipasang pada Pi. Soket ini berada pada baris tengah, di sisi yang paling hampir dengan slot Kad SD, bertentangan dengan port USB dan soket ethernet.

    ![Sensor GPS Grove yang disambungkan ke soket UART](../../../../../translated_images/ms/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Letakkan sensor GPS supaya antena yang dipasang mendapat pandangan ke langit - sebaik-baiknya di sebelah tingkap yang terbuka atau di luar. Isyarat lebih jelas mudah diperoleh apabila tiada apa-apa yang menghalang antena.

## Programkan sensor GPS

Raspberry Pi kini boleh diprogramkan untuk menggunakan sensor GPS yang disambungkan.

### Tugasan - programkan sensor GPS

Programkan peranti.

1. Hidupkan Pi dan tunggu sehingga ia but

1. Sensor GPS mempunyai 2 LED - LED biru yang berkelip apabila data dihantar dan LED hijau yang berkelip setiap saat apabila menerima data daripada satelit. Pastikan LED biru berkelip apabila anda menghidupkan Pi. Selepas beberapa minit, LED hijau akan berkelip - jika tidak, anda mungkin perlu mengubah kedudukan antena.

1. Lancarkan VS Code, sama ada terus pada Pi atau dengan menyambung melalui sambungan Remote SSH.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menyediakan dan melancarkan VS Code dalam pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dalam versi Raspberry Pi yang lebih baharu yang menyokong Bluetooth, terdapat konflik antara port bersiri yang digunakan untuk Bluetooth dengan port yang digunakan oleh port Grove UART. Untuk membetulkannya, lakukan perkara berikut:

    1. Daripada terminal VS Code, edit fail `/boot/config.txt` menggunakan `nano`, editor teks terminal terbina dalam, dengan arahan berikut:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Fail ini tidak boleh diedit menggunakan VS Code kerana anda perlu mengeditnya dengan `sudo` keizinan, iaitu keizinan yang ditingkatkan. VS Code tidak dijalankan dengan keizinan ini.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Anda boleh menampal menggunakan pintasan papan kekunci biasa untuk peranti anda (`Ctrl+v` pada Windows, Linux atau Raspberry Pi OS, `Cmd+v` pada macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Fail ini mempunyai beberapa pasangan kunci/nilai yang dipisahkan oleh ruang. Buang mana-mana pasangan kunci/nilai untuk kunci `console`. Pasangan itu mungkin kelihatan seperti ini:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Anda boleh menavigasi ke entri ini menggunakan kekunci anak panah, kemudian memadamkannya menggunakan kekunci biasa `del` atau `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Versi baharu akan kelihatan seperti ini:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Ikuti langkah di atas untuk menyimpan fail ini dan keluar daripada nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Daripada terminal, cipta folder baharu dalam direktori `pi` rumah pengguna yang dipanggil `gps-sensor`. Cipta fail dalam folder ini yang dipanggil `app.py`.

1. Buka folder ini dalam VS Code

1. Modul GPS menghantar data UART melalui port bersiri. Pasang pakej `pyserial` Pip untuk berkomunikasi dengan port bersiri daripada kod Python anda:

    ```sh
    pip3 install pyserial
    ```

1. Tambahkan kod berikut pada fail `app.py` anda:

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

    Kod ini mengimport modul `serial` daripada pakej `pyserial` Pip. Kemudian kod ini menyambung kepada `/dev/ttyAMA0` port bersiri - ini ialah alamat port bersiri yang digunakan oleh Grove Pi Base Hat untuk port UARTnya. Kemudian kod ini mengosongkan sebarang data sedia ada daripada sambungan bersiri ini.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Jalankan kod ini. Anda akan melihat output mentah daripada sensor GPS, seperti yang berikut:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Jika anda mendapat salah satu ralat berikut semasa menghentikan dan memulakan semula kod anda, tambahkan blok `try - except` pada gelung while anda.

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

> 💁 Anda boleh menemukan kod ini dalam folder [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Program sensor GPS anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->