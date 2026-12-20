# Voz para texto - Wio Terminal

Nesta parte da lição, vai escrever código para converter em texto a voz no áudio captado, utilizando o serviço de voz.

## Enviar o áudio para o serviço de voz

O áudio pode ser enviado para o serviço de voz através da API REST. Para utilizar o serviço de voz, primeiro tem de pedir um token de acesso e, em seguida, utilizar esse token para aceder à API REST. Estes tokens de acesso expiram ao fim de 10 minutos, pelo que o seu código deve pedi-los regularmente para garantir que estão sempre atualizados.

### Tarefa - obter um token de acesso

1. Abra o `smart-timer` projeto, caso ainda não esteja aberto.

1. Adicione as seguintes dependências de biblioteca ao `platformio.ini` ficheiro para aceder à rede Wi-Fi e processar JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Adicione o seguinte código ao `config.h` ficheiro de cabeçalho:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Substitua `<SSID>` e `<PASSWORD>` pelos valores adequados à sua rede Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Tal como acontece com a ligação ao Custom Vision, terá de utilizar uma ligação HTTPS para ligar ao serviço emissor de tokens. No final de `config.h`, adicione o seguinte código:

    ```cpp
    const char *TOKEN_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQAueRcfuAIek/4tmDg0xQwDANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwNjCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBALVGARl56bx3KBUSGuPc4H5uoNFkFH4e7pvTCxRi4j/+z+Xb\r\n"
        "wjEz+5CipDOqjx9/jWjskL5dk7PaQkzItidsAAnDCW1leZBOIi68Lff1bjTeZgMY\r\n"
        "iwdRd3Y39b/lcGpiuP2d23W95YHkMMT8IlWosYIX0f4kYb62rphyfnAjYb/4Od99\r\n"
        "ThnhlAxGtfvSbXcBVIKCYfZgqRvV+5lReUnd1aNjRYVzPOoifgSx2fRyy1+pO1Uz\r\n"
        "aMMNnIOE71bVYW0A1hr19w7kOb0KkJXoALTDDj1ukUEDqQuBfBxReL5mXiu1O7WG\r\n"
        "0vltg0VZ/SZzctBsdBlx1BkmWYBW261KZgBivrql5ELTKKd8qgtHcLQA5fl6JB0Q\r\n"
        "gs5XDaWehN86Gps5JW8ArjGtjcWAIP+X8CQaWfaCnuRm6Bk/03PQWhgdi84qwA0s\r\n"
        "sRfFJwHUPTNSnE8EiGVk2frt0u8PG1pwSQsFuNJfcYIHEv1vOzP7uEOuDydsmCjh\r\n"
        "lxuoK2n5/2aVR3BMTu+p4+gl8alXoBycyLmj3J/PUgqD8SL5fTCUegGsdia/Sa60\r\n"
        "N2oV7vQ17wjMN+LXa2rjj/b4ZlZgXVojDmAjDwIRdDUujQu0RVsJqFLMzSIHpp2C\r\n"
        "Zp7mIoLrySay2YYBu7SiNwL95X6He2kS8eefBBHjzwW/9FxGqry57i71c2cDAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQU1cFnOsKjnfR3UltZEjgp5lVou6UwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQB2oWc93fB8esci/8esixj++N22meiGDjgF\r\n"
        "+rA2LUK5IOQOgcUSTGKSqF9lYfAxPjrqPjDCUPHCURv+26ad5P/BYtXtbmtxJWu+\r\n"
        "cS5BhMDPPeG3oPZwXRHBJFAkY4O4AF7RIAAUW6EzDflUoDHKv83zOiPfYGcpHc9s\r\n"
        "kxAInCedk7QSgXvMARjjOqdakor21DTmNIUotxo8kHv5hwRlGhBJwps6fEVi1Bt0\r\n"
        "trpM/3wYxlr473WSPUFZPgP1j519kLpWOJ8z09wxay+Br29irPcBYv0GMXlHqThy\r\n"
        "8y4m/HyTQeI2IMvMrQnwqPpY+rLIXyviI2vLoI+4xKE4Rn38ZZ8m\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

    Este é o mesmo certificado que utilizou ao ligar ao Custom Vision.

1. Adicione uma diretiva include para o ficheiro de cabeçalho Wi-Fi e o ficheiro de cabeçalho de configuração no início do `main.cpp` ficheiro:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Adicione código para ligar à rede Wi-Fi em `main.cpp` acima da `setup` função:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

1. Chame esta função a partir da `setup` função, depois de estabelecer a ligação série:

    ```cpp
    connectWiFi();
    ```

1. Crie um novo ficheiro de cabeçalho na `src` pasta com o nome `speech_to_text.h`. Neste ficheiro de cabeçalho, adicione o seguinte código:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "mic.h"
    
    class SpeechToText
    {
    public:

    private:

    };

    SpeechToText speechToText;
    ```

    Isto inclui alguns ficheiros de cabeçalho necessários para uma ligação HTTP, para a configuração e para o ficheiro de cabeçalho `mic.h` , e define uma classe chamada `SpeechToText`, antes de declarar uma instância dessa classe que poderá ser utilizada mais tarde.

