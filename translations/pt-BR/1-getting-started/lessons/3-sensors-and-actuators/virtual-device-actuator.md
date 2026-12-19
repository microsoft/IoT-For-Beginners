# Criar uma luz noturna - Hardware IoT virtual

Nesta parte da lição, você adicionará um LED ao seu dispositivo IoT virtual e o usará para criar uma luz noturna.

## Hardware virtual

A luz noturna precisa de um atuador, criado no aplicativo CounterFit.

O atuador é um **LED**. Em um dispositivo IoT físico, seria um [diodo emissor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz quando a corrente passa por ele. Este é um atuador digital com 2 estados: ligado e desligado. Enviar o valor 1 acende o LED, e enviar 0 o apaga.

A lógica da luz noturna em pseudocódigo é:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Adicionar o atuador ao CounterFit

Para usar um LED virtual, você precisa adicioná-lo ao aplicativo CounterFit

#### Tarefa - adicionar o atuador ao CounterFit

Adicione o LED ao aplicativo CounterFit.

1. Verifique se o aplicativo Web CounterFit está em execução desde a parte anterior desta tarefa. Caso contrário, inicie-o e adicione novamente o sensor de luz.

1. Crie um LED:

    1. Na caixa *Criar atuador* da área *Atuador* , abra a lista suspensa da caixa *Tipo de atuador* e selecione *LED*.

    1. Defina o *Pino* como *5*

    1. Selecione o botão **Adicionar** para criar o LED no Pino 5

    ![As configurações do LED](../../../../../translated_images/pt-BR/counterfit-create-led.ba9db1c9b8c622a6.webp)

    O LED será criado e aparecerá na lista de atuadores.

    ![O LED criado](../../../../../translated_images/pt-BR/counterfit-led.c0ab02de6d256ad8.webp)

    Depois que o LED for criado, você poderá alterar a cor usando o seletor de *cores* . Selecione o botão **Definir** para alterar a cor depois de selecioná-la.

### Programar a luz noturna

Agora, a luz noturna pode ser programada usando o sensor de luz e o LED do CounterFit.

#### Tarefa - programar a luz noturna

Programe a luz noturna.

1. Abra no VS Code o projeto da luz noturna que você criou na parte anterior desta tarefa. Se necessário, encerre e recrie o terminal para garantir que ele esteja usando o ambiente virtual.

1. Abra o arquivo `app.py` arquivo

1. Adicione o código a seguir ao arquivo `app.py` para importar uma biblioteca necessária. Ele deve ser adicionado no início, abaixo das outras `import` linhas.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    A instrução `from counterfit_shims_grove.grove_led import GroveLed` importa a `GroveLed` das bibliotecas Python CounterFit Grove shim. Esta biblioteca contém código para interagir com um LED criado no aplicativo CounterFit.

1. Adicione o código a seguir depois da declaração `light_sensor` para criar uma instância da classe que controla o LED:

    ```python
    led = GroveLed(5)
    ```

    A linha `led = GroveLed(5)` cria uma instância da classe `GroveLed` conectada ao pino **5** - o pino Grove do CounterFit ao qual o LED está conectado.

1. Adicione uma verificação dentro do loop `while` , antes de `time.sleep` para verificar os níveis de luz e acender ou apagar o LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Este código verifica o valor `light` . Se for menor que 300, ele chama o método `on` da classe `GroveLed` , que envia o valor digital 1 ao LED e o acende. Se o valor da luz for maior ou igual a 300, ele chama o método `off` , enviando o valor digital 0 ao LED e apagando-o.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. No Terminal do VS Code, execute o comando a seguir para executar seu aplicativo Python:

    ```sh
    python3 app.py
    ```

    Os valores de luz serão exibidos no console.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Altere o *Valor* ou as configurações de *Aleatório* para variar o nível de luz acima e abaixo de 300. O LED acenderá e apagará.

![O LED no aplicativo CounterFit acendendo e apagando conforme o nível de luz muda](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Você pode encontrar esse código na pasta [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Seu programa de luz noturna funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->