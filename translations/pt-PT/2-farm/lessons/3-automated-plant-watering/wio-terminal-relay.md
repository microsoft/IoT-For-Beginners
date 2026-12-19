# Controlar um relé - Wio Terminal

Nesta parte da aula, vai adicionar um relé ao Wio Terminal, além do sensor de humidade do solo, e controlá-lo com base no nível de humidade do solo.

## Hardware

O Wio Terminal precisa de um relé.

O relé que vai utilizar é um [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), um relé normalmente aberto (o que significa que o circuito de saída está aberto, ou desligado, quando não é enviado nenhum sinal para o relé) que pode suportar circuitos de saída até 250 V e 10 A.

Este é um atuador digital, pelo que se liga aos pinos digitais do Wio Terminal. A porta analógica combinada/digital já está a ser utilizada pelo sensor de humidade do solo, por isso este liga-se à outra porta, que é uma porta combinada I<sub>2</sub>C e digital.

### Ligar o relé

O relé Grove pode ser ligado à porta digital do Wio Terminal.

#### Tarefa

Ligue o relé.

![Um relé Grove](../../../../../translated_images/pt-PT/grove-relay.d426958ca210fbd0.webp)

1. Insira uma extremidade de um cabo Grove na tomada do relé. Só encaixa numa orientação.

1. Com o Wio Terminal desligado do computador ou de outra fonte de alimentação, ligue a outra extremidade do cabo Grove à tomada Grove do lado esquerdo do Wio Terminal, olhando para o ecrã. Deixe o sensor de humidade do solo ligado à tomada do lado direito.

![O relé Grove ligado à tomada do lado esquerdo e o sensor de humidade do solo ligado à tomada do lado direito](../../../../../translated_images/pt-PT/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Insira o sensor de humidade do solo na terra, caso ainda não o tenha feito na aula anterior.

## Programar o relé

Agora, o Wio Terminal pode ser programado para utilizar o relé ligado.

### Tarefa

Programe o dispositivo.

1. Abra o `soil-moisture-sensor` projeto da aula anterior no VS Code, caso ainda não esteja aberto. Vai adicionar código a este projeto.

2. Não existe uma biblioteca para este atuador: é um atuador digital controlado por um sinal alto ou baixo. Para o ligar, envia-se um sinal alto para o pino (3,3 V), e para o desligar envia-se um sinal baixo (0 V). Pode fazê-lo utilizando a função integrada do Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) Comece por adicionar o seguinte ao fim da função `setup` para configurar a porta I<sub>2</sub>C/e digital combinada como um pino de saída, para enviar uma tensão ao relé:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` é o número da porta<sub>2</sub>C/e digital combinada.

1. Para testar se o relé está a funcionar, adicione o seguinte à função `loop` , abaixo da última `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    O código envia um sinal alto para o pino ao qual o relé está ligado, para o ligar, aguarda 500 ms (meio segundo), e depois envia um sinal baixo para desligar o relé.

1. Compile e carregue o código para o Wio Terminal.

1. Depois de carregado, o relé liga-se e desliga-se a cada 10 segundos, com um intervalo de meio segundo entre ligar e desligar. Vai ouvir o relé a clicar quando liga e quando desliga. Um LED na placa Grove acende-se quando o relé está ligado e apaga-se quando está desligado.

    ![O relé a ligar-se e a desligar-se](../../../../../images/relay-turn-on-off.gif)

## Controlar o relé através da humidade do solo

Agora que o relé está a funcionar, pode ser controlado em resposta às leituras da humidade do solo.

### Tarefa

Controle o relé.

1. Elimine as 3 linhas de código que adicionou para testar o relé. Substitua-as pelo seguinte código:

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

    Este código verifica o nível de humidade do solo através do sensor de humidade do solo. Se for superior a 450, liga o relé; desliga-o quando o nível desce abaixo de 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Compile e carregue o código para o Wio Terminal.

1. Monitorize o dispositivo através do monitor série. Verá o relé ligar-se ou desligar-se consoante o nível de humidade do solo. Experimente em terra seca e, em seguida, adicione água.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Pode encontrar este código na pasta [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 O seu programa para controlar um relé com o sensor de humidade do solo foi bem-sucedido!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->