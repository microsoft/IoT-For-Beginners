# Controlar um relé - Raspberry Pi

Nesta parte da lição, vai adicionar um relé ao Raspberry Pi, além do sensor de humidade do solo, e controlá-lo com base no nível de humidade do solo.

## Hardware

O Raspberry Pi precisa de um relé.

O relé que vai utilizar é um [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), um relé normalmente aberto (o que significa que o circuito de saída está aberto, ou desligado, quando não é enviado nenhum sinal ao relé) que suporta circuitos de saída até 250 V e 10 A.

Este é um atuador digital, por isso liga-se a um pino digital do Grove Base Hat.

### Ligar o relé

O relé Grove pode ser ligado ao Raspberry Pi.

#### Tarefa

Ligue o relé.

![Um relé Grove](../../../../../translated_images/pt-PT/grove-relay.d426958ca210fbd0.webp)

1. Insira uma extremidade de um cabo Grove na tomada do relé. Só pode ser inserida numa posição.

1. Com o Raspberry Pi desligado, ligue a outra extremidade do cabo Grove à tomada digital identificada com **D5** no Grove Base Hat ligado ao Pi. Esta tomada é a segunda a contar da esquerda, na fila de tomadas junto aos pinos GPIO. Deixe o sensor de humidade do solo ligado à tomada **A0** .

![O relé Grove ligado à tomada D5 e o sensor de humidade do solo ligado à tomada A0](../../../../../translated_images/pt-PT/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Insira o sensor de humidade do solo na terra, se ainda não o tiver feito na lição anterior.

## Programar o relé

Agora pode programar o Raspberry Pi para utilizar o relé ligado.

### Tarefa

Programe o dispositivo.

1. Ligue o Pi e aguarde que arranque

1. Abra o `soil-moisture-sensor` projeto da lição anterior no VS Code, caso ainda não esteja aberto. Vai acrescentar código a este projeto.

1. Adicione o seguinte código ao `app.py` ficheiro, abaixo das importações existentes:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Esta instrução importa o `GroveRelay` das bibliotecas Grove Python para interagir com o relé Grove.

1. Adicione o seguinte código abaixo da declaração da `ADC` classe para criar uma instância de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Isto cria um relé utilizando o pino **D5**, o pino digital ao qual ligou o relé.

1. Para testar se o relé está a funcionar, adicione o seguinte ao `while True:` ciclo:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    O código liga o relé, aguarda 0,5 segundos e, em seguida, desliga-o.

1. Execute a aplicação Python. O relé liga-se e desliga-se a cada 10 segundos, com um intervalo de meio segundo entre ligar e desligar. Vai ouvir o relé a clicar quando liga e quando desliga. Um LED na placa Grove acende-se quando o relé está ligado e apaga-se quando está desligado.

    ![O relé a ligar-se e a desligar-se](../../../../../images/relay-turn-on-off.gif)

## Controlar o relé através da humidade do solo

Agora que o relé está a funcionar, pode ser controlado em resposta às leituras da humidade do solo.

### Tarefa

Controle o relé.

1. Elimine as 3 linhas de código que adicionou para testar o relé. Substitua-as pelo seguinte código:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Este código verifica o nível de humidade do solo através do sensor. Se for superior a 450, liga o relé; quando desce abaixo de 450, desliga-o.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Execute a aplicação Python. O relé liga-se ou desliga-se consoante o nível de humidade do solo. Experimente com terra seca e, em seguida, adicione água.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Pode encontrar este código na pasta [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 O programa em que o sensor de humidade do solo controla um relé foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->