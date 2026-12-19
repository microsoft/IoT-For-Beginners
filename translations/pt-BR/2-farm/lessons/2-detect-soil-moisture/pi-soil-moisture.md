# Medir a umidade do solo - Raspberry Pi

Nesta parte da lição, você vai adicionar um sensor capacitivo de umidade do solo ao Raspberry Pi e ler os valores obtidos.

## Hardware

O Raspberry Pi precisa de um sensor capacitivo de umidade do solo.

O sensor que você vai usar é um [Sensor capacitivo de umidade do solo](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), que mede a umidade do solo detectando sua capacitância, uma propriedade que muda conforme a umidade do solo muda. À medida que a umidade do solo aumenta, a tensão diminui.

Este é um sensor analógico, então usa um pino analógico e o ADC de 10 bits do Grove Base Hat no Pi para converter a tensão em um sinal digital de 1 a 1.023. Em seguida, isso é enviado por I<sup>2</sup>C pelos pinos GPIO do Pi.

### Conectar o sensor de umidade do solo

O sensor de umidade do solo Grove pode ser conectado ao Raspberry Pi.

#### Tarefa - conectar o sensor de umidade do solo

Conecte o sensor de umidade do solo.

![Um sensor de umidade do solo Grove](../../../../../translated_images/pt-BR/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Insira uma das extremidades de um cabo Grove no conector do sensor de umidade do solo. Ele só encaixa em uma posição.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao conector analógico marcado como **A0** no Grove Base Hat conectado ao Pi. Esse conector é o segundo a partir da direita, na fileira de conectores ao lado dos pinos GPIO.

![O sensor de umidade do solo Grove conectado ao conector A0](../../../../../translated_images/pt-BR/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Insira o sensor de umidade do solo na terra. Ele tem uma “linha de posição máxima”: uma linha branca que atravessa o sensor. Insira o sensor até essa linha, mas não além dela.

![O sensor de umidade do solo Grove inserido na terra](../../../../../translated_images/pt-BR/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programar o sensor de umidade do solo

Agora, o Raspberry Pi pode ser programado para usar o sensor de umidade do solo conectado.

### Tarefa - programar o sensor de umidade do solo

Programe o dispositivo.

1. Ligue o Pi e aguarde a inicialização

1. Abra o VS Code diretamente no Pi ou conecte-se por meio da extensão Remote SSH.

    > ⚠️ Se necessário, consulte [as instruções para configurar e iniciar o VS Code em nightlight - lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. No terminal, crie uma nova pasta no `pi` diretório inicial do usuário chamada `soil-moisture-sensor`. Crie um arquivo nessa pasta chamado `app.py`.

1. Abra essa pasta no VS Code

1. Adicione o código a seguir ao arquivo `app.py` para importar algumas bibliotecas necessárias:

    ```python
    import time
    from grove.adc import ADC
    ```

    A `import time` instrução importa o `time` módulo que será usado mais adiante nesta tarefa.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Adicione o código a seguir abaixo para criar uma instância da `ADC` classe:

    ```python
    adc = ADC()
    ```

1. Adicione um loop infinito que leia os dados deste ADC no pino A0 e escreva o resultado no console. O loop pode então aguardar 10 segundos entre as leituras.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Execute o aplicativo Python. As medições de umidade do solo serão exibidas no console. Adicione um pouco de água à terra ou retire o sensor dela e veja o valor mudar.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    No exemplo de saída acima, você pode ver a tensão cair à medida que a água é adicionada.

> 💁 Você encontra este código em [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) (a pasta).

😀 O programa do sensor de umidade do solo funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->