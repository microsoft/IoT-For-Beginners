# Steruj lampką nocną przez Internet — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji zasubskrybujesz polecenia wysyłane z brokera MQTT do Twojego Raspberry Pi lub wirtualnego urządzenia IoT.

## Subskrybowanie poleceń

Następnym krokiem jest subskrybowanie poleceń wysyłanych z brokera MQTT i reagowanie na nie.

### Zadanie

Zasubskrybuj polecenia.

1. Otwórz projekt lampki nocnej w VS Code.

1. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że terminal działa w środowisku wirtualnym. Jeśli używasz Raspberry Pi, nie będziesz korzystać ze środowiska wirtualnego.

1. Dodaj poniższy kod po definicjach `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Wartość `server_command_topic` to temat MQTT, którego urządzenie będzie nasłuchiwać, aby odbierać polecenia sterujące diodą LED.

1. Dodaj poniższy kod tuż nad pętlą główną, po `mqtt_client.loop_start()` wierszu:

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

    Ten kod definiuje funkcję, `handle_command`, która odczytuje wiadomość jako dokument JSON i wyszukuje wartość właściwości `led_on` właściwości. Jeśli jest ustawiona na `True` dioda LED zostaje włączona, w przeciwnym razie zostaje wyłączona.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Uruchom kod w taki sam sposób jak kod z poprzedniej części zadania. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że aplikacja CounterFit jest uruchomiona oraz że czujnik światła i dioda LED zostały utworzone na właściwych pinach.

1. Zmieniaj poziom oświetlenia wykrywany przez urządzenie fizyczne lub wirtualne. Odbierane wiadomości i wysyłane polecenia będą wyświetlane w terminalu. Dioda LED będzie również włączana i wyłączana w zależności od poziomu oświetlenia.

> 💁 Ten kod znajdziesz w folderze [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) lub w folderze [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Udało Ci się zaprogramować urządzenie tak, by reagowało na polecenia z brokera MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->