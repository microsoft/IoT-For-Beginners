# Kontroller nattlyset ditt over Internett – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen skal du sende telemetri med lysnivåer fra Raspberry Pi-enheten din eller den virtuelle IoT-enheten din til en MQTT-megler.

## Publiser telemetri

Neste steg er å opprette et JSON-dokument med telemetri og sende det til MQTT-megleren.

### Oppgave

Publiser telemetri til MQTT-megleren.

1. Åpne nattlysprosjektet i VS Code.

1. Hvis du bruker en virtuell IoT-enhet, må du kontrollere at terminalen kjører det virtuelle miljøet. Hvis du bruker en Raspberry Pi, bruker du ikke et virtuelt miljø.

1. Legg til følgende import øverst i `app.py` filen:

    ```python
    import json
    ```

    Biblioteket `json` brukes til å kode telemetrien som et JSON-dokument.

1. Legg til følgende etter `client_name` deklarasjonen:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Variabelen `client_telemetry_topic` er MQTT-emnet enheten publiserer lysnivåer til.

1. Erstatt innholdet i `while True:` løkken på slutten av filen med følgende:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Denne koden pakker lysnivået inn i et JSON-dokument og publiserer det til MQTT-megleren. Deretter venter den en stund for å redusere hvor ofte meldinger sendes.

1. Kjør koden på samme måte som du kjørte koden fra forrige del av oppgaven. Hvis du bruker en virtuell IoT-enhet, må du kontrollere at CounterFit-appen kjører, og at lyssensoren og LED-en er opprettet på de riktige pinnene.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Du finner denne koden i [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) mappen eller i [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) mappen.

😀 Du har sendt telemetri fra enheten din.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->