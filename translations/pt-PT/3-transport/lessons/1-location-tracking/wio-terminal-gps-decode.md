# Descodificar dados GPS - Wio Terminal

Nesta parte da lição, vai descodificar as mensagens NMEA lidas pelo Wio Terminal a partir do sensor GPS e extrair a latitude e a longitude.

## Descodificar dados GPS

Depois de os dados NMEA em bruto serem lidos a partir da porta série, podem ser descodificados com uma biblioteca NMEA de código aberto.

### Tarefa - descodificar dados GPS

Programe o dispositivo para descodificar os dados GPS.

1. Abra o `gps-sensor` projeto da aplicação, caso ainda não esteja aberto

1. Adicione uma dependência de biblioteca para a [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) biblioteca ao ficheiro do projeto `platformio.ini` . Esta biblioteca contém código para descodificar dados NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. No `main.cpp`, adicione uma diretiva include para a biblioteca TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Abaixo da declaração de `Serial3`, declare um objeto TinyGPSPlus para processar as frases NMEA:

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

    Este código lê o próximo carácter da porta série UART para o `gps` descodificador NMEA. Após cada carácter, verifica se o descodificador leu uma frase válida e, em seguida, se leu uma localização válida. Se a localização for válida, envia-a para o monitor série, juntamente com o número de satélites que contribuíram para esta posição.

1. Compile e carregue o código para o Wio Terminal.

1. Depois de carregado, pode monitorizar os dados de localização GPS através do monitor série.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Pode encontrar este código na pasta [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) pasta.

😀 O programa do sensor GPS com descodificação de dados foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->