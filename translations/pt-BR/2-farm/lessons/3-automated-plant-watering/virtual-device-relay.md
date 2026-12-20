# Controlar um relé — Hardware IoT virtual

Nesta parte da lição, você adicionará um relé ao seu dispositivo IoT virtual, além do sensor de umidade do solo, e o controlará com base no nível de umidade do solo.

## Hardware virtual

O dispositivo IoT virtual usará um relé Grove simulado. Assim, este laboratório será igual ao uso de um Raspberry Pi com um relé Grove físico.

Em um dispositivo IoT físico, o relé seria normalmente aberto (ou seja, o circuito de saída fica aberto ou desconectado quando nenhum sinal é enviado ao relé). Um relé como esse pode suportar circuitos de saída de até 250 V e 10 A.

### Adicionar o relé ao CounterFit

Para usar um relé virtual, você precisa adicioná-lo ao aplicativo CounterFit

#### Tarefa

Adicione o relé ao aplicativo CounterFit.

1. Abra o `soil-moisture-sensor` projeto da lição anterior no VS Code, se ele ainda não estiver aberto. Você adicionará conteúdo a esse projeto.

1. Verifique se o aplicativo Web CounterFit está em execução

1. Crie um relé:

    1. Na caixa *Criar atuador* no painel *Atuadores* , abra a lista suspensa da caixa *Tipo de atuador* e selecione *Relé*.

    1. Defina o *Pino* como *5*

    1. Selecione o botão **Adicionar** para criar o relé no pino 5

    ![As configurações do relé](../../../../../translated_images/pt-BR/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    O relé será criado e aparecerá na lista de atuadores.

    ![O relé criado](../../../../../translated_images/pt-BR/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programar o relé

Agora, o aplicativo do sensor de umidade do solo pode ser programado para usar o relé virtual.

### Tarefa

Programe o dispositivo virtual.

1. Abra o `soil-moisture-sensor` projeto da lição anterior no VS Code, se ele ainda não estiver aberto. Você adicionará conteúdo a esse projeto.

1. Adicione o código a seguir ao arquivo `app.py` abaixo das importações existentes:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Esta instrução importa o `GroveRelay` das bibliotecas de compatibilidade com Grove para Python, para interagir com o relé Grove virtual.

1. Adicione o código a seguir abaixo da declaração da `ADC` classe para criar uma instância de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Isso cria um relé usando o pino **5**, , aquele ao qual você conectou o relé.

1. Para testar se o relé está funcionando, adicione o código a seguir ao `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    O código liga o relé, aguarda 0,5 segundo e, em seguida, desliga o relé.

1. Execute o aplicativo Python. O relé ligará e desligará a cada 10 segundos, com um intervalo de meio segundo entre ligar e desligar. Você verá o relé virtual no aplicativo CounterFit fechar e abrir quando ele for ligado e desligado.

    ![O relé virtual ligando e desligando](../../../../../images/virtual-relay-turn-on-off.gif)

## Controlar o relé com base na umidade do solo

Agora que o relé está funcionando, ele pode ser controlado em resposta às leituras de umidade do solo.

### Tarefa

Controle o relé.

1. Exclua as 3 linhas de código que você adicionou para testar o relé. Substitua-as pelo código a seguir:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Este código verifica o nível de umidade do solo medido pelo sensor. Se o valor for maior que 450, ele liga o relé; se ficar abaixo de 450, desliga-o.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Execute o aplicativo Python. Você verá o relé ligar ou desligar dependendo dos níveis de umidade do solo. Altere as configurações de *Valor* ou de *Aleatório* do sensor de umidade do solo para ver o valor mudar.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Você pode encontrar este código na pasta [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Seu programa que usa o sensor virtual de umidade do solo para controlar um relé foi concluído com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->