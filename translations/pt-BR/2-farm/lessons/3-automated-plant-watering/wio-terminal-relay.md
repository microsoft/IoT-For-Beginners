# Controlar um relé - Wio Terminal

Nesta parte da lição, você adicionará um relé ao Wio Terminal, além do sensor de umidade do solo, e o controlará com base no nível de umidade do solo.

## Hardware

O Wio Terminal precisa de um relé.

O relé que você usará é um [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), um relé normalmente aberto (o que significa que o circuito de saída fica aberto, ou desconectado, quando nenhum sinal é enviado ao relé) que pode suportar circuitos de saída de até 250 V e 10 A.

Este é um atuador digital, então se conecta aos pinos digitais do Wio Terminal. A porta analógica/digital combinada já está em uso pelo sensor de umidade do solo, então ele se conecta à outra porta, que é uma porta I<sub>2</sub>C e digital.

### Conectar o relé

O relé Grove pode ser conectado à porta digital do Wio Terminal.

#### Tarefa

Conecte o relé.

![Um relé Grove](../../../../../translated_images/pt-BR/grove-relay.d426958ca210fbd0.webp)

1. Insira uma extremidade de um cabo Grove no conector do relé. Ele só pode ser inserido em uma orientação.

1. Com o Wio Terminal desconectado do computador ou de outra fonte de alimentação, conecte a outra extremidade do cabo Grove ao conector Grove do lado esquerdo do Wio Terminal, olhando para a tela. Deixe o sensor de umidade do solo conectado ao conector do lado direito.

![O relé Grove conectado ao conector do lado esquerdo, e o sensor de umidade do solo conectado ao conector do lado direito](../../../../../translated_images/pt-BR/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Insira o sensor de umidade do solo na terra, caso ainda não tenha feito isso na lição anterior.

## Programar o relé

Agora, o Wio Terminal pode ser programado para usar o relé conectado.

### Tarefa

Programe o dispositivo.

1. Abra o `soil-moisture-sensor` projeto da lição anterior no VS Code, caso ainda não esteja aberto. Você adicionará código a esse projeto.

2. Não há uma biblioteca para esse atuador: ele é um atuador digital controlado por um sinal alto ou baixo. Para ligá-lo, envie um sinal alto ao pino (3,3 V), para desligá-lo, envie um sinal baixo (0 V). Você pode fazer isso usando a função integrada do Arduino. Comece adicionando o seguinte ao final da [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) função. Comece adicionando o seguinte ao final da `setup` função para configurar a porta I<sub>2</sub>C/digital como um pino de saída para enviar uma tensão ao relé:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` é o número da porta I combinada<sub>2</sub>C/digital.

1. Para testar se o relé está funcionando, adicione o seguinte à `loop` função, abaixo do último `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    O código grava um sinal alto no pino ao qual o relé está conectado para ligá-lo, aguarda 500 ms (meio segundo), e então grava um sinal baixo para desligar o relé.

1. Compile e carregue o código no Wio Terminal.

1. Depois de carregado, o relé ligará e desligará a cada 10 segundos, com um intervalo de meio segundo entre ligar e desligar. Você ouvirá o relé clicar ao ligar e depois ao desligar. Um LED na placa Grove acenderá quando o relé estiver ligado e apagará quando ele estiver desligado.

    ![O relé ligando e desligando](../../../../../images/relay-turn-on-off.gif)

## Controlar o relé com a umidade do solo

Agora que o relé está funcionando, ele pode ser controlado em resposta às leituras de umidade do solo.

### Tarefa

Controle o relé.

1. Exclua as 3 linhas de código adicionadas para testar o relé. Substitua-as pelo código a seguir:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Este código verifica o nível de umidade do solo medido pelo sensor de umidade do solo. Se estiver acima de 450, ele liga o relé e o desliga quando o nível fica abaixo de 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Compile e carregue o código no Wio Terminal.

1. Monitore o dispositivo pelo monitor serial. Você verá o relé ligar ou desligar dependendo do nível de umidade do solo. Experimente em solo seco e depois adicione água.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Você pode encontrar este código na pasta [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Seu programa para controlar um relé com o sensor de umidade do solo foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->