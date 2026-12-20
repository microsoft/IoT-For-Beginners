# Controle sua luz noturna pela Internet - Wio Terminal

Nesta parte da aula, você enviará telemetria com os níveis de luz do seu Wio Terminal para o broker MQTT.

## Instale as bibliotecas JSON do Arduino

Uma maneira popular de enviar mensagens por MQTT é usando JSON. Há uma biblioteca Arduino para JSON que facilita a leitura e a gravação de documentos JSON.

### Tarefa

Instale a biblioteca Arduino JSON.

1. Abra o projeto da luz noturna no VS Code.

1. Adicione o seguinte como uma linha adicional à `lib_deps` lista no `platformio.ini` arquivo:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Isso importa [ArduinoJson](https://arduinojson.org), uma biblioteca JSON do Arduino.

## Publique telemetria

A próxima etapa é criar um documento JSON com telemetria e enviá-lo para o broker MQTT.

### Tarefa - publicar telemetria

Publique telemetria no broker MQTT.

1. Adicione o seguinte código ao final do `config.h` arquivo para definir o nome do tópico de telemetria para o broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    O `CLIENT_TELEMETRY_TOPIC` é o tópico no qual o dispositivo publicará os níveis de luz.

1. Abra o `main.cpp` arquivo

1. Adicione a seguinte `#include` diretiva ao início do arquivo:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Adicione o seguinte código dentro da `loop` função, logo antes de `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Esse código lê o nível de luz e cria um documento JSON com esse nível usando ArduinoJson. Em seguida, ele é serializado em uma string e publicado no tópico MQTT de telemetria pelo cliente MQTT.

1. Envie o código para o seu Wio Terminal e use o Monitor Serial para ver os níveis de luz sendo enviados para o broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Você pode encontrar esse código na [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) pasta.

😀 Você enviou telemetria do seu dispositivo com sucesso.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->