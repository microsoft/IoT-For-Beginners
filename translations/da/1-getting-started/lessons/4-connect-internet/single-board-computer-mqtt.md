# Styr din natlampe via internettet – virtuel IoT-hardware og Raspberry Pi

IoT-enheden skal programmeres til at kommunikere med *test.mosquitto.org* ved hjælp af MQTT til at sende telemetriværdier med aflæsningen fra lyssensoren og modtage kommandoer til at styre LED'en.

I denne del af lektionen forbinder du din Raspberry Pi eller virtuelle IoT-enhed til en MQTT-broker.

## Installer MQTT-klientpakken

For at kommunikere med MQTT-brokeren skal du installere en MQTT-bibliotekspakke med pip enten på din Pi eller i dit virtuelle miljø, hvis du bruger en virtuel enhed.

### Opgave

Installer pip-pakken

1. Åbn natlampeprojektet i VS Code.

1. Hvis du bruger en virtuel IoT-enhed, skal du sikre dig, at terminalen kører i det virtuelle miljø. Hvis du bruger en Raspberry Pi, bruger du ikke et virtuelt miljø.

1. Kør følgende kommando for at installere MQTT-pakken med pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programmer enheden

Enheden er klar til at blive programmeret.

### Opgave

Skriv enhedens kode.

1. Tilføj følgende import øverst i `app.py` filen:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteket `paho.mqtt.client` giver din app mulighed for at kommunikere via MQTT.

1. Tilføj følgende kode efter definitionerne af lyssensoren og LED'en:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Erstat `<ID>` med et unikt ID, der bruges som navn på denne enhedsklient og senere til de emner, som enheden publicerer og abonnerer på. MQTT-brokeren *test.mosquitto.org* er offentlig og bruges af mange mennesker, herunder andre elever, der arbejder med denne opgave. Et unikt MQTT-klientnavn og unikke emnenavne sikrer, at din kode ikke kommer i konflikt med andres. Du skal også bruge dette ID, når du senere i opgaven opretter serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Tilføj følgende kode under denne nye kode for at oprette et MQTT-klientobjekt og oprette forbindelse til MQTT-brokeren:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Denne kode opretter klientobjektet ved hjælp af Pahos version 2-callback-API, med `client_id` indstillet til dit unikke klientnavn. Den opretter forbindelse til den offentlige MQTT-broker og starter en behandlingsløkke, der kører i en baggrundstråd og lytter efter meddelelser på alle emner, der abonneres på. Paho 2 kræver Python 3.7 eller nyere; brug en Python-version, der stadig understøttes.

1. Kør koden på samme måde, som du kørte koden fra den foregående del af opgaven. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at CounterFit-appen kører, og at lyssensoren og LED'en er oprettet på de korrekte ben.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Du kan finde denne kode i mappen [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) eller i mappen [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Du har oprettet forbindelse mellem din enhed og en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->