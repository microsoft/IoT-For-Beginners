# Styr nattlyset ditt over Internett – virtuell IoT-maskinvare og Raspberry Pi

IoT-enheten må programmeres til å kommunisere med *test.mosquitto.org* ved hjelp av MQTT for å sende telemetriverdier med avlesningen fra lyssensoren og motta kommandoer for å styre LED-en.

I denne delen av leksjonen kobler du Raspberry Pi-en eller den virtuelle IoT-enheten din til en MQTT-broker.

## Installer MQTT-klientpakken

For å kommunisere med MQTT-brokeren må du installere en MQTT-bibliotekpakke med pip enten på Pi-en din eller i det virtuelle miljøet hvis du bruker en virtuell enhet.

### Oppgave

Installer pip-pakken

1. Åpne nattlysprosjektet i VS Code.

1. Hvis du bruker en virtuell IoT-enhet, må du passe på at terminalen kjører det virtuelle miljøet. Hvis du bruker en Raspberry Pi, bruker du ikke et virtuelt miljø.

1. Kjør følgende kommando for å installere MQTT-pakken med pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programmer enheten

Enheten er klar til å programmeres.

### Oppgave

Skriv enhetskoden.

1. Legg til følgende import øverst i `app.py` filen:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteket `paho.mqtt.client` lar appen din kommunisere via MQTT.

1. Legg til følgende kode etter definisjonene av lyssensoren og LED-en:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Erstatt `<ID>` med en unik ID som skal brukes som navnet på denne enhetsklienten, og senere for emnene som denne enheten publiserer og abonnerer på. *test.mosquitto.org* -brokeren er offentlig og brukes av mange, inkludert andre elever som arbeider med denne oppgaven. Et unikt MQTT-klientnavn og unike emnenavn sikrer at koden din ikke kommer i konflikt med andres. Du trenger også denne ID-en når du senere i oppgaven oppretter serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Legg til følgende kode nedenfor den nye koden for å opprette et MQTT-klientobjekt og koble til MQTT-brokeren:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Denne koden oppretter klientobjektet ved hjelp av Pahos callback-API versjon 2, med `client_id` satt til det unike klientnavnet ditt. Den kobler til den offentlige MQTT-brokeren og starter en behandlingssløyfe som kjører i en bakgrunnstråd og lytter etter meldinger på alle emner det abonneres på. Paho 2 krever Python 3.7 eller nyere; bruk en Python-versjon som fortsatt støttes.

1. Kjør koden på samme måte som du kjørte koden fra forrige del av oppgaven. Hvis du bruker en virtuell IoT-enhet, må du sørge for at CounterFit-appen kjører, og at lyssensoren og LED-en er opprettet på de riktige pinnene.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Du finner denne koden i mappen [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) eller i mappen [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Du har koblet enheten til en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->