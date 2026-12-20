# Contar o stock a partir do seu dispositivo IoT - Hardware IoT virtual e Raspberry Pi

Pode utilizar-se uma combinação das previsões e das respetivas caixas delimitadoras para contar o stock numa imagem

## Mostrar caixas delimitadoras

Como passo útil de depuração, pode não só imprimir as caixas delimitadoras, como também desenhá-las na imagem que foi guardada no disco quando uma imagem foi captada.

### Tarefa - imprimir as caixas delimitadoras

1. Certifique-se de que o `stock-counter` projeto está aberto no VS Code e que o ambiente virtual está ativado, caso esteja a utilizar um dispositivo IoT virtual.

1. Altere a `print` instrução no `for` ciclo para o seguinte, de modo a imprimir as caixas delimitadoras na consola:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Execute a aplicação com a câmara apontada para algum stock numa prateleira. As caixas delimitadoras serão impressas na consola, com valores de esquerda, topo, largura e altura entre 0 e 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tarefa - desenhar caixas delimitadoras na imagem

1. O pacote Pip [Pillow](https://pypi.org/project/Pillow/) pode ser utilizado para desenhar em imagens. Instale-o com o seguinte comando:

    ```sh
    pip3 install pillow
    ```

    Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que executa isto a partir do ambiente virtual ativado.

1. Adicione a seguinte instrução de importação ao início do `app.py` ficheiro:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Isto importa o código necessário para editar a imagem.

1. Adicione o seguinte código ao fim do `app.py` ficheiro:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Este código abre a imagem guardada anteriormente para edição. Em seguida, percorre as previsões para obter as caixas delimitadoras e calcula a coordenada do canto inferior direito utilizando os valores da caixa delimitadora entre 0 e 1. Estes são depois convertidos em coordenadas da imagem, multiplicando-os pela dimensão correspondente da imagem. Por exemplo, se o valor da esquerda fosse 0,5 numa imagem com 600 píxeis de largura, seria convertido em 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Execute a aplicação com a câmara apontada para algum stock numa prateleira. Verá o `image.jpg` ficheiro no explorador do VS Code e poderá selecioná-lo para ver as caixas delimitadoras.

    ![4 latas de concentrado de tomate, cada uma com uma caixa delimitadora](../../../../../translated_images/pt-PT/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Contar o stock

Na imagem acima, as caixas delimitadoras sobrepõem-se ligeiramente. Se esta sobreposição fosse muito maior, as caixas delimitadoras poderiam indicar o mesmo objeto. Para contar corretamente os objetos, é necessário ignorar as caixas com uma sobreposição significativa.

### Tarefa - contar o stock ignorando a sobreposição

1. O pacote Pip [Shapely](https://pypi.org/project/Shapely/) pode ser utilizado para calcular a interseção. Se estiver a utilizar um Raspberry Pi, terá primeiro de instalar uma dependência de biblioteca:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Instale o pacote Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que executa isto a partir do ambiente virtual ativado.

1. Adicione a seguinte instrução de importação ao início do `app.py` ficheiro:

    ```python
    from shapely.geometry import Polygon
    ```

    Isto importa o código necessário para criar polígonos e calcular a sobreposição.

1. Acima do código que desenha as caixas delimitadoras, adicione o seguinte código:

    ```python
    overlap_threshold = 0.20
    ```

    Isto define a percentagem de sobreposição permitida antes de as caixas delimitadoras serem consideradas o mesmo objeto. 0,20 define uma sobreposição de 20%.

1. Para calcular a sobreposição utilizando Shapely, é necessário converter as caixas delimitadoras em polígonos Shapely. Adicione a seguinte função para o fazer:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Isto cria um polígono utilizando a caixa delimitadora de uma previsão.

1. A lógica para remover objetos sobrepostos consiste em comparar todas as caixas delimitadoras e, se algum par de previsões tiver caixas delimitadoras com uma sobreposição superior ao limite, eliminar uma das previsões. Para comparar todas as previsões, compara-se a previsão 1 com a 2, a 3, a 4, etc., e depois a 2 com a 3, a 4, etc. O código seguinte faz isso:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    A sobreposição é calculada utilizando o método `Polygon.intersection` do Shapely, que devolve um polígono correspondente à sobreposição. Em seguida, calcula-se a área deste polígono. Este limite de sobreposição não é um valor absoluto: tem de corresponder a uma percentagem da caixa delimitadora. Por isso, encontra-se a caixa delimitadora mais pequena e utiliza-se o limite de sobreposição para calcular a área máxima da sobreposição que não excede a percentagem definida para a caixa delimitadora mais pequena. Se a sobreposição ultrapassar esse valor, a previsão é marcada para eliminação.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Execute a aplicação com a câmara apontada para algum stock numa prateleira. O resultado indicará o número de caixas delimitadoras sem sobreposições que excedam o limite. Experimente ajustar o `overlap_threshold` valor para ver previsões a serem ignoradas.

> 💁 Pode encontrar este código na pasta [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ou na pasta [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 O seu programa de contagem de stock foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->