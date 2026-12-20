# Classificar uma imagem usando um classificador de imagens baseado no IoT Edge - Hardware de IoT virtual e Raspberry Pi

Nesta parte da lição, você usará o Classificador de Imagens em execução no dispositivo IoT Edge.

## Usar o classificador do IoT Edge

O dispositivo IoT pode ser redirecionado para usar o classificador de imagens do IoT Edge. A URL do Classificador de Imagens é `http://<IP address or name>/image`, substituindo `<IP address or name>` pelo endereço IP ou nome do host do computador que executa o IoT Edge.

A biblioteca Python do Custom Vision só funciona com modelos hospedados na nuvem, não com modelos hospedados no IoT Edge. Isso significa que você precisará usar a API REST para chamar o classificador.

### Tarefa - usar o classificador do IoT Edge

1. Abra o `fruit-quality-detector` projeto no VS Code, caso ainda não esteja aberto. Se estiver usando um dispositivo IoT virtual, verifique se o ambiente virtual está ativado.

1. Abra o `app.py` arquivo e remova as instruções de importação de `azure.cognitiveservices.vision.customvision.prediction` e `msrest.authentication`.

1. Adicione a seguinte importação no início do arquivo:

    ```python
    import requests
    ```

1. Exclua todo o código após a imagem ser salva em um arquivo, desde `image_file.write(image.read())` até o final do arquivo.

1. Adicione o seguinte código ao final do arquivo:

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

    Substitua `<URL>` pela URL do seu classificador.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Execute seu código com a câmera apontada para algumas frutas, um conjunto de imagens adequado ou frutas visíveis na webcam, se estiver usando hardware de IoT virtual. Você verá a saída no console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Você pode encontrar este código na pasta [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ou [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 O programa do classificador de qualidade das frutas foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->