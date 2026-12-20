# Controlar um relé - Raspberry Pi

Nesta parte da lição, você adicionará um relé ao Raspberry Pi, além do sensor de umidade do solo, e o controlará com base no nível de umidade do solo.

## Hardware

O Raspberry Pi precisa de um relé.

O relé que você usará é um [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), um relé normalmente aberto (o que significa que o circuito de saída fica aberto, ou desconectado, quando nenhum sinal é enviado ao relé) que pode suportar circuitos de saída de até 250 V e 10 A.

Este é um atuador digital, então ele se conecta a um pino digital do Grove Base Hat.

### Conectar o relé

O relé Grove pode ser conectado ao Raspberry Pi.

#### Tarefa

Conecte o relé.

![Um relé Grove](../../../../../translated_images/pt-BR/grove-relay.d426958ca210fbd0.webp)

1. Insira uma extremidade de um cabo Grove no conector do relé. Ele só encaixa em uma orientação.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao conector digital identificado como **D5** no Grove Base Hat conectado ao Pi. Esse conector é o segundo a partir da esquerda, na fileira de conectores ao lado dos pinos GPIO. Deixe o sensor de umidade do solo conectado ao conector **A0** .

![O relé Grove conectado ao conector D5, e o sensor de umidade do solo conectado ao conector A0](../../../../../translated_images/pt-BR/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Insira o sensor de umidade do solo na terra, caso ainda não tenha feito isso na lição anterior.

## Programar o relé

Agora, o Raspberry Pi pode ser programado para usar o relé conectado.

### Tarefa

Programe o dispositivo.

1. Ligue o Pi e aguarde a inicialização

1. Abra o `soil-moisture-sensor` projeto da lição anterior no VS Code, caso ainda não esteja aberto. Você adicionará código a esse projeto.

1. Adicione o seguinte código ao `app.py` arquivo, abaixo das importações existentes:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Esta instrução importa o `GroveRelay` das bibliotecas Python do Grove para interagir com o relé Grove.

1. Adicione o seguinte código abaixo da declaração da classe `ADC` para criar uma instância de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Isso cria um relé usando o pino **D5**, o pino digital ao qual você conectou o relé.

1. Para testar se o relé está funcionando, adicione o seguinte ao `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    O código liga o relé, aguarda 0,5 segundo e, em seguida, desliga o relé.

1. Execute o aplicativo Python. O relé ligará e desligará a cada 10 segundos, com um intervalo de meio segundo entre ligar e desligar. Você ouvirá o clique do relé ao ligar e depois ao desligar. Um LED na placa Grove acenderá quando o relé estiver ligado e apagará quando ele estiver desligado.

    ![O relé ligando e desligando](../../../../../images/relay-turn-on-off.gif)

## Controlar o relé com a umidade do solo

Agora que o relé está funcionando, ele pode ser controlado em resposta às leituras de umidade do solo.

### Tarefa

Controle o relé.

1. Exclua as 3 linhas de código que você adicionou para testar o relé. Substitua-as pelo seguinte código:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Este código verifica o nível de umidade do solo usando o sensor de umidade do solo. Se o valor for maior que 450, ele liga o relé e o desliga quando o valor fica abaixo de 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Execute o aplicativo Python. Você verá o relé ligar ou desligar dependendo do nível de umidade do solo. Faça um teste com terra seca e depois adicione água.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Você pode encontrar este código na pasta [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Seu programa para controlar um relé com o sensor de umidade do solo foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->