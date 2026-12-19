# Detetar proximidade - Hardware IoT virtual

Nesta parte da lição, vai adicionar um sensor de proximidade ao seu dispositivo IoT virtual e ler a distância medida por ele.

## Hardware

O dispositivo IoT virtual vai utilizar um sensor de distância simulado.

Num dispositivo IoT físico, utilizaria um sensor com um módulo de medição de distância a laser para detetar a distância.

### Adicionar o sensor de distância ao CounterFit

Para utilizar um sensor de distância virtual, tem de adicionar um à aplicação CounterFit

#### Tarefa - adicionar o sensor de distância ao CounterFit

Adicione o sensor de distância à aplicação CounterFit.

1. Abra o `fruit-quality-detector` código no VS Code e certifique-se de que o ambiente virtual está ativado.

1. Instale um pacote Pip adicional para instalar um shim do CounterFit que possa comunicar com sensores de distância, simulando o [pacote Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), um pacote Python que interage com [um sensor de distância de tempo de voo VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Certifique-se de que o instala a partir de um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Certifique-se de que a aplicação Web CounterFit está em execução

1. Crie um sensor de distância:

    1. Na caixa *Criar sensor* do painel *Sensores* , abra a lista pendente da caixa *Tipo de sensor* e selecione *Distância*.

    1. Deixe as *Unidades* como estão `Millimeter`

    1. Este sensor é um sensor I<sup>2</sup>C; por isso, defina o endereço como `0x29`. Se utilizasse um sensor VL53L0X físico, este endereço estaria definido de forma fixa.

    1. Selecione o botão **Adicionar** para criar o sensor de distância

    ![As definições do sensor de distância](../../../../../translated_images/pt-PT/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    O sensor de distância será criado e aparecerá na lista de sensores.

    ![O sensor de distância criado](../../../../../translated_images/pt-PT/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programar o sensor de distância

O dispositivo IoT virtual pode agora ser programado para utilizar o sensor de distância simulado.

### Tarefa - programar o sensor de tempo de voo

1. Crie um novo ficheiro no `fruit-quality-detector` com o nome `distance-sensor.py`.

    > 💁 Uma forma simples de simular vários dispositivos IoT é utilizar um ficheiro Python diferente para cada um e executá-los ao mesmo tempo.

1. Inicie uma ligação ao CounterFit com o seguinte código:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código abaixo deste:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Isto importa o shim da biblioteca do sensor para o sensor de tempo de voo VL53L0X.

1. Abaixo deste, adicione o seguinte código para aceder ao sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Este código declara um sensor de distância e, em seguida, inicia-o.

1. Por fim, adicione um ciclo infinito para ler as distâncias:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Este código aguarda até que haja um valor pronto a ser lido pelo sensor e, em seguida, apresenta-o na consola.

1. Execute este código.

    > 💁 Não se esqueça de que este ficheiro se chama `distance-sensor.py`! Certifique-se de que o executa com Python, e não com `app.py`.

1. As medições de distância aparecerão na consola. Altere o valor no CounterFit para ver este valor mudar ou utilize valores aleatórios.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Pode encontrar este código na [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) pasta.

😀 O seu programa de sensor de proximidade foi bem-sucedido!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->