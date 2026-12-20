# Kumuha ng larawan - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng sensor ng camera sa iyong virtual na IoT device at magbabasa ng mga larawan mula rito.

## Hardware

Gagamit ang virtual na IoT device ng simulated na camera na nagpapadala ng mga larawan mula sa mga file o mula sa iyong webcam.

### Idagdag ang camera sa CounterFit

Para gumamit ng virtual na camera, kailangan mo itong idagdag sa CounterFit app

#### Gawain - idagdag ang camera sa CounterFit

Idagdag ang Camera sa CounterFit app.

1. Gumawa ng bagong Python app sa iyong computer sa isang folder na tinatawag na `fruit-quality-detector` na may iisang file na tinatawag na `app.py` at Python virtual environment, at idagdag ang mga CounterFit pip package.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa at pag-set up ng CounterFit Python project sa aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Mag-install ng karagdagang Pip package upang mag-install ng CounterFit shim na makakausap sa mga sensor ng Camera sa pamamagitan ng pagtulad sa ilan sa mga [Picamera Pip package](https://pypi.org/project/picamera/). Tiyaking ini-install mo ito mula sa terminal na aktibo ang virtual environment.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Tiyaking tumatakbo ang CounterFit web app

1. Gumawa ng camera:

    1. Sa *kahon ng paggawa ng sensor* sa pane ng *mga sensor* buksan ang drop-down na kahon ng *uri ng sensor* at piliin ang *Camera*.

    1. Itakda ang *Pangalan* sa `Picamera`

    1. Piliin ang button na **Idagdag** upang gawin ang camera

    ![Mga setting ng camera](../../../../../translated_images/tl/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Gagawin ang camera at lalabas ito sa listahan ng mga sensor.

    ![Ginawang camera](../../../../../translated_images/tl/counterfit-camera.001ec52194c8ee5d.webp)

## I-program ang camera

Maaari nang i-program ang virtual na IoT device upang gamitin ang virtual na camera.

### Gawain - i-program ang camera

I-program ang device.

1. Tiyaking nakabukas ang app na `fruit-quality-detector` sa VS Code

1. Buksan ang file na `app.py` file

1. Idagdag ang sumusunod na code sa itaas ng `app.py` upang ikonekta ang app sa CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Idagdag ang sumusunod na code sa iyong `app.py` file:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Ini-import ng code na ito ang ilang kinakailangang library, kabilang ang `PiCamera` klase mula sa counterfit_shims_picamera library.

1. Idagdag ang sumusunod na code sa ibaba nito upang simulan ang camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Gumagawa ang code na ito ng PiCamera object at itinatakda ang resolution sa 640x480. Bagama't sinusuportahan ang mas matataas na resolution, mas maliliit na larawan ang ginagamit ng image classifier (227x227) kaya hindi kailangang kumuha at magpadala ng mas malalaking larawan.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Idagdag ang sumusunod na code sa ibaba nito upang kunin ang larawan bilang binary data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Lumilikha ang code na ito ng `BytesIO` object para mag-imbak ng binary data. Binabasa ang larawan mula sa camera bilang JPEG file at iniimbak sa object na ito. May pananda ng posisyon ang object na ito upang malaman kung nasaan ito sa data, kaya maaaring magsulat ng karagdagang data sa dulo kung kinakailangan. Samakatuwid, ibinabalik ng linya na `image.seek(0)` ang posisyong ito sa simula upang mabasa ang lahat ng data sa susunod.

1. Sa ibaba nito, idagdag ang sumusunod upang i-save ang larawan sa isang file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Binubuksan ng code na ito ang file na tinatawag na `image.jpg` para sa pagsusulat, pagkatapos ay binabasa ang lahat ng data mula sa `BytesIO` object at isinusulat iyon sa file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. I-configure ang larawang kukunan ng camera sa CounterFit. Maaari mong itakda ang *Pinagmulan* sa *File*, at pagkatapos ay mag-upload ng image file, o itakda ang *Pinagmulan* sa *WebCam*, at kukunan ang mga larawan mula sa iyong webcam. Tiyaking pipiliin mo ang button na **Itakda** pagkatapos pumili ng larawan o ng iyong webcam.

    ![CounterFit na may file na nakatakda bilang pinagmulan ng larawan, at webcam na nagpapakita sa preview ng isang taong may hawak na saging](../../../../../translated_images/tl/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Kukunan ang isang larawan at ise-save ito bilang `image.jpg` sa kasalukuyang folder. Makikita mo ang file na ito sa VS Code explorer. Piliin ang file upang makita ang larawan. Kung kailangan itong paikutin, baguhin ang linya na `camera.rotation = 0` kung kinakailangan at kumuha ng panibagong larawan.

> 💁 Makikita mo ang code na ito sa folder na [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Matagumpay ang iyong camera program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->