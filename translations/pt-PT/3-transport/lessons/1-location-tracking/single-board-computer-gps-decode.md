# Descodificar dados GPS - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, irá descodificar as mensagens NMEA lidas pelo sensor GPS no Raspberry Pi ou no dispositivo IoT virtual e extrair a latitude e a longitude.

## Descodificar dados GPS

Depois de os dados NMEA em bruto serem lidos a partir da porta série, podem ser descodificados utilizando uma biblioteca NMEA de código aberto.

### Tarefa - descodificar dados GPS

Programe o dispositivo para descodificar os dados GPS.

1. Abra o `gps-sensor` projeto da aplicação, caso ainda não esteja aberto

1. Instale o `pynmea2` pacote Pip. Este pacote contém código para descodificar mensagens NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Adicione o seguinte código às importações do `app.py` ficheiro para importar o `pynmea2` módulo:

    ```python
    import pynmea2
    ```

1. Substitua o conteúdo da função `print_gps_data` pelo seguinte:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Este código utilizará a biblioteca `pynmea2` para analisar a linha lida a partir da porta série UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Execute o código. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que a aplicação CounterFit está em execução e de que os dados GPS estão a ser enviados.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Pode encontrar este código na pasta [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ou na pasta [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) pasta.

😀 O seu programa do sensor GPS com descodificação de dados foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->