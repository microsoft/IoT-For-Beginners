# Ler dados GPS - Hardware IoT virtual

Nesta parte da lição, vai adicionar um sensor GPS ao seu dispositivo IoT virtual e ler os valores obtidos.

## Hardware virtual

O dispositivo IoT virtual utilizará um sensor GPS simulado, acessível através de UART por uma porta série.

Um sensor GPS físico tem uma antena que capta ondas de rádio dos satélites GPS e converte os sinais GPS em dados GPS. A versão virtual simula este processo, permitindo definir uma latitude e longitude, enviar frases NMEA em bruto ou carregar um ficheiro GPX com várias localizações, que podem ser devolvidas sequencialmente.

> 🎓 As frases NMEA serão abordadas mais à frente nesta lição

### Adicionar o sensor ao CounterFit

Para utilizar um sensor GPS virtual, tem de adicionar um à aplicação CounterFit

#### Tarefa - adicionar o sensor ao CounterFit

Adicione o sensor GPS à aplicação CounterFit.

1. Crie uma nova aplicação Python no seu computador, numa pasta chamada `gps-sensor` com um único ficheiro chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Se necessário, consulte [as instruções para criar e configurar um projeto Python do CounterFit na lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instale um pacote Pip adicional para instalar um shim do CounterFit que permite comunicar com sensores baseados em UART através de uma ligação série. Certifique-se de que o instala a partir de um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Certifique-se de que a aplicação Web CounterFit está em execução

1. Crie um sensor GPS:

    1. Na caixa *Create sensor* do painel *Sensors* abra a lista *Sensor type* e selecione *UART GPS*.

    1. Deixe a *Port* definida como */dev/ttyAMA0*

    1. Selecione o botão **Add** para criar o sensor GPS na porta `/dev/ttyAMA0`

    ![Definições do sensor GPS](../../../../../translated_images/pt-PT/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    O sensor GPS será criado e aparecerá na lista de sensores.

    ![O sensor GPS criado](../../../../../translated_images/pt-PT/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programar o sensor GPS

Agora, o dispositivo IoT virtual pode ser programado para utilizar o sensor GPS virtual.

### Tarefa - programar o sensor GPS

Programe a aplicação do sensor GPS.

1. Certifique-se de que a aplicação `gps-sensor` está aberta no VS Code

1. Abra o ficheiro `app.py` ficheiro

1. Adicione o seguinte código no início de `app.py` para ligar a aplicação ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código abaixo deste para importar algumas bibliotecas necessárias, incluindo a biblioteca da porta série do CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Este código importa o módulo `serial` do pacote Pip `counterfit_shims_serial` . Em seguida, liga-se à porta série `/dev/ttyAMA0` — este é o endereço da porta série que o sensor GPS virtual utiliza para a sua porta UART.

1. Adicione o seguinte código abaixo deste para ler dados da porta série e imprimir os valores na consola:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    É definida uma função chamada `print_gps_data` que imprime na consola a linha que lhe é passada.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Execute este código, certificando-se de que utiliza um terminal diferente daquele em que a aplicação CounterFit está em execução, para que a aplicação CounterFit continue em execução.

1. Na aplicação CounterFit, altere o valor do sensor GPS. Pode fazê-lo de uma das seguintes formas:

    * Defina **Source** como `Lat/Lon`, e defina explicitamente uma latitude, uma longitude e o número de satélites utilizados para obter a localização GPS. Este valor será enviado apenas uma vez, por isso selecione a caixa **Repeat** para repetir os dados a cada segundo.

      ![O sensor GPS com latitude e longitude selecionadas](../../../../../translated_images/pt-PT/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Defina **Source** como `NMEA` e adicione algumas frases NMEA à caixa de texto. Todos estes valores serão enviados, com um atraso de 1 segundo antes de cada nova frase GGA de (fixação da posição) poder ser lida.

      ![O sensor GPS com frases NMEA definidas](../../../../../translated_images/pt-PT/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Pode utilizar uma ferramenta como [nmeagen.org](https://www.nmeagen.org) para gerar estas frases desenhando num mapa. Estes valores serão enviados apenas uma vez, por isso selecione a caixa **Repeat** para repetir os dados um segundo depois de todos terem sido enviados.

    * Defina **Source** como ficheiro GPX e carregue um ficheiro GPX com localizações de percurso. Pode transferir ficheiros GPX de vários sites populares de mapas e caminhadas, como [AllTrails](https://www.alltrails.com/). Estes ficheiros contêm várias localizações GPS que formam um percurso, e o sensor GPS devolverá cada nova localização em intervalos de 1 segundo.

      ![O sensor GPS com um ficheiro GPX definido](../../../../../translated_images/pt-PT/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Estes valores serão enviados apenas uma vez, por isso selecione a caixa **Repeat** para repetir os dados um segundo depois de todos terem sido enviados.

    Depois de configurar as definições do GPS, selecione o botão **Set** para aplicar estes valores ao sensor.

1. Verá o resultado em bruto do sensor GPS, semelhante ao seguinte:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Pode encontrar este código na pasta [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 O programa do sensor GPS foi executado com sucesso!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->