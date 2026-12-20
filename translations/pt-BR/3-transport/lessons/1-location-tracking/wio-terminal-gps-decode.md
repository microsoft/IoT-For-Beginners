# Decodificar dados de GPS - Wio Terminal

Nesta parte da aula, você decodificará as mensagens NMEA lidas pelo Wio Terminal do sensor GPS e extrairá a latitude e a longitude.

## Decodificar dados de GPS

Depois que os dados NMEA brutos forem lidos pela porta serial, eles poderão ser decodificados usando uma biblioteca NMEA de código aberto.

### Tarefa - decodificar dados de GPS

Programe o dispositivo para decodificar os dados de GPS.

1. Abra o `gps-sensor` projeto do app, caso ainda não esteja aberto

1. Adicione uma dependência da biblioteca [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ao `platformio.ini` arquivo do projeto. Esta biblioteca contém código para decodificar dados NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Em `main.cpp`, adicione uma diretiva include para a biblioteca TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Abaixo da declaração de `Serial3`, declare um objeto TinyGPSPlus para processar as sentenças NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Altere o conteúdo da `printGPSData` função para o seguinte:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Este código lê o próximo caractere da porta serial UART e o envia ao `gps` decodificador NMEA. Após cada caractere, ele verifica se o decodificador leu uma sentença válida e, em seguida, verifica se leu uma localização válida. Se a localização for válida, ele a envia ao monitor serial, junto com o número de satélites que contribuíram para essa localização.

1. Compile e carregue o código no Wio Terminal.

1. Depois de carregado, você pode monitorar os dados de localização do GPS usando o monitor serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Você pode encontrar este código no diretório [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) (pasta).

😀 Seu programa do sensor GPS com decodificação de dados foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->