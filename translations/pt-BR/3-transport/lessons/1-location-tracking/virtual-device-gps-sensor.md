# Ler dados do GPS - Hardware IoT virtual

Nesta parte da lição, você adicionará um sensor GPS ao seu dispositivo IoT virtual e lerá os valores dele.

## Hardware virtual

O dispositivo IoT virtual usará um sensor GPS simulado, acessível por UART através de uma porta serial.

Um sensor GPS físico terá uma antena para captar ondas de rádio dos satélites GPS e converter os sinais de GPS em dados. A versão virtual simula isso permitindo que você defina uma latitude e longitude, envie sentenças NMEA brutas ou carregue um arquivo GPX com vários locais que podem ser retornados sequencialmente.

> 🎓 As sentenças NMEA serão abordadas mais adiante nesta lição

### Adicionar o sensor ao CounterFit

Para usar um sensor GPS virtual, você precisa adicionar um à aplicação CounterFit

#### Tarefa - adicionar o sensor ao CounterFit

Adicione o sensor GPS à aplicação CounterFit.

1. Crie uma nova aplicação Python no seu computador em uma pasta chamada `gps-sensor` com um único arquivo chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Você pode consultar [as instruções para criar e configurar um projeto Python do CounterFit na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instale um pacote Pip adicional para instalar um shim do CounterFit que possa se comunicar com sensores baseados em UART por meio de uma conexão serial. Certifique-se de instalá-lo em um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Certifique-se de que a aplicação web CounterFit esteja em execução

1. Crie um sensor GPS:

    1. Na caixa *Criar sensor* do painel *Sensores* abra a lista da caixa *Tipo de sensor* e selecione *UART GPS*.

    1. Deixe a *Porta* definida como */dev/ttyAMA0*

    1. Selecione o botão **Adicionar** para criar o sensor GPS na porta `/dev/ttyAMA0`

    ![As configurações do sensor GPS](../../../../../translated_images/pt-BR/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    O sensor GPS será criado e aparecerá na lista de sensores.

    ![O sensor GPS criado](../../../../../translated_images/pt-BR/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programar o sensor GPS

Agora, o dispositivo IoT virtual pode ser programado para usar o sensor GPS virtual.

### Tarefa - programar o sensor GPS

Programe a aplicação do sensor GPS.

1. Certifique-se de que a aplicação `gps-sensor` esteja aberta no VS Code

1. Abra o arquivo `app.py` arquivo

1. Adicione o código a seguir no início de `app.py` para conectar a aplicação ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o código a seguir abaixo para importar algumas bibliotecas necessárias, incluindo a biblioteca da porta serial do CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Este código importa o módulo `serial` do pacote `counterfit_shims_serial` Pip. Em seguida, ele se conecta à porta serial `/dev/ttyAMA0` - este é o endereço da porta serial que o sensor GPS virtual usa para sua porta UART.

1. Adicione o código a seguir abaixo para ler da porta serial e imprimir os valores no console:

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

    Uma função chamada `print_gps_data` é definida para imprimir no console a linha que recebe.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Execute este código, certificando-se de usar um terminal diferente daquele em que a aplicação CounterFit está sendo executada, para que ela continue em execução.

1. Na aplicação CounterFit, altere o valor do sensor GPS. Você pode fazer isso de uma destas maneiras:

    * Defina a **Origem** como `Lat/Lon`, e defina explicitamente a latitude, a longitude e o número de satélites usados para obter a localização GPS. Esse valor será enviado apenas uma vez, então marque a caixa **Repetir** para que os dados sejam repetidos a cada segundo.

      ![O sensor GPS com lat lon selecionado](../../../../../translated_images/pt-BR/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Defina a **Origem** como `NMEA` e adicione algumas sentenças NMEA à caixa de texto. Todos esses valores serão enviados, com um atraso de 1 segundo antes de cada nova sentença GGA de (localização) poder ser lida.

      ![O sensor GPS com sentenças NMEA definidas](../../../../../translated_images/pt-BR/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Você pode usar uma ferramenta como [nmeagen.org](https://www.nmeagen.org) para gerar essas sentenças desenhando em um mapa. Esses valores serão enviados apenas uma vez, então marque a caixa **Repetir** para que os dados sejam repetidos um segundo depois de todos terem sido enviados.

    * Defina a **Origem** como arquivo GPX e carregue um arquivo GPX com locais de percurso. Você pode baixar arquivos GPX de vários sites populares de mapas e caminhadas, como [AllTrails](https://www.alltrails.com/). Esses arquivos contêm vários locais GPS que formam uma trilha, e o sensor GPS retornará cada novo local em intervalos de 1 segundo.

      ![O sensor GPS com um arquivo GPX definido](../../../../../translated_images/pt-BR/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Esses valores serão enviados apenas uma vez, então marque a caixa **Repetir** para que os dados sejam repetidos um segundo depois de todos terem sido enviados.

    Depois de configurar as definições do GPS, selecione o botão **Definir** para aplicar esses valores ao sensor.

1. Você verá a saída bruta do sensor GPS, algo como o seguinte:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Você pode encontrar este código na pasta [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 O programa do seu sensor GPS funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->