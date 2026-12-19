# Decodificar dados de GPS - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você vai decodificar as mensagens NMEA lidas pelo Raspberry Pi ou pelo dispositivo IoT virtual a partir do sensor GPS e extrair a latitude e a longitude.

## Decodificar dados de GPS

Depois que os dados NMEA brutos forem lidos da porta serial, eles poderão ser decodificados usando uma biblioteca NMEA de código aberto.

### Tarefa - decodificar dados de GPS

Programe o dispositivo para decodificar os dados de GPS.

1. Abra o `gps-sensor` projeto do app, se ele ainda não estiver aberto

1. Instale o `pynmea2` pacote Pip. Esse pacote contém código para decodificar mensagens NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Adicione o código a seguir às importações no arquivo `app.py` para importar o módulo `pynmea2` :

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

    Este código usará a biblioteca `pynmea2` para analisar a linha lida pela porta serial UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Execute o código. Se estiver usando um dispositivo IoT virtual, verifique se o app CounterFit está em execução e se os dados de GPS estão sendo enviados.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Você pode encontrar este código na pasta [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) , ou na pasta [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Seu programa para o sensor GPS com decodificação de dados funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->