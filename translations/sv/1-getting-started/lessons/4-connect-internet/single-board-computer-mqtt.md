# Styr din nattlampa via internet – virtuell IoT-maskinvara och Raspberry Pi

IoT-enheten måste programmeras för att kommunicera med *test.mosquitto.org* med MQTT för att skicka telemetrivärden med avläsningen från ljussensorn och ta emot kommandon som styr lysdioden.

I den här delen av lektionen ansluter du din Raspberry Pi eller virtuella IoT-enhet till en MQTT-mäklare.

## Installera MQTT-klientpaketet

För att kommunicera med MQTT-mäklaren behöver du installera ett MQTT-bibliotek som pip-paket antingen på din Pi eller i din virtuella miljö om du använder en virtuell enhet.

### Uppgift

Installera pip-paketet

1. Öppna nattlampsprojektet i VS Code.

1. Om du använder en virtuell IoT-enhet ska du se till att terminalen kör den virtuella miljön. Om du använder en Raspberry Pi använder du ingen virtuell miljö.

1. Kör följande kommando för att installera MQTT-paketet med pip:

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

    Biblioteket `paho.mqtt.client` gör att appen kan kommunicera via MQTT.

1. Lägg till följande kod efter definitionerna av ljussensorn och lysdioden:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Ersätt `<ID>` med ett unikt ID som används som namn på den här enhetsklienten och senare för de ämnen som enheten publicerar och prenumererar på. Mäklaren *test.mosquitto.org* är offentlig och används av många, däribland andra elever som arbetar med den här uppgiften. Med ett unikt MQTT-klientnamn och unika ämnesnamn undviker du att din kod krockar med någon annans. Du behöver också det här ID:t när du senare i uppgiften skapar serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Lägg till följande kod under den nya koden för att skapa ett MQTT-klientobjekt och ansluta till MQTT-mäklaren:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Den här koden skapar klientobjektet med Pahos callback-API version 2 och `client_id` inställd på ditt unika klientnamn. Den ansluter till den offentliga MQTT-mäklaren och startar en bearbetningsloop som körs i en bakgrundstråd och lyssnar efter meddelanden på alla ämnen som klienten prenumererar på. Paho 2 kräver Python 3.7 eller senare; använd en Python-version som fortfarande stöds.

1. Kör koden på samma sätt som du körde koden i föregående del av uppgiften. Om du använder en virtuell IoT-enhet ska du se till att CounterFit-appen körs och att ljussensorn och lysdioden har skapats på rätt stift.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Du hittar den här koden i mappen [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) eller i mappen [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Du har anslutit enheten till en MQTT-mäklare.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->