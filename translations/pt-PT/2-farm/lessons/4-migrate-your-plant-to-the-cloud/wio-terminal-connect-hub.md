# Ligue o seu dispositivo IoT à cloud - Wio Terminal

Nesta parte da lição, vai ligar o seu Wio Terminal ao IoT Hub para enviar telemetria e receber comandos.

## Ligar o dispositivo ao IoT Hub

O passo seguinte é ligar o dispositivo ao IoT Hub.

### Tarefa - ligar ao IoT Hub

1. Abra o `soil-moisture-sensor` projeto no VS Code

1. Abra o `platformio.ini` ficheiro. Remova a `knolleary/PubSubClient` dependência da biblioteca. Esta era utilizada para ligar ao broker MQTT público e não é necessária para ligar ao IoT Hub.

1. Adicione as seguintes dependências de bibliotecas:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    A `Seeed Arduino RTC` biblioteca fornece código para interagir com um relógio em tempo real no Wio Terminal, utilizado para acompanhar a hora. As restantes bibliotecas permitem que o seu dispositivo IoT se ligue ao IoT Hub.

1. Adicione o seguinte ao fim do `platformio.ini` ficheiro:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Isto define uma flag do compilador necessária ao compilar o código Arduino IoT Hub.

1. Abra o `config.h` ficheiro de cabeçalho. Remova todas as definições MQTT e adicione a seguinte constante para a cadeia de ligação do dispositivo:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Substitua `<connection string>` pela cadeia de ligação do seu dispositivo que copiou anteriormente.

1. A ligação ao IoT Hub utiliza um token baseado na hora. Isto significa que o dispositivo IoT precisa de saber a hora atual. Ao contrário dos sistemas operativos como o Windows, macOS ou Linux, os microcontroladores não sincronizam automaticamente a hora atual através da Internet. Isto significa que terá de adicionar código para obter a hora atual de um servidor [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Depois de obter a hora, esta pode ser guardada num relógio em tempo real no Wio Terminal, permitindo consultar a hora correta posteriormente, desde que o dispositivo não perca a alimentação. Adicione um novo ficheiro chamado `ntp.h` com o seguinte código:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Os detalhes deste código estão fora do âmbito desta lição. Define uma função chamada `initTime` que obtém a hora atual de um servidor NTP e utiliza-a para acertar o relógio no Wio Terminal.

1. Abra o `main.cpp` ficheiro e remova todo o código MQTT, incluindo o ficheiro de cabeçalho `PubSubClient.h` , a declaração da variável `PubSubClient` , os métodos `reconnectMQTTClient` e `createMQTTClient` , e quaisquer chamadas a estas variáveis e métodos. Este ficheiro deve conter apenas código para ligar à rede Wi-Fi, obter a humidade do solo e criar um documento JSON com esse valor.

1. Adicione as seguintes `#include` diretivas ao início do `main.cpp` ficheiro para incluir os ficheiros de cabeçalho das bibliotecas do IoT Hub e para acertar a hora:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Adicione a seguinte chamada ao fim da função `setup` para acertar a hora atual:

    ```cpp
    initTime();
    ```

1. Adicione a seguinte declaração de variável ao início do ficheiro, logo abaixo das diretivas include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Isto declara um `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, um identificador de uma ligação ao IoT Hub.

1. Abaixo disto, adicione o seguinte código:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Isto declara uma função de callback que será chamada quando o estado da ligação ao IoT Hub mudar, por exemplo, ao ligar ou desligar. O estado é enviado para a porta série.

1. Abaixo disto, adicione uma função para ligar ao IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Este código inicializa o código da biblioteca do IoT Hub e, em seguida, cria uma ligação utilizando a cadeia de ligação no ficheiro de cabeçalho `config.h` . Esta ligação baseia-se em MQTT. Se a ligação falhar, essa informação é enviada para a porta série — se vir esta mensagem na saída, verifique a cadeia de ligação. Por fim, é configurada a função de callback do estado da ligação.

1. Chame esta função na função `setup` abaixo da chamada a `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Tal como acontece com o cliente MQTT, este código é executado numa única thread, pelo que precisa de tempo para processar as mensagens enviadas pelo hub e para o hub. Adicione o seguinte ao início da função `loop` para o fazer:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Compile e carregue este código. A ligação será apresentada no monitor série:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Na saída, pode ver a hora obtida por NTP, seguida da ligação do cliente do dispositivo. A ligação pode demorar alguns segundos, pelo que poderá ver a humidade do solo na saída enquanto o dispositivo se liga.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Enviar telemetria

Agora que o dispositivo está ligado, pode enviar telemetria para o IoT Hub em vez de para o broker MQTT.

### Tarefa - enviar telemetria

1. Adicione a seguinte função acima da função `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Este código cria uma mensagem do IoT Hub a partir de uma cadeia de caracteres passada como parâmetro, envia-a para o hub e, em seguida, liberta o objeto da mensagem.

1. Chame este código na função `loop` , logo após a linha em que a telemetria é enviada para a porta série:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Processar comandos

O seu dispositivo tem de processar um comando do código do servidor para controlar o relé. Este é enviado como um pedido de método direto.

## Tarefa - processar um pedido de método direto

1. Adicione o seguinte código antes da função `connectIoTHub` :

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Este código define uma função de callback que a biblioteca do IoT Hub pode chamar quando recebe um pedido de método direto. O método solicitado é enviado no parâmetro `method_name` . Esta função imprime o método chamado na porta série e, em seguida, liga ou desliga o relé, consoante o nome do método.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Adicione o seguinte código ao fim da função `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Os pedidos de método direto precisam de uma resposta, que tem duas partes: uma resposta em texto e um código de retorno. Este código cria um resultado como o seguinte documento JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Este é então copiado para o parâmetro `response` , e o tamanho desta resposta é definido no parâmetro `response_size` . Este código devolve então `IOTHUB_CLIENT_OK` para indicar que o método foi processado corretamente.

1. Ligue a função de callback adicionando o seguinte ao fim da função `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. A função `loop` chama a função `IoTHubDeviceClient_LL_DoWork` para processar os eventos enviados pelo IoT Hub. Esta só é chamada a cada 10 segundos devido ao `delay`, o que significa que os métodos diretos só são processados a cada 10 segundos. Para tornar isto mais eficiente, o atraso de 10 segundos pode ser dividido em vários atrasos mais curtos, chamando `IoTHubDeviceClient_LL_DoWork` de cada vez. Para o fazer, adicione o seguinte código acima da função `loop` :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Este código executa um ciclo repetidamente, chamando `IoTHubDeviceClient_LL_DoWork` e aguardando 100 ms de cada vez. Fá-lo-á tantas vezes quantas as necessárias para aguardar o tempo indicado no parâmetro  `delay_time` . Isto significa que o dispositivo espera, no máximo, 100 ms para processar pedidos de método direto.

1. Na função `loop` , remova a chamada a `IoTHubDeviceClient_LL_DoWork`e substitua a chamada `delay(10000)` pelo seguinte, para chamar esta nova função:

    ```cpp
    work_delay(10000);
    ```

> 💁 Pode encontrar este código na pasta [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 O programa do sensor de humidade do solo está ligado ao seu IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->