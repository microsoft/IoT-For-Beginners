# Nasa picha - Vifaa pepe vya IoT

Katika sehemu hii ya somo, utaongeza kitambuzi cha kamera kwenye kifaa chako pepe cha IoT na kusoma picha kutoka kwake.

## Vifaa

Kifaa pepe cha IoT kitatumia kamera iliyoigwa ambayo hutuma picha kutoka kwenye faili au kamera yako ya wavuti.

### Ongeza kamera kwenye CounterFit

Ili kutumia kamera pepe, unahitaji kuiongeza kwenye programu ya CounterFit

#### Kazi - ongeza kamera kwenye CounterFit

Ongeza Kamera kwenye programu ya CounterFit.

1. Unda programu mpya ya Python kwenye kompyuta yako ndani ya folda inayoitwa `fruit-quality-detector` yenye faili moja inayoitwa `app.py` na mazingira pepe ya Python, kisha uongeze vifurushi vya CounterFit vya pip.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda na kusanidi mradi wa CounterFit wa Python katika somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Sakinisha kifurushi kingine cha Pip ili kusakinisha shim ya CounterFit inayoweza kuwasiliana na vitambuzi vya kamera kwa kuiga baadhi ya vipengele vya kifurushi cha [Picamera cha Pip](https://pypi.org/project/picamera/). Hakikisha unasakinisha hiki kutoka kwenye terminal huku mazingira pepe yakiwa yamewashwa.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Hakikisha programu ya wavuti ya CounterFit inaendeshwa

1. Unda kamera:

    1. Katika kisanduku cha *Unda kitambuzi* kilicho kwenye kidirisha cha *Vitambuzi* , menyua chini kisanduku cha *Aina ya kitambuzi* na uchague *Kamera*.

    1. Weka *Jina* kuwa `Picamera`

    1. Chagua kitufe cha **Ongeza** ili kuunda kamera

    ![Mipangilio ya kamera](../../../../../translated_images/sw/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera itaundwa na kuonekana kwenye orodha ya vitambuzi.

    ![Kamera iliyoundwa](../../../../../translated_images/sw/counterfit-camera.001ec52194c8ee5d.webp)

## Panga programu ya kamera

Sasa kifaa pepe cha IoT kinaweza kupangiwa programu ya kutumia kamera pepe.

### Kazi - panga programu ya kamera

Panga programu ya kifaa.

1. Hakikisha programu ya `fruit-quality-detector` imefunguliwa katika VS Code

1. Fungua faili ya `app.py` faili

1. Ongeza msimbo ufuatao juu ya faili ya `app.py` ili kuunganisha programu na CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ongeza msimbo ufuatao kwenye faili yako ya `app.py` :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Msimbo huu huleta baadhi ya maktaba zinazohitajika, ikijumuisha darasa la `PiCamera` kutoka kwenye maktaba ya counterfit_shims_picamera .

1. Ongeza msimbo ufuatao hapa chini ili kuanzisha kamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Msimbo huu huunda kipengee cha PiCamera na kuweka mwonekano kuwa 640x480. Ingawa miwonekano ya juu zaidi inatumika, kiainisha picha hufanya kazi na picha ndogo zaidi (227x227) kwa hiyo hakuna haja ya kunasa na kutuma picha kubwa zaidi.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Ongeza msimbo ufuatao hapa chini ili kunasa picha kama data ya mfumo wa jozi:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Msimbo huu huunda kipengee cha `BytesIO` cha kuhifadhi data ya mfumo wa jozi. Picha husomwa kutoka kwenye kamera kama faili ya JPEG na kuhifadhiwa kwenye kipengee hiki. Kipengee hiki kina kiashiria cha nafasi kinachoonyesha kilipo kwenye data, ili data zaidi iweze kuandikwa mwishoni ikihitajika. Kwa hiyo, mstari wa `image.seek(0)` hurudisha nafasi hii mwanzoni ili data yote iweze kusomwa baadaye.

1. Chini ya hapa, ongeza yafuatayo ili kuhifadhi picha kwenye faili:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Msimbo huu hufungua faili inayoitwa `image.jpg` kwa ajili ya kuandika, kisha husoma data yote kutoka kwenye kipengee cha `BytesIO` na kuiandika kwenye faili.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Sanidi picha ambayo kamera katika CounterFit itanasa. Unaweza kuweka *Chanzo* kuwa *Faili*, kisha upakie faili ya picha, au uweke *Chanzo* kuwa *Kamera ya Wavuti*, na picha zitanaswa kutoka kwenye kamera yako ya wavuti. Hakikisha umechagua kitufe cha **Weka** baada ya kuchagua picha au kamera yako ya wavuti.

    ![CounterFit ikiwa na faili iliyowekwa kama chanzo cha picha, na kamera ya wavuti ikionyesha mtu aliyeshika ndizi kwenye mwoneko awali wa kamera](../../../../../translated_images/sw/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Picha itanasa na kuhifadhiwa kama `image.jpg` kwenye folda ya sasa. Utaona faili hii kwenye kichunguzi cha VS Code. Chagua faili ili kuona picha. Ikiwa inahitaji kuzungushwa, sasisha mstari wa `camera.rotation = 0` ipasavyo na upige picha nyingine.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Programu yako ya kamera imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->