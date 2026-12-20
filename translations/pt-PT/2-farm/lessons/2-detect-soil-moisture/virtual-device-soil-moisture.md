# Medir a humidade do solo - Hardware IoT virtual

Nesta parte da lição, vai adicionar um sensor capacitivo de humidade do solo ao seu dispositivo IoT virtual e ler os valores deste sensor.

## Hardware virtual

O dispositivo IoT virtual utilizará um sensor capacitivo de humidade do solo Grove simulado. Assim, este laboratório será igual ao que faria com um Raspberry Pi e um sensor capacitivo de humidade do solo Grove físico.

Num dispositivo IoT físico, o sensor de humidade do solo seria um sensor capacitivo que mede a humidade do solo detetando a sua capacitância, uma propriedade que se altera à medida que a humidade do solo muda. À medida que a humidade do solo aumenta, a tensão diminui.

Este é um sensor analógico, pelo que utiliza um ADC simulado de 10 bits para comunicar um valor entre 1 e 1 023.

### Adicionar o sensor de humidade do solo ao CounterFit

Para utilizar um sensor virtual de humidade do solo, tem de o adicionar à aplicação CounterFit

#### Tarefa - Adicionar o sensor de humidade do solo ao CounterFit

Adicione o sensor de humidade do solo à aplicação CounterFit.

1. Crie uma nova aplicação Python no seu computador, numa pasta chamada `soil-moisture-sensor` com um único ficheiro chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Se necessário, pode consultar [as instruções para criar e configurar um projeto Python CounterFit na lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Certifique-se de que a aplicação Web CounterFit está em execução

1. Crie um sensor de humidade do solo:

    1. Na caixa *Criar sensor* no painel *Sensores* abra a lista pendente da caixa *Tipo de sensor* e selecione *Humidade do solo*.

    1. Deixe as *Unidades* definidas como *Sem unidades*

    1. Certifique-se de que o *Pino* está definido como *0*

    1. Selecione o botão **Adicionar** para criar o sensor de *Humidade do solo* no pino 0

    ![Definições do sensor de humidade do solo](../../../../../translated_images/pt-PT/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    O sensor de humidade do solo será criado e aparecerá na lista de sensores.

    ![O sensor de humidade do solo criado](../../../../../translated_images/pt-PT/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programar a aplicação do sensor de humidade do solo

Agora, a aplicação do sensor de humidade do solo pode ser programada utilizando os sensores CounterFit.

### Tarefa - Programar a aplicação do sensor de humidade do solo

Programe a aplicação do sensor de humidade do solo.

1. Certifique-se de que a aplicação `soil-moisture-sensor` está aberta no VS Code

1. Abra o ficheiro `app.py` ficheiro

1. Adicione o seguinte código ao início de `app.py` para ligar a aplicação ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código ao ficheiro `app.py` para importar algumas bibliotecas necessárias:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    A instrução `import time` importa o módulo `time` que será utilizado mais adiante nesta tarefa.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Adicione o seguinte código abaixo para criar uma instância da classe `ADC` :

    ```python
    adc = ADC()
    ```

1. Adicione um ciclo infinito que leia os dados deste ADC no pino 0 e escreva o resultado na consola. O ciclo pode depois aguardar 10 segundos entre leituras.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Na aplicação CounterFit, altere o valor do sensor de humidade do solo que será lido pela aplicação. Pode fazê-lo de uma de duas formas:

    * Introduza um número na caixa *Valor* do sensor de humidade do solo e, em seguida, selecione o botão **Definir** . O número introduzido será o valor devolvido pelo sensor.

    * Selecione a caixa de verificação *Aleatório* e introduza um valor *Mín.* e um valor *Máx.* e, em seguida, selecione o botão **Definir** . Sempre que o sensor fizer uma leitura, será gerado um número aleatório entre *Mín.* e *Máx.*.

1. Execute a aplicação Python. As medições da humidade do solo serão apresentadas na consola. Altere as definições de *Valor* ou *Aleatório* para ver o valor mudar.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Pode encontrar este código na pasta [código/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 O programa do sensor de humidade do solo foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->