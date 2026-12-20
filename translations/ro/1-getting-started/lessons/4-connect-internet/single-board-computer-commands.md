# Controlează-ți veioza de noapte prin Internet - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, te vei abona la comenzile trimise de un broker MQTT către Raspberry Pi-ul tău sau dispozitivul IoT virtual.

## Abonarea la comenzi

Următorul pas este să te abonezi la comenzile trimise de brokerul MQTT și să le răspunzi.

### Sarcină

Abonează-te la comenzi.

1. Deschide proiectul veiozei de noapte în VS Code.

1. Dacă folosești un dispozitiv IoT virtual, asigură-te că terminalul rulează mediul virtual. Dacă folosești un Raspberry Pi, nu vei utiliza un mediu virtual.

1. Adaugă următorul cod după definițiile pentru `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Valoarea `server_command_topic` este subiectul MQTT la care dispozitivul se va abona pentru a primi comenzile pentru LED.

1. Adaugă următorul cod chiar deasupra buclei principale, după linia `mqtt_client.loop_start()` :

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Acest cod definește o funcție, `handle_command`, care citește un mesaj ca document JSON și caută valoarea proprietății `led_on` . Dacă este setată la `True` , LED-ul se aprinde; în caz contrar, se stinge.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Rulează codul în același mod în care ai rulat codul din partea anterioară a temei. Dacă folosești un dispozitiv IoT virtual, asigură-te că aplicația CounterFit rulează și că senzorul de lumină și LED-ul au fost create pe pinii corecți.

1. Modifică nivelurile de lumină detectate de dispozitivul fizic sau virtual. Mesajele primite și comenzile trimise vor fi afișate în terminal. LED-ul se va aprinde și se va stinge, în funcție de nivelul de lumină.

> 💁 Poți găsi acest cod în folderul [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) sau în folderul [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Ai programat cu succes dispozitivul să răspundă la comenzile primite de la un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->