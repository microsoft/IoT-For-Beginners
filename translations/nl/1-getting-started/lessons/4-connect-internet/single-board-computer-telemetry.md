# Bedien je nachtlampje via internet - virtuele IoT-hardware en Raspberry Pi

In dit deel van de les verstuur je telemetrie met lichtniveaus vanaf je Raspberry Pi of virtuele IoT-apparaat naar een MQTT-broker.

## Telemetrie publiceren

De volgende stap is een JSON-document met telemetrie maken en dit naar de MQTT-broker versturen.

### Opdracht

Publiceer telemetrie naar de MQTT-broker.

1. Open het nachtlampjesproject in VS Code.

1. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de terminal de virtuele omgeving uitvoert. Als je een Raspberry Pi gebruikt, gebruik je geen virtuele omgeving.

1. Voeg de volgende import toe bovenaan het `app.py` bestand:

    ```python
    import json
    ```

    De `json` bibliotheek wordt gebruikt om de telemetrie als een JSON-document te coderen.

1. Voeg het volgende toe na de `client_name` declaratie:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Het `client_telemetry_topic` is het MQTT-onderwerp waarop het apparaat lichtniveaus publiceert.

1. Vervang de inhoud van de `while True:` lus aan het einde van het bestand door het volgende:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Deze code verpakt het lichtniveau in een JSON-document en publiceert dit naar de MQTT-broker. Daarna wacht de code even om de frequentie waarmee berichten worden verstuurd te verlagen.

1. Voer de code op dezelfde manier uit als de code uit het vorige deel van de opdracht. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de CounterFit-app actief is en dat de lichtsensor en led op de juiste pinnen zijn aangemaakt.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Je vindt deze code in de map [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) of in de map [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Je hebt met succes telemetrie vanaf je apparaat verstuurd.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->