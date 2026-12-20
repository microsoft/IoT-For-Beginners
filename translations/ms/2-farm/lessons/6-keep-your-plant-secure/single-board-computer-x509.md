# Gunakan sijil X.509 dalam kod peranti anda - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menyambungkan peranti IoT maya atau Raspberry Pi anda ke IoT Hub menggunakan sijil X.509.

## Sambungkan peranti anda ke IoT Hub

Langkah seterusnya ialah menyambungkan peranti anda ke IoT Hub menggunakan sijil X.509.

### Tugas - sambung ke IoT Hub

1. Salin fail kunci dan sijil ke folder yang mengandungi kod peranti IoT anda. Jika anda menggunakan Raspberry Pi melalui VS Code Remote SSH dan mencipta kunci pada PC atau Mac anda, anda boleh menyeret dan melepaskan fail ke dalam penjelajah di VS Code untuk menyalinnya.

1. Buka `app.py` fail

1. Untuk menyambung menggunakan sijil X.509, anda memerlukan nama hos IoT Hub dan sijil X.509. Mulakan dengan mencipta pemboleh ubah yang mengandungi nama hos dengan menambahkan kod berikut sebelum klien peranti dicipta:

    ```python
    host_name = "<host_name>"
    ```

    Gantikan `<host_name>` dengan nama hos IoT Hub anda. Anda boleh mendapatkannya daripada bahagian `HostName` dalam `connection_string`. Nama itu ialah nama IoT Hub anda, yang berakhir dengan `.azure-devices.net`

1. Di bawah ini, isytiharkan pemboleh ubah dengan ID peranti:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Anda memerlukan satu tika bagi kelas `X509` yang mengandungi fail X.509. Tambahkan `X509` pada senarai kelas yang diimport daripada modul `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Cipta tika kelas `X509` menggunakan fail sijil dan kunci anda dengan menambahkan kod ini di bawah pengisytiharan `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Ini akan mencipta kelas `X509` menggunakan fail `soil-moisture-sensor-x509-cert.pem` dan `soil-moisture-sensor-x509-key.pem` yang dicipta sebelum ini.

1. Gantikan baris kod yang mencipta `device_client` daripada rentetan sambungan dengan yang berikut:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Ini akan menyambung menggunakan sijil X.509 dan bukannya rentetan sambungan.
    
1. Padamkan baris yang mengandungi pemboleh ubah `connection_string` .

1. Jalankan kod anda. Pantau mesej yang dihantar ke IoT Hub dan hantar permintaan kaedah langsung seperti sebelum ini. Anda akan melihat peranti disambungkan dan menghantar bacaan kelembapan tanah, serta menerima permintaan kaedah langsung.

> 💁 Anda boleh menemukan kod ini dalam folder [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) atau [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Program penderia kelembapan tanah anda disambungkan ke IoT Hub menggunakan sijil X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->