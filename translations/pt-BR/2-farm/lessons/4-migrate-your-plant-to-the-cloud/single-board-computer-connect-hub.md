# Conecte seu dispositivo IoT à nuvem - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você conectará seu dispositivo IoT virtual ou Raspberry Pi ao IoT Hub para enviar telemetria e receber comandos.

## Conecte seu dispositivo ao IoT Hub

A próxima etapa é conectar seu dispositivo ao IoT Hub.

### Tarefa - conectar ao IoT Hub

1. Abra a `soil-moisture-sensor` pasta no VS Code. Se estiver usando um dispositivo IoT virtual, verifique se o ambiente virtual está ativo no terminal.

1. Instale alguns pacotes Pip adicionais:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` é uma biblioteca para se comunicar com o IoT Hub.

1. Adicione as seguintes importações no início do `app.py` arquivo, abaixo das importações existentes:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Este código importa o SDK para se comunicar com o IoT Hub.

1. Remova a `import paho.mqtt.client as mqtt` linha, pois essa biblioteca não é mais necessária. Remova todo o código MQTT, incluindo os nomes dos tópicos, todo o código que usa `mqtt_client` e o `handle_command`. Mantenha o `while True:` loop; basta excluir a `mqtt_client.publish` linha deste loop.

1. Adicione o seguinte código abaixo das instruções de importação:

    ```python
    connection_string = "<connection string>"
    ```

    Substitua `<connection string>` pela cadeia de conexão que você recuperou para o dispositivo anteriormente nesta lição.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Abaixo deste código, adicione o seguinte para criar um objeto de cliente do dispositivo que possa se comunicar com o IoT Hub e conectá-lo:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Execute este código. Você verá seu dispositivo se conectar.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Enviar telemetria

Agora que seu dispositivo está conectado, você pode enviar telemetria ao IoT Hub em vez de ao broker MQTT.

### Tarefa - enviar telemetria

1. Adicione o seguinte código dentro do `while True` loop, logo antes do sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Este código cria uma mensagem IoT Hub `Message` contendo a leitura da umidade do solo como uma string JSON e, em seguida, envia essa mensagem ao IoT Hub como uma mensagem do dispositivo para a nuvem.

## Tratar comandos

Seu dispositivo precisa tratar um comando do código do servidor para controlar o relé. Isso é enviado como uma solicitação de método direto.

## Tarefa - tratar uma solicitação de método direto

1. Adicione o seguinte código antes do `while True` loop:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Isso define um método, `handle_method_request`, que será chamado quando o IoT Hub invocar um método direto. Cada método direto tem um nome, e este código espera um método chamado `relay_on` para ligar o relé e `relay_off` para desligar o relé.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Os métodos diretos exigem uma resposta para informar ao código chamador que foram tratados. Adicione o seguinte código ao final da função `handle_method_request` para criar uma resposta à solicitação:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Este código envia uma resposta à solicitação de método direto com o código de status HTTP 200 e a envia de volta ao IoT Hub.

1. Adicione o seguinte código abaixo desta definição de função:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Este código instrui o cliente do IoT Hub a chamar a função `handle_method_request` quando um método direto for invocado.

> 💁 Você pode encontrar este código na [pasta de código/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ou na [pasta de código/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Seu programa do sensor de umidade do solo está conectado ao IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->