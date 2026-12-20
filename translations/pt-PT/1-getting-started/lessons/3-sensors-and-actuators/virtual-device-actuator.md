# Criar uma luz de presença - Hardware IoT virtual

Nesta parte da lição, vai adicionar um LED ao seu dispositivo IoT virtual e utilizá-lo para criar uma luz de presença.

## Hardware virtual

A luz de presença precisa de um atuador, criado na aplicação CounterFit.

O atuador é um **LED**. Num dispositivo IoT físico, seria um [díodo emissor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz quando a corrente passa por ele. Este é um atuador digital com 2 estados: ligado e desligado. O envio do valor 1 liga o LED e o envio do valor 0 desliga-o.

A lógica da luz de presença em pseudocódigo é:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Adicionar o atuador ao CounterFit

Para utilizar um LED virtual, tem de o adicionar à aplicação CounterFit

#### Tarefa - adicionar o atuador ao CounterFit

Adicione o LED à aplicação CounterFit.

1. Certifique-se de que a aplicação Web CounterFit está em execução, como na parte anterior desta tarefa. Caso contrário, inicie-a e volte a adicionar o sensor de luz.

1. Crie um LED:

    1. Na caixa *Criar atuador* do painel *Atuador* , abra a lista da caixa *Tipo de atuador* e selecione *LED*.

    1. Defina o *Pino* como *5*

    1. Selecione o botão **Adicionar** para criar o LED no pino 5

    ![As definições do LED](../../../../../translated_images/pt-PT/counterfit-create-led.ba9db1c9b8c622a6.webp)

    O LED será criado e aparecerá na lista de atuadores.

    ![O LED criado](../../../../../translated_images/pt-PT/counterfit-led.c0ab02de6d256ad8.webp)

    Depois de criar o LED, pode alterar a cor utilizando o seletor de *Cor* . Selecione o botão **Definir** para alterar a cor depois de a selecionar.

### Programar a luz de presença

Agora já é possível programar a luz de presença utilizando o sensor de luz e o LED do CounterFit.

#### Tarefa - programar a luz de presença

Programe a luz de presença.

1. Abra no VS Code o projeto da luz de presença que criou na parte anterior desta tarefa. Se necessário, feche e volte a abrir o terminal para garantir que está a ser executado no ambiente virtual.

1. Abra o ficheiro `app.py` ficheiro

1. Adicione o seguinte código ao ficheiro `app.py` para importar uma biblioteca necessária. Este código deve ser adicionado no início, abaixo das restantes `import` linhas.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    A instrução `from counterfit_shims_grove.grove_led import GroveLed` importa o `GroveLed` das bibliotecas Python CounterFit Grove shim. Esta biblioteca contém código para interagir com um LED criado na aplicação CounterFit.

1. Adicione o seguinte código depois da declaração `light_sensor` para criar uma instância da classe que controla o LED:

    ```python
    led = GroveLed(5)
    ```

    A linha `led = GroveLed(5)` cria uma instância da classe `GroveLed` ligada ao pino **5** - o pino Grove do CounterFit ao qual o LED está ligado.

1. Adicione uma verificação dentro do ciclo `while` e antes de `time.sleep` para verificar os níveis de luz e ligar ou desligar o LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Este código verifica o valor `light` . Se for inferior a 300, chama o método `on` da classe `GroveLed` , que envia o valor digital 1 para o LED, ligando-o. Se o valor da luz for igual ou superior a 300, chama o método `off` , enviando o valor digital 0 para o LED, desligando-o.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. No terminal do VS Code, execute o seguinte comando para executar a sua aplicação Python:

    ```sh
    python3 app.py
    ```

    Os valores de luz serão apresentados na consola.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Altere o *Valor* ou as definições *Aleatório* para variar o nível de luz acima e abaixo de 300. O LED irá ligar-se e desligar-se.

![O LED na aplicação CounterFit a ligar-se e desligar-se à medida que o nível de luz muda](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Pode encontrar este código na pasta [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 O programa da sua luz de presença foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->