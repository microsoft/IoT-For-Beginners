# Capturar uma imagem - Hardware virtual de IoT

Nesta parte da lição, você adicionará um sensor de câmera ao seu dispositivo IoT virtual e lerá imagens dele.

## Hardware

O dispositivo IoT virtual usará uma câmera simulada que envia imagens de arquivos ou da sua webcam.

### Adicionar a câmera ao CounterFit

Para usar uma câmera virtual, você precisa adicionar uma ao aplicativo CounterFit

#### Tarefa - adicionar a câmera ao CounterFit

Adicione a câmera ao aplicativo CounterFit.

1. Crie um novo aplicativo Python no computador em uma pasta chamada `fruit-quality-detector` com um único arquivo chamado `app.py` e um ambiente virtual Python, e adicione os pacotes Pip do CounterFit.

    > ⚠️ Você pode consultar [as instruções para criar e configurar um projeto Python do CounterFit na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instale um pacote Pip adicional para instalar um shim do CounterFit que possa se comunicar com sensores de câmera, simulando algumas das funcionalidades do [pacote Pip Picamera](https://pypi.org/project/picamera/). Certifique-se de instalá-lo em um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Verifique se o aplicativo Web CounterFit está em execução

1. Crie uma câmera:

    1. Na caixa *Criar sensor* do painel *Sensores* , abra a lista da caixa *Tipo de sensor* e selecione *Câmera*.

    1. Defina *Nome* como `Picamera`

    1. Selecione o botão **Adicionar** para criar a câmera

    ![As configurações da câmera](../../../../../translated_images/pt-BR/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    A câmera será criada e aparecerá na lista de sensores.

    ![A câmera criada](../../../../../translated_images/pt-BR/counterfit-camera.001ec52194c8ee5d.webp)

## Programar a câmera

Agora, o dispositivo IoT virtual pode ser programado para usar a câmera virtual.

### Tarefa - programar a câmera

Programe o dispositivo.

1. Verifique se o aplicativo `fruit-quality-detector` está aberto no VS Code

1. Abra o arquivo `app.py` arquivo

1. Adicione o seguinte código ao início de `app.py` para conectar o aplicativo ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código ao seu `app.py` arquivo:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Este código importa algumas bibliotecas necessárias, incluindo a classe `PiCamera` da biblioteca counterfit_shims_picamera .

1. Adicione o seguinte código abaixo para inicializar a câmera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Este código cria um objeto PiCamera e define a resolução como 640x480. Embora haja suporte a resoluções mais altas, o classificador de imagens funciona com imagens muito menores (227x227) portanto, não é necessário capturar e enviar imagens maiores.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Adicione o seguinte código abaixo para capturar a imagem como dados binários:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Este código cria um objeto `BytesIO` para armazenar dados binários. A imagem é lida da câmera como um arquivo JPEG e armazenada neste objeto. Este objeto tem um indicador de posição que registra onde ele está nos dados, para que mais dados possam ser gravados no final, se necessário. Por isso, a linha `image.seek(0)` move essa posição de volta ao início para que todos os dados possam ser lidos depois.

1. Abaixo disso, adicione o seguinte código para salvar a imagem em um arquivo:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Este código abre um arquivo chamado `image.jpg` para gravação, depois lê todos os dados do objeto `BytesIO` e os grava no arquivo.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configure a imagem que a câmera no CounterFit capturará. Você pode definir a *Fonte* como *Arquivo*, e carregar um arquivo de imagem, ou definir a *Fonte* como *WebCam*, e as imagens serão capturadas pela sua webcam. Certifique-se de selecionar o botão **Definir** depois de selecionar uma imagem ou sua webcam.

    ![CounterFit com um arquivo definido como fonte da imagem e uma webcam selecionada, mostrando na pré-visualização uma pessoa segurando uma banana](../../../../../translated_images/pt-BR/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Uma imagem será capturada e salva como `image.jpg` na pasta atual. Você verá esse arquivo no explorador do VS Code. Selecione o arquivo para visualizar a imagem. Se ela precisar ser girada, atualize a linha `camera.rotation = 0` conforme necessário e tire outra foto.

> 💁 Você pode encontrar este código na pasta [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 O programa da câmera funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->