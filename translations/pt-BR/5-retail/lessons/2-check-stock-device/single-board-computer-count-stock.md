# Conte o estoque com seu dispositivo IoT - Hardware IoT virtual e Raspberry Pi

Uma combinação das previsões e de suas caixas delimitadoras pode ser usada para contar o estoque em uma imagem

## Mostrar caixas delimitadoras

Como uma etapa útil de depuração, você pode não apenas imprimir as caixas delimitadoras, mas também desenhá-las na imagem gravada no disco quando uma imagem foi capturada.

### Tarefa - imprimir as caixas delimitadoras

1. Certifique-se de que o `stock-counter` projeto esteja aberto no VS Code e que o ambiente virtual esteja ativado, se você estiver usando um dispositivo IoT virtual.

1. Altere a `print` instrução no `for` loop para o seguinte, para imprimir as caixas delimitadoras no console:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Execute o aplicativo com a câmera apontada para algum estoque em uma prateleira. As caixas delimitadoras serão impressas no console, com valores de esquerda, topo, largura e altura entre 0 e 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tarefa - desenhar caixas delimitadoras na imagem

1. O pacote Pip [Pillow](https://pypi.org/project/Pillow/) pode ser usado para desenhar em imagens. Instale-o com o seguinte comando:

    ```sh
    pip3 install pillow
    ```

    Se você estiver usando um dispositivo IoT virtual, execute isso dentro do ambiente virtual ativado.

1. Adicione a seguinte instrução de importação ao início do `app.py` arquivo:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Isso importa o código necessário para editar a imagem.

1. Adicione o seguinte código ao final do `app.py` arquivo:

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

    Este código abre a imagem que foi salva anteriormente para edição. Em seguida, percorre as previsões obtendo as caixas delimitadoras e calcula a coordenada do canto inferior direito usando os valores da caixa delimitadora entre 0 e 1. Depois, elas são convertidas em coordenadas da imagem multiplicando-as pela dimensão correspondente da imagem. Por exemplo, se o valor da esquerda fosse 0,5 em uma imagem com 600 pixels de largura, ele seria convertido em 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Execute o aplicativo com a câmera apontada para algum estoque em uma prateleira. Você verá o `image.jpg` arquivo no explorador do VS Code e poderá selecioná-lo para ver as caixas delimitadoras.

    ![4 latas de extrato de tomate com caixas delimitadoras ao redor de cada lata](../../../../../translated_images/pt-BR/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Contar o estoque

Na imagem mostrada acima, as caixas delimitadoras apresentam uma pequena sobreposição. Se essa sobreposição fosse muito maior, as caixas delimitadoras poderiam indicar o mesmo objeto. Para contar os objetos corretamente, é necessário ignorar as caixas com uma sobreposição significativa.

### Tarefa - contar o estoque ignorando a sobreposição

1. O pacote Pip [Shapely](https://pypi.org/project/Shapely/) pode ser usado para calcular a interseção. Se você estiver usando um Raspberry Pi, precisará instalar primeiro uma dependência de biblioteca:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Instale o pacote Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Se você estiver usando um dispositivo IoT virtual, execute isso dentro do ambiente virtual ativado.

1. Adicione a seguinte instrução de importação ao início do `app.py` arquivo:

    ```python
    from shapely.geometry import Polygon
    ```

    Isso importa o código necessário para criar polígonos e calcular a sobreposição.

1. Acima do código que desenha as caixas delimitadoras, adicione o seguinte código:

    ```python
    overlap_threshold = 0.20
    ```

    Isso define a porcentagem de sobreposição permitida antes que as caixas delimitadoras sejam consideradas o mesmo objeto. 0.20 define uma sobreposição de 20%.

1. Para calcular a sobreposição usando Shapely, as caixas delimitadoras precisam ser convertidas em polígonos Shapely. Adicione a seguinte função para fazer isso:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Isso cria um polígono usando a caixa delimitadora de uma previsão.

1. A lógica para remover objetos sobrepostos envolve comparar todas as caixas delimitadoras e, se algum par de previsões tiver caixas delimitadoras que se sobreponham acima do limite, excluir uma das previsões. Para comparar todas as previsões, compare a previsão 1 com 2, 3, 4 etc., depois 2 com 3, 4 etc. O código a seguir faz isso:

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

    A sobreposição é calculada usando o método `Polygon.intersection` do Shapely, que retorna um polígono correspondente à sobreposição. Em seguida, a área é calculada a partir desse polígono. Esse limite de sobreposição não é um valor absoluto: ele precisa ser uma porcentagem da caixa delimitadora. Portanto, encontra-se a menor caixa delimitadora e usa-se o limite de sobreposição para calcular qual área de sobreposição não excede a porcentagem limite da menor caixa delimitadora. Se a sobreposição exceder esse valor, a previsão será marcada para exclusão.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Execute o aplicativo com a câmera apontada para algum estoque em uma prateleira. A saída indicará o número de caixas delimitadoras sem sobreposições que excedam o limite. Tente ajustar o valor `overlap_threshold` para ver previsões sendo ignoradas.

> 💁 Você pode encontrar este código na pasta [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ou na pasta [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Seu programa contador de estoque foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->