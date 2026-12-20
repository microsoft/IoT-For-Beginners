# Sambungkan peranti IoT anda ke awan - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menyambungkan peranti IoT maya atau Raspberry Pi anda ke IoT Hub untuk menghantar telemetri dan menerima arahan.

## Sambungkan peranti anda ke IoT Hub

Langkah seterusnya ialah menyambungkan peranti anda ke IoT Hub.

### Tugas - sambungkan ke IoT Hub

1. Buka `soil-moisture-sensor` folder dalam VS Code. Pastikan persekitaran maya sedang berjalan dalam terminal jika anda menggunakan peranti IoT maya.

1. Pasang beberapa pakej Pip tambahan:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ialah pustaka untuk berkomunikasi dengan IoT Hub anda.

1. Tambahkan import berikut di bahagian atas fail `app.py` , di bawah import sedia ada:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Kod ini mengimport SDK untuk berkomunikasi dengan IoT Hub anda.

1. Alih keluar `import paho.mqtt.client as mqtt` baris kerana pustaka ini tidak lagi diperlukan. Alih keluar semua kod MQTT termasuk nama topik, semua kod yang menggunakan `mqtt_client` dan `handle_command`. Kekalkan `while True:` gelung, hanya padamkan baris `mqtt_client.publish` daripada gelung ini.

1. Tambahkan kod berikut di bawah pernyataan import:

    ```python
    connection_string = "<connection string>"
    ```

    Gantikan `<connection string>` dengan rentetan sambungan yang anda dapatkan untuk peranti itu sebelum ini dalam pelajaran ini.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Di bawah kod ini, tambahkan yang berikut untuk mencipta objek klien peranti yang boleh berkomunikasi dengan IoT Hub, kemudian sambungkannya:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Jalankan kod ini. Anda akan melihat peranti anda bersambung.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Hantar telemetri

Kini peranti anda telah disambungkan, anda boleh menghantar telemetri ke IoT Hub dan bukannya broker MQTT.

### Tugas - hantar telemetri

1. Tambahkan kod berikut di dalam gelung `while True` , tepat sebelum jeda tidur:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Kod ini mencipta `Message` IoT Hub yang mengandungi bacaan kelembapan tanah sebagai rentetan JSON, kemudian menghantarnya ke IoT Hub sebagai mesej peranti ke awan.

## Kendalikan arahan

Peranti anda perlu mengendalikan arahan daripada kod pelayan untuk mengawal geganti. Arahan ini dihantar sebagai permintaan kaedah langsung.

## Tugas - kendalikan permintaan kaedah langsung

1. Tambahkan kod berikut sebelum gelung `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Ini mentakrifkan kaedah, `handle_method_request`, yang akan dipanggil apabila kaedah langsung dipanggil oleh IoT Hub. Setiap kaedah langsung mempunyai nama, dan kod ini menjangkakan kaedah bernama `relay_on` untuk menghidupkan geganti, dan `relay_off` untuk mematikan geganti.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Kaedah langsung memerlukan respons untuk memberitahu kod pemanggil bahawa kaedah tersebut telah dikendalikan. Tambahkan kod berikut pada penghujung fungsi `handle_method_request` untuk mencipta respons kepada permintaan:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Kod ini menghantar respons kepada permintaan kaedah langsung dengan kod status HTTP 200, kemudian menghantarnya kembali ke IoT Hub.

1. Tambahkan kod berikut di bawah takrif fungsi ini:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Kod ini memberitahu klien IoT Hub supaya memanggil fungsi `handle_method_request` apabila kaedah langsung dipanggil.

> 💁 Anda boleh menemukan kod ini dalam [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) atau [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) folder.

😀 Program penderia kelembapan tanah anda telah disambungkan ke IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->