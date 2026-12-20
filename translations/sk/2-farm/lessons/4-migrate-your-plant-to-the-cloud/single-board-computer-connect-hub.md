# Pripojte svoje zariadenie IoT ku cloudu – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie pripojíte svoje virtuálne zariadenie IoT alebo Raspberry Pi k službe IoT Hub, aby ste mohli odosielať telemetriu a prijímať príkazy.

## Pripojenie zariadenia k službe IoT Hub

Ďalším krokom je pripojenie zariadenia k službe IoT Hub.

### Úloha – pripojenie k službe IoT Hub

1. Otvorte priečinok `soil-moisture-sensor` vo VS Code. Ak používate virtuálne zariadenie IoT, skontrolujte, či je v termináli spustené virtuálne prostredie.

1. Nainštalujte niekoľko ďalších balíkov Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` je knižnica na komunikáciu so službou IoT Hub.

1. Na začiatok súboru `app.py` pridajte nasledujúce importy, pod existujúce importy:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Tento kód importuje súpravu SDK na komunikáciu so službou IoT Hub.

1. Odstráňte `import paho.mqtt.client as mqtt` riadok, pretože táto knižnica už nie je potrebná. Odstráňte všetok kód MQTT vrátane názvov tém a všetok kód, ktorý používa `mqtt_client` a `handle_command`. Ponechajte slučku `while True:` , iba z nej odstráňte riadok `mqtt_client.publish` .

1. Pod príkazy importu pridajte nasledujúci kód:

    ```python
    connection_string = "<connection string>"
    ```

    Nahraďte `<connection string>` reťazcom pripojenia, ktorý ste pre zariadenie získali skôr v tejto lekcii.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Pod tento kód pridajte nasledujúci kód, ktorý vytvorí objekt klienta zariadenia schopný komunikovať so službou IoT Hub a pripojí ho:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Spustite tento kód. Zariadenie sa pripojí.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Odosielanie telemetrie

Keď je teraz vaše zariadenie pripojené, môžete odosielať telemetriu do služby IoT Hub namiesto sprostredkovateľa MQTT.

### Úloha – odoslanie telemetrie

1. Do slučky `while True` pridajte nasledujúci kód, tesne pred príkaz na uspatie:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Tento kód vytvorí správu IoT Hub `Message` obsahujúcu údaj o vlhkosti pôdy vo forme reťazca JSON a potom ju odošle do služby IoT Hub ako správu zo zariadenia do cloudu.

## Spracovanie príkazov

Zariadenie musí spracovať príkaz z kódu servera na ovládanie relé. Tento príkaz sa odosiela ako požiadavka na priamu metódu.

## Úloha – spracovanie požiadavky na priamu metódu

1. Pred slučku `while True` pridajte nasledujúci kód:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Týmto sa definuje metóda `handle_method_request`, ktorá sa zavolá, keď služba IoT Hub vyvolá priamu metódu. Každá priama metóda má názov a tento kód očakáva metódu s názvom `relay_on` na zapnutie relé a `relay_off` na jeho vypnutie.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Priame metódy vyžadujú odpoveď, ktorá volajúcemu kódu oznámi, že boli spracované. Na koniec funkcie `handle_method_request` pridajte nasledujúci kód, ktorý vytvorí odpoveď na požiadavku:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Tento kód odošle odpoveď na požiadavku priamej metódy s kódom stavu HTTP 200 a pošle ju späť do služby IoT Hub.

1. Pod definíciu tejto funkcie pridajte nasledujúci kód:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Tento kód nastaví klienta služby IoT Hub tak, aby zavolal funkciu `handle_method_request` pri vyvolaní priamej metódy.

> 💁 Tento kód nájdete v priečinku [kódu/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) alebo v priečinku [kódu/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Program snímača vlhkosti pôdy je pripojený k službe IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->