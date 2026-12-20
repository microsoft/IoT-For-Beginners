# Publicar a temperatura - Wio Terminal

Nesta parte da lição, vai publicar através de MQTT os valores de temperatura detetados pelo Wio Terminal, para que possam ser usados mais tarde no cálculo de GDD.

## Publicar a temperatura

Depois de a temperatura ser lida, pode ser publicada através de MQTT para algum código de «servidor», que irá ler os valores e armazená-los para serem usados num cálculo de GDD. Por predefinição, os microcontroladores não obtêm a hora da Internet nem acompanham o tempo com um relógio de tempo real; o dispositivo tem de ser programado para o fazer, partindo do princípio de que dispõe do hardware necessário.

Para simplificar esta lição, a hora não será enviada com os dados do sensor; em vez disso, pode ser adicionada posteriormente pelo código do servidor, quando este receber as mensagens.

### Tarefa

Programe o dispositivo para publicar os dados de temperatura.

1. Abra o `temperature-sensor` projeto do Wio Terminal

1. Repita os passos da lição 4 para estabelecer ligação ao MQTT e enviar telemetria. Vai usar o mesmo broker público do Mosquitto.

    Os passos são os seguintes:

    - Adicione as bibliotecas Seeed WiFi e MQTT ao `.ini` ficheiro
    - Adicione o ficheiro de configuração e o código para estabelecer ligação ao WiFi
    - Adicione o código para estabelecer ligação ao broker MQTT
    - Adicione o código para publicar telemetria

    > ⚠️ Consulte as [instruções para estabelecer ligação ao MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) e as [instruções para enviar telemetria](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) da lição 4, se necessário.

1. Certifique-se de que o `CLIENT_NAME` no `config.h` ficheiro de cabeçalho reflete este projeto:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Para a telemetria, em vez de enviar um valor de luminosidade, envie o valor da temperatura lido pelo sensor DHT numa propriedade do documento JSON chamada `temperature` alterando a função `loop` em `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. O valor da temperatura não precisa de ser lido com muita frequência — não mudará muito num curto espaço de tempo, por isso defina o `delay` no `loop` função para 10 minutos:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 A função `delay` recebe o tempo em milissegundos, por isso, para facilitar a leitura do valor, este é passado como resultado de um cálculo. 1 000 ms num segundo, 60 s num minuto, logo 10 x (60 s num minuto) x (1 000 ms num segundo) resulta num atraso de 10 minutos.

1. Carregue este código no Wio Terminal e use o monitor série para ver a temperatura a ser enviada para o broker MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Pode encontrar este código na pasta [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Publicou com êxito a temperatura como telemetria a partir do seu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->