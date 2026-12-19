# Kutsuge objektituvastit oma IoT-seadmest – virtuaalne IoT-riistvara ja Raspberry Pi

Kui objektituvasti on avaldatud, saab seda kasutada teie IoT-seadmest.

## Kopeerige pildiklassifikaatori projekt

Suurem osa teie laoseisutuvastist on sama mis pildiklassifikaator, mille lõite eelmises õppetunnis.

### Ülesanne – pildiklassifikaatori projekti kopeerimine

1. Looge kaust nimega `stock-counter` kas oma arvutis, kui kasutate virtuaalset IoT-seadet, või Raspberry Pi-s. Kui kasutate virtuaalset IoT-seadet, seadistage kindlasti virtuaalkeskkond.

1. Seadistage kaamera riistvara.

    * Kui kasutate Raspberry Pi-d, peate paigaldama PiCamera. Võiksite ka kinnitada kaamera ühte kindlasse asendisse, näiteks riputades kaabli üle karbi või purgi või kinnitades kaamera kahepoolse teibiga karbi külge.
    * Kui kasutate virtuaalset IoT-seadet, peate installima CounterFiti ja CounterFit PyCamera shim-i. Kui kasutate üksikpilte, jäädvustage mõned pildid, mida objektituvasti pole veel näinud. Kui kasutate veebikaamerat, veenduge, et see oleks paigutatud nii, et tuvastatav laovaru jääks vaatevälja.

1. Järgige samu samme nagu [tootmisprojekti 2. õppetunnis](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kaamerast piltide jäädvustamiseks.

1. Järgige samu samme nagu [tootmisprojekti 2. õppetunnis](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pildiklassifikaatori käivitamiseks. Suurem osa sellest koodist on objektide tuvastamiseks taaskasutatav.

## Muutke kood klassifikaatorist pildituvastiks

Piltide klassifitseerimiseks kasutatud kood on väga sarnane objektide tuvastamise koodiga. Peamine erinevus on Custom Vision SDK meetodis ja selle kutse tulemustes.

### Ülesanne – muutke kood klassifikaatorist pildituvastiks

1. Kustutage kolm koodirida, mis klassifitseerivad pildi ja töötlevad ennustusi:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Eemaldage need kolm rida.

1. Lisage pildil olevate objektide tuvastamiseks järgmine kood:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    See kood kutsub välja `detect_image` meetodi ennustajas, et käivitada objektituvasti. Seejärel kogub see kokku kõik ennustused, mille tõenäosus ületab lävendi, ja prindib need konsooli.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Käivitage see kood. See jäädvustab pildi, saadab selle objektituvastile ja prindib tuvastatud objektid. Kui kasutate virtuaalset IoT-seadet, veenduge, et CounterFitis oleks määratud sobiv pilt või valitud meie veebikaamera. Kui kasutate Raspberry Pi-d, veenduge, et kaamera oleks suunatud riiulil olevatele objektidele.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Võimalik, et peate muutma `threshold` oma piltide jaoks sobivaks väärtuseks.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/et/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Selle koodi leiate [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) või [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) kaustast.

Teie laoseisu loendamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->