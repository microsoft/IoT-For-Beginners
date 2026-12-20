# Classificar uma imagem - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você enviará a imagem capturada pela câmera ao serviço Custom Vision para classificá-la.

## Enviar imagens para o Custom Vision

O serviço Custom Vision tem um SDK do Python que você pode usar para classificar imagens.

### Tarefa - enviar imagens para o Custom Vision

1. Abra a pasta `fruit-quality-detector` no VS Code. Se estiver usando um dispositivo IoT virtual, verifique se o ambiente virtual está em execução no terminal.

1. O SDK do Python para enviar imagens ao Custom Vision está disponível como um pacote Pip. Instale-o com o seguinte comando:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Adicione as seguintes instruções de importação no início do arquivo `app.py` :

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Isso importa alguns módulos das bibliotecas do Custom Vision: um para autenticar com a chave de previsão e outro para fornecer uma classe de cliente de previsão que pode chamar o Custom Vision.

1. Adicione o seguinte código ao final do arquivo:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Substitua `<prediction_url>` pela URL que você copiou da caixa de diálogo *URL de previsão* anteriormente nesta lição. Substitua `<prediction key>` pela chave de previsão que você copiou da mesma caixa de diálogo.

1. A URL de previsão fornecida pela caixa de diálogo *URL de previsão* foi criada para ser usada ao chamar diretamente o endpoint REST. O SDK do Python usa partes da URL em locais diferentes. Adicione o seguinte código para separar essa URL nas partes necessárias:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Isso divide a URL, extraindo o endpoint de `https://<location>.api.cognitive.microsoft.com`, o ID do projeto e o nome da iteração publicada.

1. Crie um objeto predictor para realizar a previsão com o seguinte código:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    As `prediction_credentials` encapsulam a chave de previsão. Em seguida, elas são usadas para criar um objeto cliente de previsão que aponta para o endpoint.

1. Envie a imagem ao Custom Vision usando o seguinte código:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Isso rebobina a imagem até o início e, em seguida, a envia ao cliente de previsão.

1. Por fim, mostre os resultados com o seguinte código:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Isso percorrerá todas as previsões retornadas e as exibirá no terminal. As probabilidades retornadas são números de ponto flutuante de 0 a 1, em que 0 representa 0% de chance de corresponder ao rótulo e 1 representa 100% de chance.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Execute seu código com a câmera apontada para algumas frutas, um conjunto de imagens apropriado ou frutas visíveis na webcam, se estiver usando hardware IoT virtual. Você verá a saída no console:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Você poderá ver a imagem capturada e estes valores na guia **Previsões** do Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pt-BR/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Você pode encontrar este código na pasta [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ou [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Seu programa classificador de qualidade de frutas foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->