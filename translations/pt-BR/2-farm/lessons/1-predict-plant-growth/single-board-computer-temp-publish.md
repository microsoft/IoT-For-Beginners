# Publicar temperatura - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você publicará os valores de temperatura detectados pelo Raspberry Pi ou pelo dispositivo IoT virtual via MQTT, para que possam ser usados posteriormente no cálculo de GDD.

## Publicar a temperatura

Depois que a temperatura for lida, ela poderá ser publicada via MQTT para algum código de “servidor” que lerá os valores e os armazenará para uso no cálculo de GDD.

### Tarefa - publicar a temperatura

Programe o dispositivo para publicar os dados de temperatura.

1. Abra o `temperature-sensor` projeto do app, se ainda não estiver aberto

1. Repita as etapas da lição 4 para se conectar ao MQTT e enviar telemetria. Você usará o mesmo broker público do Mosquitto.

    As etapas são:

    - Adicione o pacote pip do MQTT
    - Adicione o código para se conectar ao broker MQTT
    - Adicione o código para publicar telemetria

    > ⚠️ Se necessário, consulte as [instruções para se conectar ao MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) e as [instruções para enviar telemetria](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) da lição 4.

1. Confira se o `client_name` corresponde ao nome deste projeto:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Para a telemetria, em vez de enviar um valor de luz, envie o valor de temperatura lido pelo sensor DHT em uma propriedade do documento JSON chamada `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Não é necessário ler o valor da temperatura com muita frequência: ele não mudará muito em um curto período de tempo. Portanto, defina o `time.sleep` para 10 minutos:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 A `sleep` função recebe o tempo em segundos. Para facilitar a leitura do valor, ele é passado como resultado de um cálculo. São 60 s em um minuto, então 10 x (60 s em um minuto) resulta em um intervalo de 10 minutos.

1. Execute o código da mesma forma que executou o código da parte anterior da tarefa. Se estiver usando um dispositivo IoT virtual, verifique se o app CounterFit está em execução e se os sensores de umidade e temperatura foram criados nos pinos corretos.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Você pode encontrar esse código na pasta [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) ou na pasta [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Você publicou a temperatura com sucesso como telemetria do seu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->