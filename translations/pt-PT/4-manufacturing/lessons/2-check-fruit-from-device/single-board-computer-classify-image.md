# Classificar uma imagem - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, vai enviar a imagem captada pela câmara para o serviço Custom Vision, para a classificar.

## Enviar imagens para o Custom Vision

O serviço Custom Vision tem um SDK de Python que pode utilizar para classificar imagens.

### Tarefa - enviar imagens para o Custom Vision

1. Abra a `fruit-quality-detector` pasta no VS Code. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que o ambiente virtual está em execução no terminal.

1. O SDK de Python para enviar imagens para o Custom Vision está disponível como pacote Pip. Instale-o com o seguinte comando:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Adicione as seguintes instruções de importação ao início do `app.py` ficheiro:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Isto importa alguns módulos das bibliotecas do Custom Vision: um para autenticar com a chave de previsão e outro que fornece uma classe de cliente de previsão capaz de chamar o Custom Vision.

1. Adicione o seguinte código ao fim do ficheiro:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Substitua `<prediction_url>` pelo URL que copiou da caixa de diálogo *URL de previsão* anteriormente nesta lição. Substitua `<prediction key>` pela chave de previsão que copiou da mesma caixa de diálogo.

1. O URL de previsão fornecido pela caixa de diálogo *URL de previsão* foi concebido para ser utilizado ao chamar diretamente o ponto final REST. O SDK de Python utiliza partes do URL em locais diferentes. Adicione o seguinte código para dividir este URL nas partes necessárias:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Isto divide o URL, extraindo o ponto final de `https://<location>.api.cognitive.microsoft.com`, o ID do projeto e o nome da iteração publicada.

1. Crie um objeto de previsão para efetuar a previsão com o seguinte código:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    O `prediction_credentials` envolve a chave de previsão. Estes elementos são depois utilizados para criar um objeto cliente de previsão que aponta para o ponto final.

1. Envie a imagem para o Custom Vision com o seguinte código:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Isto faz recuar a imagem até ao início e, em seguida, envia-a para o cliente de previsão.

1. Por fim, apresente os resultados com o seguinte código:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Isto percorre todas as previsões devolvidas e apresenta-as no terminal. As probabilidades devolvidas são números de vírgula flutuante entre 0 e 1: 0 corresponde a 0% de probabilidade de corresponder à etiqueta e 1 corresponde a 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Execute o código com a câmara apontada para alguma fruta, um conjunto de imagens adequado ou fruta visível na webcam, se estiver a utilizar hardware IoT virtual. A saída será apresentada na consola:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Poderá ver a imagem captada e estes valores no separador **Previsões** do Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pt-PT/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Pode encontrar este código na pasta [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ou [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 O programa classificador da qualidade da fruta foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->