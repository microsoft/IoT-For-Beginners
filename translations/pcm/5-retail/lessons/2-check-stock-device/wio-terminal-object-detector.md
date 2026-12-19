# Call your object detector from your IoT device - Wio Terminal

Once dem don publish your object detector, you fit use am from your IoT device.

## Copy the image classifier project

Most part of your stock detector na the same as the image classifier wey you create for one earlier lesson.

### Task - copy the image classifier project

1. Connect your ArduCam to your Wio Terminal, follow the steps from [lesson 2 of the manufacturing project](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    You fit also want make the camera stay one position, for example, hang the cable over one box or tin, or use double-sided tape hold the camera to one box.

1. Create one brand-new Wio Terminal project with PlatformIO. Call this project `stock-counter`.

1. Repeat the steps from [lesson 2 of the manufacturing project](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) to capture images from the camera.

1. Repeat the steps from [lesson 2 of the manufacturing project](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) to call the image classifier. You go reuse most of this code to detect objects.

## Change the code from classifier to image detector

The code wey you use classify images dey very similar to the code to detect objects. The main difference na the URL wey you call, wey you get from Custom Vision, and the results of the call.

### Task - change the code from classifier to image detector

1. Add the following include directive for the top of the `main.cpp` file:

    ```cpp
    #include <vector>
    ```

1. Rename the `classifyImage` function to `detectStock`, both the function name and the call inside the `buttonPressed` function.

1. Above the `detectStock` function, declare one threshold to filter out any detections wey get low probability:

    ```cpp
    const float threshold = 0.3f;
    ```

    Unlike image classifier wey dey return only one result for each tag, the object detector go return plenty results, so you need filter out any wey get low probability.

1. Above the `detectStock` function, declare one function to process the predictions:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    This one dey take list of predictions and print dem for the serial monitor.

1. Inside the `detectStock` function, replace wetin dey inside the `for` loop wey dey loop through the predictions with this:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    This one dey loop through the predictions and compare the probability with the threshold. E go add all predictions wey get probability higher than the threshold to one `list` and pass am to the `processPredictions` function.

1. Upload and run your code. Point the camera to objects for shelf and press the C button. You go see the output for the serial monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 You fit need adjust the `threshold` to one value wey go suit your images.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pcm/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 You fit find this code for the [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) folder.

😀 Your stock counter program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->