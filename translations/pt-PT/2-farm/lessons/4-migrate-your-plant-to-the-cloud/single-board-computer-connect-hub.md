# Ligue o seu dispositivo IoT à nuvem - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, vai ligar o seu dispositivo IoT virtual ou Raspberry Pi ao IoT Hub, para enviar telemetria e receber comandos.

## Ligue o seu dispositivo ao IoT Hub

O passo seguinte é ligar o seu dispositivo ao IoT Hub.

### Tarefa - ligar ao IoT Hub

1. Abra a `soil-moisture-sensor` pasta no VS Code. Certifique-se de que o ambiente virtual está em execução no terminal, se estiver a usar um dispositivo IoT virtual.

1. Instale alguns pacotes Pip adicionais:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` é uma biblioteca para comunicar com o seu IoT Hub.

1. Adicione as seguintes instruções de importação ao início do `app.py` ficheiro, abaixo das importações existentes:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Este código importa o SDK para comunicar com o seu IoT Hub.

1. Remova a `import paho.mqtt.client as mqtt` linha, uma vez que esta biblioteca já não é necessária. Remova todo o código MQTT, incluindo os nomes dos tópicos, todo o código que utiliza `mqtt_client` e o `handle_command`. Mantenha o `while True:` ciclo, basta eliminar a `mqtt_client.publish` linha deste ciclo.

1. Adicione o seguinte código abaixo das instruções de importação:

    ```python
    connection_string = "<connection string>"
    ```

    Substitua `<connection string>` pela cadeia de ligação que obteve anteriormente nesta lição para o dispositivo.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Abaixo deste código, adicione o seguinte para criar um objeto cliente do dispositivo que possa comunicar com o IoT Hub e estabelecer a ligação:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Execute este código. O dispositivo vai ligar-se.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Enviar telemetria

Agora que o dispositivo está ligado, pode enviar telemetria para o IoT Hub em vez de para o broker MQTT.

### Tarefa - enviar telemetria

1. Adicione o seguinte código dentro do `while True` ciclo, imediatamente antes da pausa:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Este código cria um `Message` do IoT Hub que contém a leitura da humidade do solo como uma cadeia JSON e, em seguida, envia-o para o IoT Hub como uma mensagem do dispositivo para a nuvem.

## Processar comandos

O dispositivo tem de processar um comando do código do servidor para controlar o relé. Este comando é enviado como um pedido de método direto.

## Tarefa - processar um pedido de método direto

1. Adicione o seguinte código antes do `while True` ciclo:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Isto define um método, `handle_method_request`, que será chamado quando o IoT Hub invocar um método direto. Cada método direto tem um nome, e este código espera um método chamado `relay_on` para ligar o relé, e `relay_off` para desligar o relé.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Os métodos diretos exigem uma resposta para informar o código que os invoca de que foram processados. Adicione o seguinte código no final da função `handle_method_request` para criar uma resposta ao pedido:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Este código envia uma resposta ao pedido de método direto com o código de estado HTTP 200 e envia-a de volta para o IoT Hub.

1. Adicione o seguinte código abaixo desta definição de função:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Este código indica ao cliente do IoT Hub que deve chamar a função `handle_method_request` quando for invocado um método direto.

> 💁 Pode encontrar este código na [pasta de código/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ou na pasta de [código/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 O programa do sensor de humidade do solo está ligado ao seu IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->