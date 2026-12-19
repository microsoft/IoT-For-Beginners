# Call ya object detector from ya IoT device - Virtual IoT Hardware and Raspberry Pi

Once dem don publish ya object detector, you fit use am from ya IoT device.

## Copy di image classifier project

Most part of ya stock detector na di same as di image classifier wey you create for one previous lesson.

### Task - copy di image classifier project

1. Create one folder wey dem call `stock-counter` either for ya computer if you dey use virtual IoT device, or for ya Raspberry Pi. If you dey use virtual IoT device, make sure say you set up virtual environment.

1. Set up di camera hardware.

    * If you dey use Raspberry Pi, you go need install di PiCamera. You fit also want make di camera stay for one position, for example, hang di cable over box or can, or use double-sided tape hold di camera for box.
    * If you dey use virtual IoT device, you go need install CounterFit and di CounterFit PyCamera shim. If you wan use still images, capture some images wey ya object detector never see before. If you wan use ya web cam, make sure say e dey position well to see di stock wey you dey detect.

1. Do di same steps wey dey for [lesson 2 of di manufacturing project](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) to capture images from di camera.

1. Do di same steps wey dey for [lesson 2 of di manufacturing project](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) to call di image classifier. You go reuse most of dis code to detect objects.

## Change di code from classifier to image detector

Di code wey you use to classify images dey very similar to di code to detect objects. Di main difference na di method wey dem call for di Custom Vision SDK, and di results from di call.

### Task - change di code from classifier to image detector

1. Delete di three lines of code wey classify di image and process di predictions:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Remove dese three lines.

1. Add dis code to detect objects for di image:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Dis code dey call di `detect_image` method for di predictor to run di object detector. E then gather all di predictions wey get probability wey pass one threshold, and print dem for di console.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Run dis code and e go capture one image, send am to di object detector, and print di objects wey e detect. If you dey use virtual IoT device, make sure say appropriate image dey set for CounterFit, or say we select ya web cam. If you dey use Raspberry Pi, make sure say ya camera dey point to objects for one shelf.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 You fit need adjust di `threshold` to one value wey fit ya images.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pcm/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 You fit find dis code for di [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) or [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) folder.

😀 Ya stock counter program don work successfully!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->