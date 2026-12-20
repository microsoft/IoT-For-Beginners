# Povežite svoj IoT uređaj s oblakom – virtualni IoT hardver i Raspberry Pi

U ovom dijelu lekcije povezat ćete svoj virtualni IoT uređaj ili Raspberry Pi sa svojim IoT Hubom radi slanja telemetrijskih podataka i primanja naredbi.

## Povežite uređaj s IoT Hubom

Sljedeći je korak povezivanje uređaja s IoT Hubom.

### Zadatak – povezivanje s IoT Hubom

1. Otvorite `soil-moisture-sensor` mapu u VS Codeu. Ako upotrebljavate virtualni IoT uređaj, provjerite radi li virtualno okruženje u terminalu.

1. Instalirajte neke dodatne Pip pakete:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` je biblioteka za komunikaciju s vašim IoT Hubom.

1. Dodajte sljedeće uvoze na vrh datoteke `app.py` , ispod postojećih uvoza:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Ovaj kod uvozi SDK za komunikaciju s vašim IoT Hubom.

1. Uklonite redak `import paho.mqtt.client as mqtt` jer ova biblioteka više nije potrebna. Uklonite sav MQTT kod, uključujući nazive tema, sav kod koji upotrebljava `mqtt_client` i `handle_command`. Zadržite `while True:` , samo izbrišite `mqtt_client.publish` redak iz ove petlje.

1. Dodajte sljedeći kod ispod naredbi za uvoz:

    ```python
    connection_string = "<connection string>"
    ```

    Zamijenite `<connection string>` nizom za povezivanje koji ste ranije u ovoj lekciji dohvatili za uređaj.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Ispod ovog koda dodajte sljedeće da biste stvorili objekt klijenta uređaja koji može komunicirati s IoT Hubom i povezati se s njim:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Pokrenite ovaj kod. Vidjet ćete da se uređaj povezuje.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Slanje telemetrijskih podataka

Sad kad je vaš uređaj povezan, možete slati telemetrijske podatke u IoT Hub umjesto MQTT brokeru.

### Zadatak – slanje telemetrijskih podataka

1. Dodajte sljedeći kod unutar `while True` petlje, neposredno prije poziva sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Ovaj kod stvara IoT Hub `Message` koji sadrži očitanje vlažnosti tla kao JSON niz, a zatim ga šalje IoT Hubu kao poruku s uređaja u oblak.

## Obrada naredbi

Vaš uređaj treba obraditi naredbu iz koda poslužitelja za upravljanje relejem. Ona se šalje kao zahtjev za izravnu metodu.

## Zadatak – obrada zahtjeva za izravnu metodu

1. Dodajte sljedeći kod prije `while True` petlje:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Time se definira metoda `handle_method_request`, koja će se pozvati kada IoT Hub pozove izravnu metodu. Svaka izravna metoda ima naziv, a ovaj kod očekuje metodu naziva `relay_on` za uključivanje releja, a `relay_off` za isključivanje releja.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Izravne metode zahtijevaju odgovor kako bi se pozivatelj obavijestio da su obrađene. Dodajte sljedeći kod na kraj funkcije `handle_method_request` da biste stvorili odgovor na zahtjev:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Ovaj kod šalje odgovor na zahtjev za izravnu metodu s HTTP statusnim kodom 200 i prosljeđuje ga natrag IoT Hubu.

1. Dodajte sljedeći kod ispod definicije ove funkcije:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Ovaj kod upućuje klijenta IoT Huba da pozove funkciju `handle_method_request` kada se pozove izravna metoda.

> 💁 Ovaj kod možete pronaći u mapi [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ili [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Program senzora vlažnosti tla povezan je s vašim IoT Hubom!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->