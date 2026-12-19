# Styr dit natlys via internettet – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen sender du telemetri med lysniveauer fra din Raspberry Pi eller virtuelle IoT-enhed til en MQTT-broker.

## Publicér telemetri

Næste trin er at oprette et JSON-dokument med telemetri og sende det til MQTT-brokeren.

### Opgave

Publicér telemetri til MQTT-brokeren.

1. Åbn natlysprojektet i VS Code.

1. Hvis du bruger en virtuel IoT-enhed, skal du sikre dig, at terminalen kører det virtuelle miljø. Hvis du bruger en Raspberry Pi, skal du ikke bruge et virtuelt miljø.

1. Tilføj følgende import øverst i `app.py` filen:

    ```python
    import json
    ```

    Biblioteket `json` bruges til at kode telemetrien som et JSON-dokument.

1. Tilføj følgende efter `client_name` deklarationen:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    er `client_telemetry_topic` MQTT-emnet, som enheden publicerer lysniveauer til.

1. Erstat indholdet af `while True:` løkken sidst i filen med følgende:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Denne kode pakker lysniveauet ind i et JSON-dokument og publicerer det til MQTT-brokeren. Derefter holder den pause for at reducere, hvor ofte beskeder sendes.

1. Kør koden på samme måde, som du kørte koden fra den foregående del af opgaven. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at CounterFit-appen kører, og at lyssensoren og LED'en er oprettet på de korrekte ben.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Du kan finde denne kode i mappen [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) eller i mappen [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Du har sendt telemetri fra din enhed.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->