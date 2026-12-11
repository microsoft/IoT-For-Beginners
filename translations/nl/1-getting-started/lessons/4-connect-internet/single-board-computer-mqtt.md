# Bedien je nachtlampje via internet - Virtuele IoT-hardware en Raspberry Pi

Het IoT-apparaat moet worden geprogrammeerd om te communiceren met *test.mosquitto.org* via MQTT telemetri waarden met de meting van de lichtsensor te verzenden en opdrachten te ontvangen om de led aan te sturen.

In dit deel van de les verbind je je Raspberry Pi of virtuele IoT-apparaat met een MQTT-broker.

## Installeer het MQTT-clientpakket

Om met de MQTT-broker te communiceren, moet je een MQTT-bibliotheekpakket met pip installeren op je Pi of in je virtuele omgeving als je een virtueel apparaat gebruikt.

### Opdracht

Installeer het pip-pakket

1. Open het nachtlampjesproject in VS Code.

1. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de terminal de virtuele omgeving gebruikt. Als je een Raspberry Pi gebruikt, gebruik je geen virtuele omgeving.

1. Voer de volgende opdracht uit om het MQTT-pakket met pip te installeren:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programmeer het apparaat

Het apparaat is klaar om te worden geprogrammeerd.

### Opdracht

Schrijf de code voor het apparaat.

1. Voeg de volgende import bovenaan het `app.py` bestand toe:

    ```python
    import paho.mqtt.client as mqtt
    ```

    De `paho.mqtt.client` bibliotheek stelt je app in staat om via MQTT te communiceren.

1. Voeg de volgende code toe na de definities van de lichtsensor en led:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Vervang `<ID>` door een unieke ID die wordt gebruikt als naam van de client van dit apparaat en later voor de topics waarop dit apparaat publiceert en waarop het zich abonneert. De *test.mosquitto.org* broker is openbaar en wordt door veel mensen gebruikt, onder wie andere leerlingen die deze opdracht maken. Met unieke namen voor de MQTT-client en topics voorkom je dat je code botst met die van anderen. Je hebt deze ID ook nodig wanneer je later in deze opdracht de servercode maakt.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Voeg de volgende code onder deze nieuwe code toe om een MQTT-clientobject te maken en verbinding te maken met de MQTT-broker:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Deze code maakt het clientobject aan met de Paho-callback-API van versie 2, met `client_id` ingesteld op je unieke clientnaam. De code maakt verbinding met de openbare MQTT-broker en start een verwerkingslus die in een achtergrondthread draait en luistert naar berichten op alle topics waarop de client is geabonneerd. Paho 2 vereist Python 3.7 of nieuwer; gebruik een Python-versie die momenteel wordt ondersteund.

1. Voer de code op dezelfde manier uit als de code uit het vorige deel van de opdracht. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de CounterFit-app actief is en dat de lichtsensor en led op de juiste pinnen zijn aangemaakt.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Je vindt deze code in de map [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) of in de map [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Je hebt je apparaat met succes verbonden met een MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->