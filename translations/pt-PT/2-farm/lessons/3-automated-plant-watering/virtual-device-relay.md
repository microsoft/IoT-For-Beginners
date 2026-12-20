# Controlar um relé - Hardware IoT virtual

Nesta parte da aula, vai adicionar um relé ao seu dispositivo IoT virtual, além do sensor de humidade do solo, e controlá-lo com base no nível de humidade do solo.

## Hardware virtual

O dispositivo IoT virtual usará um relé Grove simulado. Assim, este laboratório funciona da mesma forma que com um Raspberry Pi e um relé Grove físico.

Num dispositivo IoT físico, o relé seria normalmente aberto (o que significa que o circuito de saída está aberto, ou desligado, quando não é enviado nenhum sinal para o relé). Um relé deste tipo pode suportar circuitos de saída até 250 V e 10 A.

### Adicionar o relé ao CounterFit

Para usar um relé virtual, tem de o adicionar à aplicação CounterFit

#### Tarefa

Adicione o relé à aplicação CounterFit.

1. Abra o `soil-moisture-sensor` projeto da aula anterior no VS Code, caso ainda não esteja aberto. Vai adicionar conteúdo a este projeto.

1. Certifique-se de que a aplicação Web CounterFit está em execução

1. Crie um relé:

    1. Na caixa *Criar atuador* do painel *Atuadores* , abra o menu pendente da caixa *Tipo de atuador* e selecione *Relé*.

    1. Defina o *Pino* como *5*

    1. Selecione o botão **Adicionar** para criar o relé no pino 5

    ![As definições do relé](../../../../../translated_images/pt-PT/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    O relé será criado e aparecerá na lista de atuadores.

    ![O relé criado](../../../../../translated_images/pt-PT/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programar o relé

A aplicação do sensor de humidade do solo pode agora ser programada para utilizar o relé virtual.

### Tarefa

Programe o dispositivo virtual.

1. Abra o `soil-moisture-sensor` projeto da aula anterior no VS Code, caso ainda não esteja aberto. Vai adicionar conteúdo a este projeto.

1. Adicione o seguinte código ao `app.py` ficheiro, abaixo das importações existentes:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Esta instrução importa o `GroveRelay` das bibliotecas de compatibilidade Python Grove para interagir com o relé Grove virtual.

1. Adicione o seguinte código abaixo da declaração da `ADC` classe para criar uma instância de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Isto cria um relé usando o pino **5**, , o pino ao qual ligou o relé.

1. Para testar se o relé está a funcionar, adicione o seguinte ao `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    O código liga o relé, aguarda 0,5 segundos e, em seguida, desliga-o.

1. Execute a aplicação Python. O relé liga-se e desliga-se a cada 10 segundos, com um intervalo de meio segundo entre ligar e desligar. Na aplicação CounterFit, verá o relé virtual fechar-se e abrir-se à medida que é ligado e desligado.

    ![O relé virtual a ligar-se e a desligar-se](../../../../../images/virtual-relay-turn-on-off.gif)

## Controlar o relé com base na humidade do solo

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

    Este código verifica o nível de humidade do solo medido pelo sensor. Se for superior a 450, liga o relé; se descer abaixo de 450, desliga-o.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Execute a aplicação Python. Verá o relé ligar-se ou desligar-se consoante os níveis de humidade do solo. Altere a *Valor* ou as definições de *Aleatório* do sensor de humidade do solo para ver o valor mudar.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Pode encontrar este código na pasta [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 O seu programa que controla um relé com o sensor virtual de humidade do solo foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->