# Piga picha - Raspberry Pi

Katika sehemu hii ya somo, utaongeza kihisi cha kamera kwenye Raspberry Pi yako, na kusoma picha kutoka humo.

## Vifaa

Raspberry Pi inahitaji kamera.

Kamera utakayotumia ni [Moduli ya Kamera ya Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/). Kamera hii imeundwa kufanya kazi na Raspberry Pi na huunganishwa kupitia kiunganishi maalum kwenye Pi.

> 💁 Kamera hii hutumia [Kiolesura cha Mfululizo cha Kamera, itifaki ya Muungano wa Kiolesura cha Kichakataji cha Sekta ya Simu](https://wikipedia.org/wiki/Camera_Serial_Interface), inayojulikana kama MIPI-CSI. Hii ni itifaki maalum ya kutuma picha

## Unganisha kamera

Kamera inaweza kuunganishwa kwenye Raspberry Pi kwa kutumia kebo bapa.

### Kazi - unganisha kamera

![Kamera ya Raspberry Pi](../../../../../translated_images/sw/pi-camera-module.4278753c31bd6e75.webp)

1. Zima Pi.

1. Unganisha kebo bapa iliyokuja na kamera kwenye kamera. Ili kufanya hivyo, vuta kwa upole klipu ya plastiki nyeusi kwenye kishikiliaji ili itoke kidogo, kisha telezesha kebo ndani ya tundu, upande wa bluu ukiwa umeelekea upande mwingine wa lenzi, na mistari ya pini za chuma ikiwa imeelekea kwenye lenzi. Ikishaingia kabisa, sukuma klipu ya plastiki nyeusi irudi mahali pake.

    Unaweza kupata uhuishaji unaoonyesha jinsi ya kufungua klipu na kuingiza kebo katika nyaraka za [Mwongozo wa Kuanza na Moduli ya Kamera ya Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Kebo bapa ikiwa imeingizwa kwenye moduli ya kamera](../../../../../translated_images/sw/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Ondoa Grove Base Hat kutoka kwenye Pi.

1. Pitisha kebo bapa kwenye nafasi ya kamera kwenye Grove Base Hat. Hakikisha upande wa bluu wa kebo umeelekea kwenye milango ya analogi iliyoandikwa **A0**, **A1** n.k.

    ![Kebo bapa ikipita kwenye Grove Base Hat](../../../../../translated_images/sw/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Ingiza kebo bapa kwenye mlango wa kamera kwenye Pi. Tena, inua klipu ya plastiki nyeusi, ingiza kebo, kisha sukuma klipu irudi ndani. Upande wa bluu wa kebo unapaswa kuelekea kwenye milango ya USB na ethaneti.

    ![Kebo bapa ikiwa imeunganishwa kwenye tundu la kamera kwenye Pi](../../../../../translated_images/sw/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Rudisha Grove Base Hat mahali pake

## Panga kamera

Sasa Raspberry Pi inaweza kupangiwa kutumia kamera kwa kutumia maktaba ya Python ya [PiCamera](https://pypi.org/project/picamera/) .

### Kazi - washa hali ya kamera ya zamani

Kwa bahati mbaya, kutolewa kwa Raspberry Pi OS Bullseye kulibadilisha programu ya kamera iliyokuja na mfumo wa uendeshaji, na hivyo PiCamera haifanyi kazi tena kwa chaguomsingi. Kuna mbadala unaotengenezwa, unaoitwa PiCamera2, lakini bado hauko tayari kutumiwa.

Kwa sasa, unaweza kuweka Pi yako katika hali ya kamera ya zamani ili PiCamera ifanye kazi. Tundu la kamera pia limezimwa kwa chaguomsingi, lakini kuwasha programu ya kamera ya zamani kuliwasha tundu hilo kiotomatiki.

1. Washa Pi na usubiri iwake

1. Fungua VS Code moja kwa moja kwenye Pi, au uunganishe kupitia kiendelezi cha Remote SSH.

1. Tekeleza amri zifuatazo kutoka kwenye terminal yako:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Hii itabadilisha mpangilio ili kuwezesha programu ya kamera ya zamani, kisha itawasha upya Pi ili mabadiliko hayo yaanze kutumika.

1. Subiri Pi iwake upya, kisha ufungue tena VS Code.

### Kazi - panga kamera

Panga kifaa.

1. Kutoka kwenye terminal, unda folda mpya katika `pi` saraka ya nyumbani ya mtumiaji inayoitwa `fruit-quality-detector`. Unda faili katika folda hii inayoitwa `app.py`.

1. Fungua folda hii katika VS Code

1. Ili kuwasiliana na kamera, unaweza kutumia maktaba ya Python ya PiCamera. Sakinisha kifurushi cha Pip kwa amri ifuatayo:

    ```sh
    pip3 install picamera
    ```

1. Ongeza msimbo ufuatao kwenye faili yako ya `app.py` :

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Msimbo huu huleta baadhi ya maktaba zinazohitajika, ikijumuisha maktaba ya `PiCamera` .

1. Ongeza msimbo ufuatao hapa chini ili kuwasha kamera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Msimbo huu huunda kitu cha PiCamera na kuweka mwonekano kuwa 640x480. Ingawa miwonekano ya juu zaidi inatumika (hadi 3280x2464), kiainishaji picha hufanya kazi kwa picha ndogo zaidi (227x227) kwa hiyo hakuna haja ya kupiga na kutuma picha kubwa zaidi.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/sw/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kamera huchukua sekunde chache kuanza, kwa hiyo `time.sleep(2)`

1. Ongeza msimbo ufuatao hapa chini ili kupiga picha kama data ya mfumo wa jozi:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Msimbo huu huunda kitu cha `BytesIO` cha kuhifadhi data ya mfumo wa jozi. Picha husomwa kutoka kwenye kamera kama faili ya JPEG na kuhifadhiwa kwenye kitu hiki. Kitu hiki kina kiashiria cha nafasi kinachoonyesha kilipo ndani ya data, ili data zaidi iweze kuandikwa mwishoni ikihitajika. Kwa hiyo, mstari wa `image.seek(0)` hurejesha nafasi hii mwanzoni ili data yote iweze kusomwa baadaye.

1. Chini ya hapo, ongeza yafuatayo ili kuhifadhi picha kwenye faili:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Msimbo huu hufungua faili inayoitwa `image.jpg` kwa ajili ya kuandikiwa, kisha husoma data yote kutoka kwenye kitu cha `BytesIO` na kuiandika kwenye faili.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Elekeza kamera kwenye kitu fulani na utekeleze msimbo huu.

1. Picha itapigwa na kuhifadhiwa kama `image.jpg` katika folda ya sasa. Utaiona faili hii kwenye kichunguzi cha VS Code. Chagua faili ili kuona picha. Ikiwa inahitaji kuzungushwa, sasisha mstari wa `camera.rotation = 0` kama inavyohitajika na upige picha nyingine.

> 💁 Unaweza kupata msimbo huu katika folda ya [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Programu yako ya kamera imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->