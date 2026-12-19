# Detectar proximidade - Hardware de IoT virtual

Nesta parte da lição, você adicionará um sensor de proximidade ao seu dispositivo de IoT virtual e lerá a distância medida por ele.

## Hardware

O dispositivo de IoT virtual usará um sensor de distância simulado.

Em um dispositivo de IoT físico, você usaria um sensor com um módulo de medição a laser para detectar a distância.

### Adicionar o sensor de distância ao CounterFit

Para usar um sensor de distância virtual, você precisa adicionar um ao aplicativo CounterFit

#### Tarefa - adicionar o sensor de distância ao CounterFit

Adicione o sensor de distância ao aplicativo CounterFit.

1. Abra o `fruit-quality-detector` código no VS Code e verifique se o ambiente virtual está ativado.

1. Instale um pacote Pip adicional para instalar um shim do CounterFit que possa se comunicar com sensores de distância simulando o [pacote Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), um pacote Python que interage com [um sensor de distância de tempo de voo VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Certifique-se de instalá-lo em um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Verifique se o aplicativo Web CounterFit está em execução

1. Crie um sensor de distância:

    1. Na *caixa Criar sensor* no painel *Sensores* , abra a lista suspensa da caixa *Tipo de sensor* e selecione *Distância*.

    1. Deixe as *Unidades* como `Millimeter`

    1. Este sensor é um sensor I<sup>2</sup>C, então defina o endereço como `0x29`. Se você usasse um sensor VL53L0X físico, esse endereço seria fixo.

    1. Selecione o botão **Adicionar** para criar o sensor de distância

    ![As configurações do sensor de distância](../../../../../translated_images/pt-BR/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    O sensor de distância será criado e aparecerá na lista de sensores.

    ![O sensor de distância criado](../../../../../translated_images/pt-BR/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programar o sensor de distância

Agora, o dispositivo de IoT virtual pode ser programado para usar o sensor de distância simulado.

### Tarefa - programar o sensor de tempo de voo

1. Crie um novo arquivo no `fruit-quality-detector` projeto chamado `distance-sensor.py`.

    > 💁 Uma maneira fácil de simular vários dispositivos de IoT é usar um arquivo Python diferente para cada um e executá-los ao mesmo tempo.

1. Inicie uma conexão com o CounterFit usando o seguinte código:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o código a seguir abaixo deste:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Isso importa o shim da biblioteca do sensor para o sensor de tempo de voo VL53L0X.

1. Abaixo disso, adicione o código a seguir para acessar o sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Este código declara um sensor de distância e, em seguida, inicia o sensor.

1. Por fim, adicione um loop infinito para ler as distâncias:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Este código aguarda um valor ficar disponível para leitura no sensor e, em seguida, o imprime no console.

1. Execute este código.

    > 💁 Não se esqueça de que este arquivo se chama `distance-sensor.py`! Certifique-se de executá-lo com Python, não com `app.py`.

1. Você verá as medições de distância aparecerem no console. Altere o valor no CounterFit para ver essa medição mudar ou use valores aleatórios.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Você pode encontrar este código na pasta [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 O programa do sensor de proximidade funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->