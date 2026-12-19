# Medir a umidade do solo - Hardware virtual de IoT

Nesta parte da lição, você adicionará um sensor capacitivo de umidade do solo ao seu dispositivo IoT virtual e lerá os valores dele.

## Hardware virtual

O dispositivo IoT virtual usará um sensor capacitivo de umidade do solo Grove simulado. Isso mantém este laboratório igual ao uso de um Raspberry Pi com um sensor capacitivo de umidade do solo Grove físico.

Em um dispositivo IoT físico, o sensor de umidade do solo seria capacitivo e mediria a umidade do solo detectando a capacitância do solo, uma propriedade que muda conforme a umidade do solo muda. À medida que a umidade do solo aumenta, a tensão diminui.

Este é um sensor analógico, então usa um ADC de 10 bits simulado para informar um valor de 1 a 1.023.

### Adicionar o sensor de umidade do solo ao CounterFit

Para usar um sensor virtual de umidade do solo, você precisa adicioná-lo ao aplicativo CounterFit

#### Tarefa - Adicionar o sensor de umidade do solo ao CounterFit

Adicione o sensor de umidade do solo ao aplicativo CounterFit.

1. Crie um novo aplicativo Python no computador, em uma pasta chamada `soil-moisture-sensor` com um único arquivo chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Se necessário, consulte [as instruções para criar e configurar um projeto Python do CounterFit na lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Verifique se o aplicativo Web CounterFit está em execução

1. Crie um sensor de umidade do solo:

    1. Na caixa *Criar sensor* no painel *Sensores* , abra a lista da caixa *Tipo de sensor* e selecione *Umidade do solo*.

    1. Deixe *Unidades* definido como *Sem unidades*

    1. Verifique se o *Pino* está definido como *0*

    1. Selecione o botão **Adicionar** para criar o sensor de *Umidade do solo* no Pino 0

    ![As configurações do sensor de umidade do solo](../../../../../translated_images/pt-BR/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    O sensor de umidade do solo será criado e aparecerá na lista de sensores.

    ![O sensor de umidade do solo criado](../../../../../translated_images/pt-BR/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programar o aplicativo do sensor de umidade do solo

Agora é possível programar o aplicativo do sensor de umidade do solo usando os sensores do CounterFit.

### Tarefa - Programar o aplicativo do sensor de umidade do solo

Programe o aplicativo do sensor de umidade do solo.

1. Verifique se o aplicativo `soil-moisture-sensor` está aberto no VS Code

1. Abra o arquivo `app.py` arquivo

1. Adicione o seguinte código ao início de `app.py` para conectar o aplicativo ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código ao arquivo `app.py` para importar algumas bibliotecas necessárias:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    A instrução `import time` importa o módulo `time` que será usado mais adiante nesta tarefa.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Adicione o seguinte código abaixo para criar uma instância da classe `ADC` :

    ```python
    adc = ADC()
    ```

1. Adicione um loop infinito que faça a leitura deste ADC no pino 0 e escreva o resultado no console. O loop pode então aguardar 10 segundos entre as leituras.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. No aplicativo CounterFit, altere o valor do sensor de umidade do solo que será lido pelo aplicativo. Você pode fazer isso de uma destas duas maneiras:

    * Insira um número na caixa *Valor* do sensor de umidade do solo e selecione o botão **Definir** . O número inserido será o valor retornado pelo sensor.

    * Marque a caixa de seleção *Aleatório* e insira um valor de *Mín.* e *Máx.* , depois selecione o botão **Definir** . Sempre que o sensor fizer uma leitura, ele lerá um número aleatório entre *Mín.* e *Máx.*.

1. Execute o aplicativo Python. Você verá as medições de umidade do solo escritas no console. Altere as configurações de *Valor* ou *Aleatório* para ver o valor mudar.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Você pode encontrar este código na pasta [código/dispositivo-virtual](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 O programa do sensor de umidade do solo funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->