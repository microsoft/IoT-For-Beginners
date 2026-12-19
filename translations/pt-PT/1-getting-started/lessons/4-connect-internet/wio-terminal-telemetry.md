# Controlar a luz de presença através da Internet - Wio Terminal

Nesta parte da lição, vai enviar dados de telemetria com os níveis de luminosidade do seu Wio Terminal para o broker MQTT.

## Instalar as bibliotecas JSON do Arduino

Uma forma popular de enviar mensagens através de MQTT é utilizar JSON. Existe uma biblioteca Arduino para JSON que facilita a leitura e a escrita de documentos JSON.

### Tarefa

Instale a biblioteca Arduino JSON.

1. Abra o projeto da luz de presença no VS Code.

1. Adicione o seguinte como uma linha adicional à lista `lib_deps` no ficheiro `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Isto importa [ArduinoJson](https://arduinojson.org), uma biblioteca JSON do Arduino.

## Publicar telemetria

O passo seguinte é criar um documento JSON com dados de telemetria e enviá-lo para o broker MQTT.

### Tarefa - publicar telemetria

Publique dados de telemetria no broker MQTT.

1. Adicione o seguinte código ao final do `config.h` ficheiro para definir o nome do tópico de telemetria do broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    O `CLIENT_TELEMETRY_TOPIC` é o tópico para o qual o dispositivo publicará os níveis de luminosidade.

1. Abra o `main.cpp` ficheiro

1. Adicione a seguinte `#include` diretiva no início do ficheiro:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Adicione o seguinte código dentro da `loop` função, imediatamente antes de `delay`:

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

    Este código lê o nível de luminosidade e cria um documento JSON com esse nível, utilizando ArduinoJson. Em seguida, o documento é serializado numa cadeia de caracteres e publicado no tópico MQTT de telemetria pelo cliente MQTT.

1. Carregue o código para o seu Wio Terminal e utilize o Monitor Série para ver os níveis de luminosidade a serem enviados para o broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Pode encontrar este código na pasta [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Enviou os dados de telemetria do seu dispositivo com sucesso.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->