# Detetar proximidade - Raspberry Pi

Nesta parte da lição, vais adicionar um sensor de proximidade ao teu Raspberry Pi e ler a distância medida por ele.

## Hardware

O Raspberry Pi precisa de um sensor de proximidade.

O sensor que vais utilizar é um [sensor de distância Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Este sensor utiliza um módulo de medição a laser para detetar distâncias. Tem um alcance de 10 mm a 2000 mm (1 cm - 2 m), e comunica valores dentro desse intervalo com bastante precisão. Para distâncias superiores a 1000 mm, comunica o valor de 8109 mm.

O telémetro laser encontra-se na parte de trás do sensor, no lado oposto à tomada Grove.

Este é um sensor I<sup>2</sup>C.

### Ligar o sensor de tempo de voo

O sensor de tempo de voo Grove pode ser ligado ao Raspberry Pi.

#### Tarefa - ligar o sensor de tempo de voo

Liga o sensor de tempo de voo.

![Um sensor de tempo de voo Grove](../../../../../translated_images/pt-PT/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Insere uma extremidade de um cabo Grove na tomada do sensor de tempo de voo. Só encaixa num sentido.

1. Com o Raspberry Pi desligado, liga a outra extremidade do cabo Grove a uma das tomadas I<sup>2</sup>identificadas como **I<sup>2</sup>C** na Grove Base Hat ligada ao Pi. Estas tomadas encontram-se na fila inferior, na extremidade oposta aos pinos GPIO e junto à ranhura para o cabo da câmara.

![O sensor de tempo de voo Grove ligado à tomada I²C](../../../../../translated_images/pt-PT/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programar o sensor de tempo de voo

Agora já podes programar o Raspberry Pi para utilizar o sensor de tempo de voo ligado.

### Tarefa - programar o sensor de tempo de voo

Programa o dispositivo.

1. Liga o Pi e espera que arranque.

1. Abre o ficheiro `fruit-quality-detector` no VS Code, diretamente no Pi ou ligando-te através da extensão Remote SSH.

1. Instala o pacote Pip rpi-vl53l0x, um pacote Python que interage com um sensor de distância de tempo de voo VL53L0X. Instala-o com este comando pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Cria um novo ficheiro neste projeto com o nome `distance-sensor.py`.

    > 💁 Uma forma simples de simular vários dispositivos IoT é criar um ficheiro Python diferente para cada um e executá-los ao mesmo tempo.

1. Adiciona o seguinte código a este ficheiro:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Isto importa a biblioteca Grove de barramento I<sup>2</sup>C e uma biblioteca de sensores para o hardware do sensor principal incorporado no sensor de tempo de voo Grove.

1. Abaixo, adiciona o seguinte código para aceder ao sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Este código declara um sensor de distância que utiliza o barramento Grove I<sup>2</sup>C e, em seguida, inicia o sensor.

1. Por fim, adiciona um ciclo infinito para ler as distâncias:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Este código espera que haja um valor disponível para leitura no sensor e, em seguida, apresenta-o na consola.

1. Executa este código.

    > 💁 Não te esqueças de que este ficheiro se chama `distance-sensor.py`! Certifica-te de que o executas com Python e não com `app.py`.

1. As medições de distância vão aparecer na consola. Coloca objetos perto do sensor e verás as medições de distância:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    O telémetro encontra-se na parte de trás do sensor, por isso, certifica-te de que utilizas o lado correto para medir a distância.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pt-PT/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Podes encontrar este código na [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) pasta.

😀 O teu programa do sensor de proximidade foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->