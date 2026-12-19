# Medir a humidade do solo - Raspberry Pi

Nesta parte da aula, vais adicionar um sensor capacitivo de humidade do solo ao teu Raspberry Pi e ler os valores medidos por ele.

## Hardware

O Raspberry Pi precisa de um sensor capacitivo de humidade do solo.

O sensor que vais utilizar é um [Sensor capacitivo de humidade do solo](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), que mede a humidade do solo ao detetar a capacitância do solo, uma propriedade que muda à medida que a humidade do solo varia. À medida que a humidade do solo aumenta, a tensão diminui.

Este é um sensor analógico, pelo que utiliza um pino analógico e o ADC de 10 bits do Grove Base Hat no Pi para converter a tensão num sinal digital de 1 a 1 023. Este é então enviado por I<sup>2</sup>C através dos pinos GPIO do Pi.

### Ligar o sensor de humidade do solo

O sensor de humidade do solo Grove pode ser ligado ao Raspberry Pi.

#### Tarefa - ligar o sensor de humidade do solo

Liga o sensor de humidade do solo.

![Um sensor de humidade do solo Grove](../../../../../translated_images/pt-PT/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Insere uma extremidade de um cabo Grove na tomada do sensor de humidade do solo. Só pode ser inserida numa orientação.

1. Com o Raspberry Pi desligado, liga a outra extremidade do cabo Grove à tomada analógica identificada como **A0** no Grove Base Hat ligado ao Pi. Esta tomada é a segunda a contar da direita, na fila de tomadas junto aos pinos GPIO.

![O sensor de humidade do solo Grove ligado à tomada A0](../../../../../translated_images/pt-PT/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Insere o sensor de humidade do solo na terra. Tem uma «linha de posição máxima» — uma linha branca ao longo do sensor. Insere o sensor até essa linha, mas não para além dela.

![O sensor de humidade do solo Grove na terra](../../../../../translated_images/pt-PT/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programar o sensor de humidade do solo

Agora, o Raspberry Pi pode ser programado para utilizar o sensor de humidade do solo ligado.

### Tarefa - programar o sensor de humidade do solo

Programa o dispositivo.

1. Liga o Pi e aguarda que arranque

1. Inicia o VS Code diretamente no Pi ou liga-te através da extensão Remote SSH.

    > ⚠️ Se necessário, podes consultar [as instruções para configurar e iniciar o VS Code em nightlight - aula 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. No terminal, cria uma nova pasta no `pi` diretório pessoal do utilizador com o nome `soil-moisture-sensor`. Cria um ficheiro nesta pasta com o nome `app.py`.

1. Abre esta pasta no VS Code

1. Adiciona o seguinte código ao ficheiro `app.py` para importar algumas bibliotecas necessárias:

    ```python
    import time
    from grove.adc import ADC
    ```

    A `import time` instrução importa o `time` módulo que será utilizado mais adiante nesta tarefa.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Adiciona o seguinte código abaixo para criar uma instância da classe `ADC` :

    ```python
    adc = ADC()
    ```

1. Adiciona um ciclo infinito que lê dados deste ADC no pino A0 e escreve o resultado na consola. Em seguida, o ciclo pode aguardar 10 segundos entre leituras.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Executa a aplicação Python. As medições da humidade do solo serão apresentadas na consola. Adiciona um pouco de água à terra ou retira o sensor da terra e observa a alteração do valor.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    No exemplo de saída acima, podes ver a tensão diminuir à medida que é adicionada água.

> 💁 Podes encontrar este código na pasta [código/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 O programa do sensor de humidade do solo funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->