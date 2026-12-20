# Classificar uma imagem com um classificador de imagens baseado no IoT Edge - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, irá utilizar o Image Classifier em execução no dispositivo IoT Edge.

## Utilizar o classificador do IoT Edge

O dispositivo IoT pode ser redirecionado para utilizar o classificador de imagens do IoT Edge. O URL do Image Classifier é `http://<IP address or name>/image`, substituindo `<IP address or name>` pelo endereço IP ou nome do anfitrião do computador que executa o IoT Edge.

A biblioteca Python do Custom Vision só funciona com modelos alojados na cloud, não com modelos alojados no IoT Edge. Isto significa que terá de utilizar a API REST para chamar o classificador.

### Tarefa - utilizar o classificador do IoT Edge

1. Abra o `fruit-quality-detector` projeto no VS Code, se ainda não estiver aberto. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que o ambiente virtual está ativado.

1. Abra o `app.py` ficheiro e remova as instruções de importação de `azure.cognitiveservices.vision.customvision.prediction` e `msrest.authentication`.

1. Adicione a seguinte instrução de importação no início do ficheiro:

    ```python
    import requests
    ```

1. Elimine todo o código após guardar a imagem num ficheiro, desde `image_file.write(image.read())` até ao fim do ficheiro.

1. Adicione o seguinte código ao fim do ficheiro:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Substitua `<URL>` pelo URL do seu classificador.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Execute o código com a câmara apontada para alguma fruta, para um conjunto de imagens adequado ou para fruta visível na webcam, se estiver a utilizar hardware IoT virtual. Verá o resultado na consola:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Pode encontrar este código na pasta [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ou [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 O programa do classificador de qualidade da fruta foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->