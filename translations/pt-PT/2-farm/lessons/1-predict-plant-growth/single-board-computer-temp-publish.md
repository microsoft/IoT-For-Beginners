# Publicar a temperatura - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, irá publicar os valores de temperatura detetados pelo Raspberry Pi ou pelo dispositivo IoT virtual através de MQTT, para que possam ser utilizados mais tarde no cálculo de GDD.

## Publicar a temperatura

Depois de a temperatura ser lida, pode ser publicada através de MQTT para algum código de «servidor» que irá ler os valores e armazená-los, prontos a serem utilizados no cálculo de GDD.

### Tarefa - publicar a temperatura

Programe o dispositivo para publicar os dados da temperatura.

1. Abra o `temperature-sensor` projeto da aplicação, se ainda não estiver aberto

1. Repita os passos que seguiu na lição 4 para estabelecer ligação ao MQTT e enviar telemetria. Irá utilizar o mesmo broker público Mosquitto.

    Os passos são os seguintes:

    - Adicione o pacote pip de MQTT
    - Adicione o código para estabelecer ligação ao broker MQTT
    - Adicione o código para publicar telemetria

    > ⚠️ Se necessário, consulte as [instruções para estabelecer ligação ao MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) e as [instruções para enviar telemetria](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) da lição 4.

1. Certifique-se de que o `client_name` reflete o nome deste projeto:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Quanto à telemetria, em vez de enviar um valor de luz, envie o valor da temperatura lido pelo sensor DHT numa propriedade do documento JSON chamada `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Não é necessário ler o valor da temperatura com muita frequência — não irá mudar muito num curto período de tempo. Por isso, defina o `time.sleep` para 10 minutos:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 A função `sleep` recebe o tempo em segundos, por isso, para facilitar a leitura do valor, este é passado como resultado de um cálculo. Há 60 s num minuto, por isso, 10 x (60 s num minuto) corresponde a um atraso de 10 minutos.

1. Execute o código da mesma forma que executou o código da parte anterior da tarefa. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que a aplicação CounterFit está em execução e de que os sensores de humidade e temperatura foram criados nos pinos corretos.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Pode encontrar este código na pasta [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) ou na pasta [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Publicou com êxito a temperatura como telemetria a partir do seu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->