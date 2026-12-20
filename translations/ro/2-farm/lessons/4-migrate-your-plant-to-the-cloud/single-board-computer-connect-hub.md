# Conectează dispozitivul IoT la cloud - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, vei conecta dispozitivul IoT virtual sau Raspberry Pi la IoT Hub, pentru a trimite telemetrie și a primi comenzi.

## Conectează dispozitivul la IoT Hub

Următorul pas este conectarea dispozitivului la IoT Hub.

### Sarcină - conectarea la IoT Hub

1. Deschideți `soil-moisture-sensor` folderul în VS Code. Asigurați-vă că mediul virtual rulează în terminal dacă folosiți un dispozitiv IoT virtual.

1. Instalați câteva pachete Pip suplimentare:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` este o bibliotecă pentru comunicarea cu IoT Hub.

1. Adăugați următoarele instrucțiuni de import în partea de sus a fișierului `app.py` fișier, sub importurile existente:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Acest cod importă SDK-ul pentru comunicarea cu IoT Hub.

1. Eliminați `import paho.mqtt.client as mqtt` linia, deoarece această bibliotecă nu mai este necesară. Eliminați tot codul MQTT, inclusiv numele subiectelor și tot codul care utilizează `mqtt_client` și `handle_command`. Păstrați `while True:` bucla, ștergeți doar linia `mqtt_client.publish` din această buclă.

1. Adăugați următorul cod după instrucțiunile de import:

    ```python
    connection_string = "<connection string>"
    ```

    Înlocuiți `<connection string>` cu șirul de conexiune pe care l-ați obținut anterior în această lecție pentru dispozitiv.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Sub acest cod, adăugați următorul fragment pentru a crea un obiect client al dispozitivului, care poate comunica cu IoT Hub, și pentru a-l conecta:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Rulați acest cod. Veți vedea că dispozitivul se conectează.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Trimite telemetrie

Acum că dispozitivul este conectat, puteți trimite telemetrie la IoT Hub în locul brokerului MQTT.

### Sarcină - trimiterea telemetriei

1. Adăugați următorul cod în interiorul `while True` buclei, chiar înainte de instrucțiunea sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Acest cod creează un mesaj IoT Hub `Message` care conține citirea umidității solului ca șir JSON, apoi îl trimite către IoT Hub ca mesaj de la dispozitiv la cloud.

## Gestionează comenzile

Dispozitivul trebuie să gestioneze o comandă de la codul serverului pentru a controla releul. Aceasta este trimisă ca solicitare de metodă directă.

## Sarcină - gestionarea unei solicitări de metodă directă

1. Adăugați următorul cod înainte de `while True` buclă:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Acesta definește o metodă, `handle_method_request`, care va fi apelată când IoT Hub apelează o metodă directă. Fiecare metodă directă are un nume, iar acest cod așteaptă o metodă numită `relay_on` pentru a porni releul, iar `relay_off` pentru a opri releul.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Metodele directe necesită un răspuns pentru a informa codul apelant că au fost gestionate. Adăugați următorul cod la sfârșitul funcției `handle_method_request` pentru a crea un răspuns la solicitare:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Acest cod trimite un răspuns la solicitarea de metodă directă, cu un cod de stare HTTP 200, și îl trimite înapoi către IoT Hub.

1. Adăugați următorul cod sub definiția acestei funcții:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Acest cod îi indică clientului IoT Hub să apeleze `handle_method_request` funcția atunci când este apelată o metodă directă.

> 💁 Puteți găsi acest cod în [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) sau [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) folder.

😀 Programul senzorului de umiditate a solului este conectat la IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->