1. Adicione os dois campos seguintes à `private` secção desta classe:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    O `_token_client` é um WiFi Client que utiliza HTTPS e será usado para obter o token de acesso. Este token será depois guardado em `_access_token`.

1. Adicione o seguinte método à `private` secção:

    ```cpp
    String getAccessToken()
    {
        char url[128];
        sprintf(url, TOKEN_URL, SPEECH_LOCATION);
    
        HTTPClient httpClient;
        httpClient.begin(_token_client, url);
    
        httpClient.addHeader("Ocp-Apim-Subscription-Key", SPEECH_API_KEY);
        int httpResultCode = httpClient.POST("{}");
    
        if (httpResultCode != 200)
        {
            Serial.println("Error getting access token, trying again...");
            delay(10000);
            return getAccessToken();
        }
    
        Serial.println("Got access token.");
        String result = httpClient.getString();
    
        httpClient.end();
    
        return result;
    }
    ```

    Este código cria o URL da API emissora de tokens utilizando a localização do recurso de voz. Em seguida, cria um `HTTPClient` para efetuar o pedido Web, configurando-o para utilizar o WiFi client configurado com o certificado dos pontos finais do token. Define a chave da API como cabeçalho do pedido. Depois, efetua um pedido POST para obter o certificado, repetindo a tentativa caso ocorram erros. Por fim, devolve o token de acesso.

1. Na `public` secção, adicione um método para obter o token de acesso. Este será necessário em lições posteriores para converter texto em voz.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Na `public` secção, adicione um método `init` que configure o token client:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Isto define o certificado no WiFi client e, em seguida, obtém o token de acesso.

1. Em `main.cpp`, adicione este novo ficheiro de cabeçalho às diretivas include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicialize a classe `SpeechToText` no final da função `setup` , depois da chamada `mic.init` mas antes de `Ready` ser escrito no monitor série:

    ```cpp
    speechToText.init();
    ```

### Tarefa - ler áudio da memória flash

