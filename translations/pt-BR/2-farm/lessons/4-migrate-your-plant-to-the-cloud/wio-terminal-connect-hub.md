# Conecte seu dispositivo IoT à nuvem - Wio Terminal

Nesta parte da lição, você conectará o Wio Terminal ao IoT Hub para enviar telemetria e receber comandos.

## Conecte seu dispositivo ao IoT Hub

A próxima etapa é conectar seu dispositivo ao IoT Hub.

### Tarefa - conectar ao IoT Hub

1. Abra o `soil-moisture-sensor` projeto no VS Code

1. Abra o `platformio.ini` arquivo. Remova a dependência da biblioteca `knolleary/PubSubClient` . Ela foi usada para se conectar ao broker MQTT público e não é necessária para se conectar ao IoT Hub.

1. Adicione as seguintes dependências de biblioteca:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    A biblioteca `Seeed Arduino RTC` fornece código para interagir com um relógio de tempo real no Wio Terminal, usado para acompanhar a hora. As bibliotecas restantes permitem que seu dispositivo IoT se conecte ao IoT Hub.

1. Adicione o seguinte ao final do `platformio.ini` arquivo:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Isso define um sinalizador do compilador necessário ao compilar o código do Arduino IoT Hub.

1. Abra o `config.h` arquivo de cabeçalho. Remova todas as configurações de MQTT e adicione a seguinte constante para a cadeia de conexão do dispositivo:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Substitua `<connection string>` pela cadeia de conexão do seu dispositivo que você copiou anteriormente.

1. A conexão com o IoT Hub usa um token baseado em tempo. Isso significa que o dispositivo IoT precisa saber a hora atual. Ao contrário de sistemas operacionais como Windows, macOS ou Linux, microcontroladores não sincronizam automaticamente a hora atual pela Internet. Isso significa que você precisará adicionar código para obter a hora atual de um [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) servidor. Depois que a hora for obtida, ela poderá ser armazenada em um relógio de tempo real no Wio Terminal, permitindo que a hora correta seja consultada posteriormente, desde que o dispositivo não perca a alimentação. Adicione um novo arquivo chamado `ntp.h` com o seguinte código:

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

    Os detalhes desse código estão fora do escopo desta lição. Ele define uma função chamada `initTime` que obtém a hora atual de um servidor NTP e a usa para ajustar o relógio do Wio Terminal.

1. Abra o `main.cpp` arquivo e remova todo o código MQTT, incluindo o arquivo de cabeçalho `PubSubClient.h` , a declaração da variável `PubSubClient` , os métodos `reconnectMQTTClient` e `createMQTTClient` , e quaisquer chamadas a essas variáveis e métodos. Esse arquivo deve conter apenas o código para se conectar ao Wi-Fi, obter a umidade do solo e criar um documento JSON com ela.

1. Adicione as seguintes `#include` diretivas ao início do `main.cpp` arquivo para incluir arquivos de cabeçalho das bibliotecas do IoT Hub e para ajustar a hora:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Adicione a seguinte chamada ao final da função `setup` para ajustar a hora atual:

    ```cpp
    initTime();
    ```

1. Adicione a seguinte declaração de variável ao início do arquivo, logo abaixo das diretivas include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Isso declara um `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, um identificador de uma conexão com o IoT Hub.

1. Abaixo disso, adicione o seguinte código:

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

    Isso declara uma função de retorno de chamada que será chamada quando o status da conexão com o IoT Hub mudar, por exemplo, ao conectar ou desconectar. O status é enviado à porta serial.

1. Abaixo disso, adicione uma função para se conectar ao IoT Hub:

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

    Esse código inicializa o código da biblioteca do IoT Hub e, em seguida, cria uma conexão usando a cadeia de conexão no arquivo de cabeçalho `config.h` . Essa conexão usa MQTT. Se a conexão falhar, isso será enviado à porta serial; se você vir essa mensagem na saída, verifique a cadeia de conexão. Por fim, a função de retorno de chamada do status da conexão é configurada.

1. Chame essa função na função `setup` abaixo da chamada a `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Assim como acontece com o cliente MQTT, esse código é executado em uma única thread e, por isso, precisa de tempo para processar as mensagens enviadas pelo hub e para o hub. Adicione o seguinte ao início da função `loop` para fazer isso:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Compile e carregue esse código. Você verá a conexão no monitor serial:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Na saída, você verá a hora obtida por NTP, seguida da conexão do cliente do dispositivo. A conexão pode levar alguns segundos, então você poderá ver a umidade do solo na saída enquanto o dispositivo estiver se conectando.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Enviar telemetria

Agora que seu dispositivo está conectado, você pode enviar telemetria ao IoT Hub em vez de ao broker MQTT.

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

    Esse código cria uma mensagem do IoT Hub a partir de uma string passada como parâmetro, envia-a ao hub e, em seguida, libera o objeto da mensagem.

1. Chame esse código na função `loop` , logo após a linha em que a telemetria é enviada à porta serial:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Tratar comandos

Seu dispositivo precisa tratar um comando do código do servidor para controlar o relé. Esse comando é enviado como uma solicitação de método direto.

## Tarefa - tratar uma solicitação de método direto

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

    Esse código define um método de retorno de chamada que a biblioteca do IoT Hub pode chamar quando recebe uma solicitação de método direto. O método solicitado é enviado no parâmetro `method_name` . Essa função imprime o método chamado na porta serial e, em seguida, liga ou desliga o relé, dependendo do nome do método.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Adicione o seguinte código ao final da função `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    As solicitações de método direto precisam de uma resposta, composta por duas partes: uma resposta em texto e um código de retorno. Esse código criará um resultado como o seguinte documento JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Em seguida, isso é copiado para o parâmetro `response` , e o tamanho dessa resposta é definido no parâmetro `response_size` . Esse código então retorna `IOTHUB_CLIENT_OK` para indicar que o método foi tratado corretamente.

1. Conecte a função de retorno de chamada adicionando o seguinte ao final da função `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. A função `loop` chamará a função `IoTHubDeviceClient_LL_DoWork` para processar eventos enviados pelo IoT Hub. Ela só é chamada a cada 10 segundos devido ao `delay`, o que significa que os métodos diretos só são processados a cada 10 segundos. Para tornar isso mais eficiente, o atraso de 10 segundos pode ser implementado como vários atrasos menores, chamando `IoTHubDeviceClient_LL_DoWork` a cada vez. Para fazer isso, adicione o seguinte código acima da função `loop` :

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

    Esse código repetirá um loop, chamando `IoTHubDeviceClient_LL_DoWork` e aguardando 100 ms a cada vez. Isso será feito quantas vezes forem necessárias para aguardar o período especificado no parâmetro  `delay_time` . Isso significa que o dispositivo aguardará no máximo 100 ms para processar solicitações de método direto.

1. Na função `loop` , remova a chamada a `IoTHubDeviceClient_LL_DoWork`e substitua a chamada a `delay(10000)` pelo seguinte, para chamar essa nova função:

    ```cpp
    work_delay(10000);
    ```

> 💁 Você pode encontrar esse código na pasta [de código/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Seu programa do sensor de umidade do solo está conectado ao IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->