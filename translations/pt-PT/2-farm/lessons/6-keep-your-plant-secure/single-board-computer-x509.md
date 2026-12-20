# Utilizar o certificado X.509 no código do dispositivo - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, irá ligar o seu dispositivo IoT virtual ou Raspberry Pi ao IoT Hub utilizando o certificado X.509.

## Ligar o dispositivo ao IoT Hub

O passo seguinte é ligar o dispositivo ao IoT Hub utilizando os certificados X.509.

### Tarefa - ligar ao IoT Hub

1. Copie os ficheiros de chave e certificado para a pasta que contém o código do dispositivo IoT. Se estiver a utilizar um Raspberry Pi através do VS Code Remote SSH e tiver criado as chaves no seu PC ou Mac, pode arrastar e largar os ficheiros no explorador do VS Code para os copiar.

1. Abra o `app.py` ficheiro

1. Para estabelecer ligação utilizando um certificado X.509, precisa do nome do anfitrião do IoT Hub e do certificado X.509. Comece por criar uma variável que contenha o nome do anfitrião, adicionando o seguinte código antes de criar o cliente do dispositivo:

    ```python
    host_name = "<host_name>"
    ```

    Substitua `<host_name>` pelo nome do anfitrião do seu IoT Hub. Pode obtê-lo na secção `HostName` da secção `connection_string`. Será o nome do seu IoT Hub, terminado em `.azure-devices.net`

1. Abaixo, declare uma variável com o ID do dispositivo:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Vai precisar de uma instância da `X509` classe que contém os ficheiros X.509. Adicione `X509` à lista de classes importadas do módulo `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Crie uma instância da classe `X509` utilizando os ficheiros de certificado e chave, adicionando este código abaixo da declaração `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Isto irá criar a classe `X509` utilizando os ficheiros `soil-moisture-sensor-x509-cert.pem` e `soil-moisture-sensor-x509-key.pem` criados anteriormente.

1. Substitua a linha de código que cria o `device_client` a partir de uma cadeia de ligação, pelo seguinte:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Isto irá estabelecer a ligação utilizando o certificado X.509 em vez de uma cadeia de ligação.
    
1. Elimine a linha com a variável `connection_string` .

1. Execute o código. Monitorize as mensagens enviadas para o IoT Hub e envie pedidos de métodos diretos como anteriormente. Verá o dispositivo a ligar-se e a enviar leituras de humidade do solo, bem como a receber pedidos de métodos diretos.

> 💁 Pode encontrar este código em [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) ou [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) pasta.

😀 O programa do sensor de humidade do solo está ligado ao IoT Hub utilizando um certificado X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->