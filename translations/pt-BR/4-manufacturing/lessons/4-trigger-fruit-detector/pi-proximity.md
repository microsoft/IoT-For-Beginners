# Detectar proximidade - Raspberry Pi

Nesta parte da aula, você adicionará um sensor de proximidade ao Raspberry Pi e lerá a distância com ele.

## Hardware

O Raspberry Pi precisa de um sensor de proximidade.

O sensor que você usará é um [sensor de distância Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Esse sensor usa um módulo de medição a laser para detectar distâncias. Ele tem um alcance de 10 mm a 2000 mm (1 cm a 2 m), e informa valores nesse intervalo com bastante precisão, embora distâncias acima de 1000 mm sejam informadas como 8109 mm.

O medidor a laser fica na parte de trás do sensor, no lado oposto ao conector Grove.

Este é um sensor I<sup>2</sup>C.

### Conectar o sensor de tempo de voo

O sensor Grove time of flight pode ser conectado ao Raspberry Pi.

#### Tarefa - conectar o sensor de tempo de voo

Conecte o sensor de tempo de voo.

![Um sensor Grove time of flight](../../../../../translated_images/pt-BR/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Insira uma extremidade de um cabo Grove no conector do sensor de tempo de voo. Ele só encaixa em uma orientação.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove a uma das portas I<sup>2</sup>C identificadas como **I<sup>2</sup>C** na Grove Base Hat conectada ao Pi. Essas portas ficam na fileira de baixo, na extremidade oposta aos pinos GPIO e ao lado do encaixe do cabo da câmera.

![O sensor Grove time of flight conectado à porta I²C](../../../../../translated_images/pt-BR/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programar o sensor de tempo de voo

Agora, o Raspberry Pi pode ser programado para usar o sensor de tempo de voo conectado.

### Tarefa - programar o sensor de tempo de voo

Programe o dispositivo.

1. Ligue o Pi e aguarde a inicialização.

1. Abra o `fruit-quality-detector` código no VS Code, diretamente no Pi ou conectando-se por meio da extensão Remote SSH.

1. Instale o pacote Pip rpi-vl53l0x, um pacote Python que interage com um sensor de distância por tempo de voo VL53L0X. Instale-o usando este comando pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Crie um novo arquivo neste projeto chamado `distance-sensor.py`.

    > 💁 Uma maneira fácil de simular vários dispositivos IoT é fazer isso em arquivos Python diferentes e executá-los ao mesmo tempo.

1. Adicione o seguinte código a este arquivo:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Isso importa a biblioteca de barramento Grove I<sup>2</sup>C e uma biblioteca de sensores para o hardware principal do sensor integrado ao Grove time of flight.

1. Abaixo disso, adicione o seguinte código para acessar o sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Este código declara um sensor de distância usando o barramento Grove I<sup>2</sup>C e, em seguida, inicia o sensor.

1. Por fim, adicione um loop infinito para ler as distâncias:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Este código aguarda até que um valor esteja pronto para ser lido pelo sensor e, em seguida, o imprime no console.

1. Execute este código.

    > 💁 Não se esqueça de que este arquivo se chama `distance-sensor.py`! Execute-o usando Python, não `app.py`.

1. Você verá as medições de distância aparecerem no console. Posicione objetos perto do sensor e você verá a medição da distância:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    O medidor a laser fica na parte de trás do sensor, portanto, use o lado correto ao medir a distância.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pt-BR/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Você pode encontrar este código na pasta [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 O programa do sensor de proximidade foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->