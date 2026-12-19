# Yhdistä IoT-laitteesi pilveen – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa yhdistät virtuaalisen IoT-laitteesi tai Raspberry Pi -laitteesi IoT Hubiin, jotta voit lähettää telemetriatietoja ja vastaanottaa komentoja.

## Yhdistä laitteesi IoT Hubiin

Seuraava vaihe on yhdistää laitteesi IoT Hubiin.

### Tehtävä – yhdistä IoT Hubiin

1. Avaa `soil-moisture-sensor` kansio VS Codessa. Varmista, että virtuaaliympäristö on käynnissä päätteessä, jos käytät virtuaalista IoT-laitetta.

1. Asenna muutamia ylimääräisiä Pip-paketteja:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` on kirjasto, jolla viestitään IoT Hubisi kanssa.

1. Lisää seuraavat import-lauseet tiedoston `app.py` alkuun, olemassa olevien import-lauseiden alle:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Tämä koodi tuo SDK:n IoT Hubin kanssa viestimiseen.

1. Poista `import paho.mqtt.client as mqtt` rivi, sillä tätä kirjastoa ei enää tarvita. Poista kaikki MQTT-koodi, mukaan lukien aiheet ja kaikki koodi, joka käyttää `mqtt_client` ja `handle_command`. Säilytä `while True:` silmukka, poista vain `mqtt_client.publish` rivi tästä silmukasta.

1. Lisää seuraava koodi import-lauseiden alle:

    ```python
    connection_string = "<connection string>"
    ```

    Korvaa `<connection string>` aiemmin tällä oppitunnilla laitetta varten hakemallasi yhteysmerkkijonolla.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Lisää tämän koodin alle seuraava koodi, jolla luot IoT Hubin kanssa viestivän laiteasiakasobjektin ja muodostat siihen yhteyden:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Suorita tämä koodi. Näet laitteesi muodostavan yhteyden.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Lähetä telemetriatietoja

Nyt kun laitteesi on yhdistetty, voit lähettää telemetriatietoja MQTT-välittäjän sijaan IoT Hubiin.

### Tehtävä – lähetä telemetriatietoja

1. Lisää seuraava koodi `while True` silmukan sisälle, juuri ennen sleep-kutsua:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Tämä koodi luo IoT Hub `Message` -viestin, joka sisältää maaperän kosteustiedon JSON-merkkijonona, ja lähettää sen sitten IoT Hubiin laitteesta pilveen -viestinä.

## Käsittele komentoja

Laitteesi on käsiteltävä palvelinkoodilta tuleva komento releen ohjaamiseksi. Komento lähetetään suorana metodipyyntönä.

## Tehtävä – käsittele suoran metodin pyyntö

1. Lisää seuraava koodi ennen `while True` silmukkaa:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Tämä määrittää metodin, `handle_method_request`, jota kutsutaan, kun IoT Hub kutsuu suoraa metodia. Jokaisella suoralla metodilla on nimi, ja tämä koodi odottaa, että metodin nimi on `relay_on` releen kytkemiseksi päälle ja `relay_off` releen kytkemiseksi pois päältä.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Suorat metodit edellyttävät vastausta, joka ilmoittaa kutsuvalle koodille, että pyyntö on käsitelty. Lisää seuraava koodi `handle_method_request` funktion loppuun, jotta luot vastauksen pyyntöön:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Tämä koodi lähettää suoralle metodipyynnölle vastauksen, jonka HTTP-tilakoodi on 200, ja lähettää vastauksen takaisin IoT Hubiin.

1. Lisää seuraava koodi tämän funktiomäärittelyn alle:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Tämä koodi määrittää IoT Hub -asiakasohjelman kutsumaan `handle_method_request` funktiota, kun suoraa metodia kutsutaan.

> 💁 Löydät tämän koodin polusta [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) tai [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) kansiosta.

😀 Maaperän kosteusanturiohjelmasi on yhdistetty IoT Hubiin!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->