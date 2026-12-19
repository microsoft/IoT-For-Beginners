# Use o certificado X.509 no código do dispositivo - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você conectará seu dispositivo IoT virtual ou Raspberry Pi ao IoT Hub usando o certificado X.509.

## Conecte seu dispositivo ao IoT Hub

A próxima etapa é conectar seu dispositivo ao IoT Hub usando os certificados X.509.

### Tarefa - conectar ao IoT Hub

1. Copie os arquivos de chave e certificado para a pasta que contém o código do dispositivo IoT. Se estiver usando um Raspberry Pi pelo VS Code Remote SSH e tiver criado as chaves no PC ou Mac, você poderá arrastar e soltar os arquivos no explorador do VS Code para copiá-los.

1. Abra o `app.py` arquivo

1. Para se conectar usando um certificado X.509, você precisará do nome do host do IoT Hub e do certificado X.509. Comece criando uma variável que contenha o nome do host, adicionando o código a seguir antes da criação do cliente do dispositivo:

    ```python
    host_name = "<host_name>"
    ```

    Substitua `<host_name>` pelo nome do host do IoT Hub. Você pode obtê-lo na seção `HostName` na `connection_string`. Ele será o nome do seu IoT Hub, seguido de `.azure-devices.net`

1. Abaixo disso, declare uma variável com o ID do dispositivo:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Você precisará de uma instância da classe `X509` que contém os arquivos X.509. Adicione `X509` à lista de classes importadas do `azure.iot.device` módulo:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Crie uma instância da classe `X509` usando seus arquivos de certificado e chave, adicionando este código abaixo da declaração `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Isso criará a classe `X509` usando os arquivos `soil-moisture-sensor-x509-cert.pem` e `soil-moisture-sensor-x509-key.pem` criados anteriormente.

1. Substitua a linha de código que cria o `device_client` a partir de uma cadeia de conexão pelo seguinte:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Isso fará a conexão usando o certificado X.509 em vez de uma cadeia de conexão.
    
1. Exclua a linha com a variável `connection_string` .

1. Execute seu código. Monitore as mensagens enviadas ao IoT Hub e envie solicitações de método direto como antes. Você verá o dispositivo se conectando e enviando leituras de umidade do solo, além de receber solicitações de método direto.

> 💁 Você encontra este código na pasta [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) ou [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Seu programa do sensor de umidade do solo está conectado ao IoT Hub usando um certificado X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->