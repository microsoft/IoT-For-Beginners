# Classifique uma imagem usando um classificador de imagens baseado no IoT Edge - Wio Terminal

Nesta parte da lição, você usará o classificador de imagens em execução no dispositivo IoT Edge.

## Usar o classificador do IoT Edge

O dispositivo IoT pode ser redirecionado para usar o classificador de imagens do IoT Edge. A URL do classificador de imagens é `http://<IP address or name>/image`, substituindo `<IP address or name>` pelo endereço IP ou nome do host do computador que está executando o IoT Edge.

### Tarefa - usar o classificador do IoT Edge

1. Abra o `fruit-quality-detector` projeto do app, caso ainda não esteja aberto.

1. O classificador de imagens está sendo executado como uma API REST usando HTTP, não HTTPS, então a chamada precisa usar um cliente WiFi que funcione apenas com chamadas HTTP. Isso significa que o certificado não é necessário. Exclua o `CERTIFICATE` do `config.h` arquivo.

1. A URL de previsão no `config.h` arquivo precisa ser atualizada para a nova URL. Você também pode excluir o `PREDICTION_KEY` pois ele não é necessário.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Substitua `<URL>` pela URL do seu classificador.

1. Em `main.cpp`, altere a diretiva include do WiFi Client Secure para importar a versão HTTP padrão:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Altere a declaração de `WiFiClient` para usar a versão HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Selecione a linha que define o certificado no cliente WiFi. Remova a linha `client.setCACert(CERTIFICATE);` do `connectWiFi` função.

1. Na `classifyImage` função, remova a `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` linha que define a chave de previsão no cabeçalho.

1. Carregue e execute seu código. Aponte a câmera para algumas frutas e pressione o botão C. Você verá a saída no monitor serial:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Você pode encontrar este código na pasta [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Seu programa classificador da qualidade das frutas foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->