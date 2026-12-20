# Styr nattlampan via Internet – virtuell IoT-maskinvara och Raspberry Pi

IoT-enheten måste programmeras för att kommunicera med *test.mosquitto.org* med MQTT för att skicka telemetrivärden med avläsningen från ljussensorn och ta emot kommandon för att styra lysdioden.

I den här delen av lektionen ansluter du din Raspberry Pi eller virtuella IoT-enhet till en MQTT-broker.

## Installera MQTT-klientpaketet

För att kommunicera med MQTT-brokern måste du installera ett MQTT-bibliotek som pip-paket, antingen på din Pi eller i din virtuella miljö om du använder en virtuell enhet.

### Uppgift

Installera pip-paketet

1. Öppna nattlampsprojektet i VS Code.

1. Om du använder en virtuell IoT-enhet ska du se till att terminalen kör den virtuella miljön. Om du använder en Raspberry Pi använder du ingen virtuell miljö.

1. Kör följande kommando för att installera MQTT-pip-paketet:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programmera enheten

Enheten är redo att programmeras.

### Uppgift

Skriv enhetens kod.

1. Lägg till följande import högst upp i `app.py` filen:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Biblioteket `paho.mqtt.client` gör det möjligt för appen att kommunicera via MQTT.

1. Lägg till följande kod efter definitionerna av ljussensorn och lysdioden:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Ersätt `<ID>` med ett unikt ID som används som namn på den här enhetsklienten och senare för de ämnen som enheten publicerar och prenumererar på. Brokern *test.mosquitto.org* är offentlig och används av många, bland annat andra elever som arbetar med den här uppgiften. Med unika namn på MQTT-klienten och ämnena undviker du att koden krockar med någon annans. Du behöver också det här ID:t när du senare i uppgiften skapar serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Lägg till följande kod nedanför den nya koden för att skapa ett MQTT-klientobjekt och ansluta till MQTT-brokern:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Den här koden skapar klientobjektet med Pahos återanrops-API version 2, med `client_id` inställt på ditt unika klientnamn. Den ansluter till den offentliga MQTT-brokern och startar en bearbetningsloop som körs i en bakgrundstråd och lyssnar efter meddelanden på alla ämnen som klienten prenumererar på. Paho 2 kräver Python 3.7 eller senare; använd en Python-version som fortfarande stöds.

1. Kör koden på samma sätt som du körde koden i den föregående delen av uppgiften. Om du använder en virtuell IoT-enhet ska du se till att CounterFit-appen körs och att ljussensorn och lysdioden har skapats på rätt stift.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Du hittar den här koden i mappen [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) eller i mappen [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Du har anslutit enheten till en MQTT-broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->