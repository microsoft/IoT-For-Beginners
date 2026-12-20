# Hubungkan perangkat IoT Anda ke cloud - Perangkat Keras IoT Virtual dan Raspberry Pi

Di bagian pelajaran ini, Anda akan menghubungkan perangkat IoT virtual atau Raspberry Pi ke IoT Hub untuk mengirim telemetri dan menerima perintah.

## Hubungkan perangkat Anda ke IoT Hub

Langkah berikutnya adalah menghubungkan perangkat Anda ke IoT Hub.

### Tugas - hubungkan ke IoT Hub

1. Buka `soil-moisture-sensor` folder di VS Code. Pastikan lingkungan virtual sedang berjalan di terminal jika Anda menggunakan perangkat IoT virtual.

1. Instal beberapa paket Pip tambahan:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` adalah pustaka untuk berkomunikasi dengan IoT Hub Anda.

1. Tambahkan impor berikut di bagian atas `app.py` file tersebut, di bawah impor yang sudah ada:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Kode ini mengimpor SDK untuk berkomunikasi dengan IoT Hub Anda.

1. Hapus baris `import paho.mqtt.client as mqtt` karena pustaka ini tidak lagi diperlukan. Hapus semua kode MQTT, termasuk nama topik, semua kode yang menggunakan `mqtt_client` dan `handle_command`. Pertahankan `while True:` loop, cukup hapus baris `mqtt_client.publish` dari loop ini.

1. Tambahkan kode berikut di bawah pernyataan impor:

    ```python
    connection_string = "<connection string>"
    ```

    Ganti `<connection string>` dengan string koneksi yang Anda ambil untuk perangkat tersebut sebelumnya dalam pelajaran ini.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Di bawah kode ini, tambahkan kode berikut untuk membuat objek klien perangkat yang dapat berkomunikasi dengan IoT Hub, lalu menghubungkannya:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Jalankan kode ini. Anda akan melihat perangkat Anda terhubung.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Kirim telemetri

Setelah perangkat Anda terhubung, Anda dapat mengirim telemetri ke IoT Hub alih-alih ke broker MQTT.

### Tugas - kirim telemetri

1. Tambahkan kode berikut di dalam `while True` loop, tepat sebelum sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Kode ini membuat IoT Hub `Message` yang berisi pembacaan kelembapan tanah sebagai string JSON, lalu mengirimkannya ke IoT Hub sebagai pesan dari perangkat ke cloud.

## Tangani perintah

Perangkat Anda perlu menangani perintah dari kode server untuk mengontrol relai. Perintah ini dikirim sebagai permintaan metode langsung.

## Tugas - tangani permintaan metode langsung

1. Tambahkan kode berikut sebelum `while True` loop:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Kode ini mendefinisikan metode, `handle_method_request`, yang akan dipanggil saat IoT Hub memanggil metode langsung. Setiap metode langsung memiliki nama, dan kode ini mengharapkan metode bernama `relay_on` untuk menyalakan relai, dan `relay_off` untuk mematikan relai.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Metode langsung memerlukan respons untuk memberi tahu kode pemanggil bahwa metode tersebut telah ditangani. Tambahkan kode berikut di akhir fungsi `handle_method_request` untuk membuat respons terhadap permintaan:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Kode ini mengirimkan respons terhadap permintaan metode langsung dengan kode status HTTP 200, lalu mengirimkannya kembali ke IoT Hub.

1. Tambahkan kode berikut di bawah definisi fungsi ini:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Kode ini memberi tahu klien IoT Hub untuk memanggil fungsi `handle_method_request` saat metode langsung dipanggil.

> 💁 Anda dapat menemukan kode ini di [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) atau [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) folder.

😀 Program sensor kelembapan tanah Anda telah terhubung ke IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->