1. Numa parte anterior desta lição, o áudio foi gravado na memória flash. Este áudio terá de ser enviado para a API REST dos Speech Services, pelo que tem de ser lido da memória flash. Não pode ser carregado para um buffer na memória, pois seria demasiado grande. A classe `HTTPClient` que efetua chamadas REST pode transmitir dados utilizando um Arduino Stream — uma classe que pode carregar dados em pequenos blocos, enviando-os um de cada vez como parte do pedido. Sempre que chama `read` num fluxo, este devolve o bloco de dados seguinte. É possível criar um fluxo Arduino que leia da memória flash. Crie um novo ficheiro com o nome `flash_stream.h` na `src` pasta e adicione-lhe o seguinte código:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <HTTPClient.h>
    #include <sfud.h>

    #include "config.h"
    
    class FlashStream : public Stream
    {
    public:
        virtual size_t write(uint8_t val)
        {    
        }
    
        virtual int available()
        {
        }
    
        virtual int read()
        {
        }
    
        virtual int peek()
        {
        }
    private:
    
    };
    ```

    Isto declara a classe `FlashStream` , que deriva da classe Arduino `Stream` . Esta é uma classe abstrata — as classes derivadas têm de implementar alguns métodos antes de ser possível instanciá-la, e estes métodos são definidos nesta classe.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Adicione os seguintes campos à `private` secção:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Isto define um buffer temporário para armazenar os dados lidos da memória flash, bem como campos para guardar a posição atual durante a leitura do buffer, o endereço atual a partir do qual se deve ler da memória flash e o dispositivo de memória flash.

1. Na `private` secção, adicione o seguinte método:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Este código lê da memória flash no endereço atual e armazena os dados num buffer. Em seguida, incrementa o endereço para que a chamada seguinte leia o bloco seguinte da memória. O tamanho do buffer baseia-se no maior bloco que o `HTTPClient` enviará de cada vez para a API REST.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Na `public` secção desta classe, adicione um construtor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Este construtor configura todos os campos para começar a leitura no início do bloco da memória flash e carrega o primeiro bloco de dados para o buffer.

1. Implemente o método `write` . Este fluxo só vai ler dados, pelo que este método não precisa de fazer nada e pode devolver 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implemente o método `peek` . Este devolve os dados na posição atual sem avançar no fluxo. Chamar `peek` várias vezes devolverá sempre os mesmos dados, desde que não sejam lidos dados do fluxo.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implemente a função `available` . Esta devolve o número de bytes que podem ser lidos do fluxo ou -1 se o fluxo tiver terminado. Para esta classe, o máximo disponível não será superior ao tamanho do bloco do HTTPClient. Quando este fluxo é utilizado no cliente HTTP, este chama a função para verificar a quantidade de dados disponível e, em seguida, pede essa quantidade de dados para a enviar à API REST. Não queremos que cada bloco exceda o tamanho do bloco do cliente HTTP; por isso, se houver mais dados disponíveis do que esse limite, é devolvido o tamanho do bloco. Se houver menos, é devolvida a quantidade disponível. Quando todos os dados tiverem sido transmitidos, é devolvido -1.

    ```cpp
    virtual int available()
    {
        int remaining = BUFFER_SIZE - ((_flash_address - HTTP_TCP_BUFFER_SIZE) + _pos);
        int bytes_available = min(HTTP_TCP_BUFFER_SIZE, remaining);

        if (bytes_available == 0)
        {
            bytes_available = -1;
        }

        return bytes_available;
    }
    ```

1. Implemente o método `read` para devolver o byte seguinte do buffer, incrementando a posição. Se a posição exceder o tamanho do buffer, este é preenchido com o bloco seguinte da memória flash e a posição é reposta.

    ```cpp
    virtual int read()
    {
        int retVal = _buffer[_pos++];

        if (_pos == HTTP_TCP_BUFFER_SIZE)
        {
            populateBuffer();
        }

        return retVal;
    }
    ```

1. No `speech_to_text.h` ficheiro de cabeçalho, adicione uma diretiva include para este novo ficheiro de cabeçalho:

    ```cpp
    #include "flash_stream.h"
    ```

### Tarefa - converter voz em texto

1. A voz pode ser convertida em texto enviando o áudio para o Speech Service através de uma API REST. Esta API REST utiliza um certificado diferente do emissor de tokens; por isso, adicione o seguinte código ao ficheiro de cabeçalho `config.h` para definir este certificado:

    ```cpp
    const char *SPEECH_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQCq+mxcpjxFFB6jvh98dTFzANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwMTCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBAMedcDrkXufP7pxVm1FHLDNA9IjwHaMoaY8arqqZ4Gff4xyr\r\n"
        "RygnavXL7g12MPAx8Q6Dd9hfBzrfWxkF0Br2wIvlvkzW01naNVSkHp+OS3hL3W6n\r\n"
        "l/jYvZnVeJXjtsKYcXIf/6WtspcF5awlQ9LZJcjwaH7KoZuK+THpXCMtzD8XNVdm\r\n"
        "GW/JI0C/7U/E7evXn9XDio8SYkGSM63aLO5BtLCv092+1d4GGBSQYolRq+7Pd1kR\r\n"
        "EkWBPm0ywZ2Vb8GIS5DLrjelEkBnKCyy3B0yQud9dpVsiUeE7F5sY8Me96WVxQcb\r\n"
        "OyYdEY/j/9UpDlOG+vA+YgOvBhkKEjiqygVpP8EZoMMijephzg43b5Qi9r5UrvYo\r\n"
        "o19oR/8pf4HJNDPF0/FJwFVMW8PmCBLGstin3NE1+NeWTkGt0TzpHjgKyfaDP2tO\r\n"
        "4bCk1G7pP2kDFT7SYfc8xbgCkFQ2UCEXsaH/f5YmpLn4YPiNFCeeIida7xnfTvc4\r\n"
        "7IxyVccHHq1FzGygOqemrxEETKh8hvDR6eBdrBwmCHVgZrnAqnn93JtGyPLi6+cj\r\n"
        "WGVGtMZHwzVvX1HvSFG771sskcEjJxiQNQDQRWHEh3NxvNb7kFlAXnVdRkkvhjpR\r\n"
        "GchFhTAzqmwltdWhWDEyCMKC2x/mSZvZtlZGY+g37Y72qHzidwtyW7rBetZJAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQUDyBd16FXlduSzyvQx8J3BM5ygHYwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQAlFvNh7QgXVLAZSsNR2XRmIn9iS8OHFCBA\r\n"
        "WxKJoi8YYQafpMTkMqeuzoL3HWb1pYEipsDkhiMnrpfeYZEA7Lz7yqEEtfgHcEBs\r\n"
        "K9KcStQGGZRfmWU07hPXHnFz+5gTXqzCE2PBMlRgVUYJiA25mJPXfB00gDvGhtYa\r\n"
        "+mENwM9Bq1B9YYLyLjRtUz8cyGsdyTIG/bBM/Q9jcV8JGqMU/UjAdh1pFyTnnHEl\r\n"
        "Y59Npi7F87ZqYYJEHJM2LGD+le8VsHjgeWX2CJQko7klXvcizuZvUEDTjHaQcs2J\r\n"
        "+kPgfyMIOY1DMJ21NxOJ2xPRC/wAh/hzSBRVtoAnyuxtkZ4VjIOh\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Adicione a este ficheiro uma constante para o URL de voz sem a localização. Esta será combinada mais tarde com a localização e o idioma para obter o URL completo.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. No `speech_to_text.h` ficheiro de cabeçalho, na `private` secção da classe `SpeechToText` , defina um campo para um WiFi Client que utilize o certificado de voz:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. No `init` método, defina o certificado neste WiFi Client:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Adicione o seguinte código à `public` secção da classe `SpeechToText` para definir um método que converta voz em texto:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Adicione o seguinte código a este método para criar um cliente HTTP que utilize o WiFi client configurado com o certificado de voz e o URL de voz definido com a localização e o idioma:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. É necessário definir alguns cabeçalhos na ligação:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Isto define os cabeçalhos para a autorização, utilizando o token de acesso, e para o formato de áudio, utilizando a frequência de amostragem; também define que o cliente espera receber o resultado em JSON.

1. Depois disso, adicione o seguinte código para efetuar a chamada à API REST:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Isto cria um `FlashStream` e utiliza-o para transmitir dados à API REST.

1. Abaixo deste código, adicione o seguinte:

    ```cpp
    String text = "";

    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        text = obj["DisplayText"].as<String>();
    }
    else if (httpResponseCode == 401)
    {
        Serial.println("Access token expired, trying again with a new token");
        _access_token = getAccessToken();
        return convertSpeechToText();
    }
    else
    {
        Serial.print("Failed to convert text to speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Este código verifica o código de resposta.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Adicione o seguinte código no final deste método para fechar o cliente HTTP e devolver o texto:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Em `main.cpp` , chame este novo método `convertSpeechToText` na `processAudio` função e, em seguida, registe a transcrição da voz no monitor série:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Compile este código, carregue-o para o seu Wio Terminal e teste-o através do monitor série. Quando vir `Ready` no monitor série, prima o botão C ((o botão do lado esquerdo, mais perto do interruptor de alimentação))e fale. Serão captados 4 segundos de áudio, que serão depois convertidos em texto.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    ```

> 💁 Pode encontrar este código na pasta [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 O seu programa de conversão de voz em texto funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->