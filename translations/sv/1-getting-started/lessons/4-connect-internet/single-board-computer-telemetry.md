# Styr din nattlampa via Internet – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen skickar du telemetri med ljusnivåer från din Raspberry Pi eller virtuella IoT-enhet till en MQTT-mäklare.

## Publicera telemetri

Nästa steg är att skapa ett JSON-dokument med telemetri och skicka det till MQTT-mäklaren.

### Uppgift

Publicera telemetri till MQTT-mäklaren.

1. Öppna nattlampsprojektet i VS Code.

1. Om du använder en virtuell IoT-enhet ska du se till att terminalen kör den virtuella miljön. Om du använder en Raspberry Pi behöver du inte använda en virtuell miljö.

1. Lägg till följande import högst upp i `app.py` filen:

    ```python
    import json
    ```

    Modulen `json` används för att koda telemetrin som ett JSON-dokument.

1. Lägg till följande efter `client_name` deklarationen:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Ämnet `client_telemetry_topic` är MQTT-ämnet som enheten publicerar ljusnivåer till.

1. Ersätt innehållet i `while True:` loopen längst ned i filen med följande:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Den här koden paketerar ljusnivån i ett JSON-dokument och publicerar det till MQTT-mäklaren. Sedan väntar den en stund för att minska hur ofta meddelanden skickas.

1. Kör koden på samma sätt som du körde koden från föregående del av uppgiften. Om du använder en virtuell IoT-enhet ska du se till att CounterFit-appen körs och att ljussensorn och lysdioden har skapats på rätt pinnar.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Du hittar den här koden i mappen [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) eller i mappen [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Du har skickat telemetri från din enhet.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->