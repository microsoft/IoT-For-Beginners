# Classificar uma imagem com um classificador de imagens baseado no IoT Edge - Wio Terminal

Nesta parte da lição, irá utilizar o Classificador de Imagens em execução no dispositivo IoT Edge.

## Utilizar o classificador do IoT Edge

É possível redirecionar o dispositivo IoT para utilizar o classificador de imagens do IoT Edge. O URL do Classificador de Imagens é `http://<IP address or name>/image`, substituindo `<IP address or name>` pelo endereço IP ou nome do anfitrião do computador que executa o IoT Edge.

### Tarefa - utilizar o classificador do IoT Edge

1. Abra o `fruit-quality-detector` projeto da aplicação, caso ainda não esteja aberto.

1. O classificador de imagens está a funcionar como uma API REST através de HTTP, não de HTTPS, pelo que a chamada tem de utilizar um cliente Wi-Fi que suporte apenas chamadas HTTP. Isto significa que o certificado não é necessário. Elimine o `CERTIFICATE` do `config.h` ficheiro.

1. O URL de previsão no `config.h` ficheiro tem de ser atualizado para o novo URL. Também pode eliminar o `PREDICTION_KEY` uma vez que não é necessário.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Substitua `<URL>` pelo URL do seu classificador.

1. Em `main.cpp`, altere a diretiva include do WiFi Client Secure para importar a versão HTTP padrão:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Altere a declaração de `WiFiClient` para a versão HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Selecione a linha que define o certificado no cliente Wi-Fi. Remova a linha `client.setCACert(CERTIFICATE);` da `connectWiFi` função.

1. Na `classifyImage` função, remova a `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` linha que define a chave de previsão no cabeçalho.

1. Carregue e execute o código. Aponte a câmara para alguma fruta e prima o botão C. Verá o resultado no monitor série:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Pode encontrar este código na [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) pasta.

😀 O programa do classificador da qualidade da fruta foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->