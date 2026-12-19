# Check fruit quality from IoT device

![Sketchnote wey show wetin this lesson cover](../../../../../translated_images/pcm/lesson-16.215daf18b00631fb.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click the image make e big pass.

## Quiz before class

[Quiz before class](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introduction

For the last lesson, you learn about image classifiers, and how to train dem to detect good and bad fruit. To use this image classifier for IoT application, you need fit capture image with some kind camera, and send the image go cloud make dem classify am.

For this lesson, you go learn about camera sensors, and how to use dem with IoT device to capture image. You go also learn how to call the image classifier from your IoT device.

For this lesson we go cover:

* [Camera sensors](#camera-sensors)
* [Capture image with IoT device](#capture-an-image-using-an-iot-device)
* [Publish your image classifier](#publish-your-image-classifier)
* [Classify images from your IoT device](#classify-images-from-your-iot-device)
* [Improve the model](#Improve-the-model)

## Camera sensors

As the name show, camera sensors na cameras wey you fit connect to your IoT device. Dem fit take still images, or capture video wey dey stream. Some go return raw image data, while others go compress the image data enter image file like JPEG or PNG. Usually, cameras wey dey work with IoT devices dey much smaller and get lower resolution pass wetin you fit don use before, but you fit get high-resolution cameras wey fit match top-end phones. You fit get all kinds of interchangeable lenses, different camera setups, infra-red thermal cameras, or UV cameras.

![Light from one scene dey pass through lens and focus on CMOS sensor](../../../../../translated_images/pcm/cmos-sensor.75f9cd74decb1371.webp)

Most camera sensors dey use image sensors wey each pixel na photodiode. Lens dey focus the image onto the image sensor, and thousands or millions of photodiodes dey detect the light wey fall on each one, and record am as pixel data.

> 💁 Lenses dey turn images upside down, then the camera sensor dey flip the image back the correct way. Na so e be for your eyes too - wetin you dey see dey detected upside down for the back of your eye, and your brain dey correct am.

> 🎓 Dem dey call the image sensor Active-Pixel Sensor (APS), and the most popular kind of APS na complementary metal-oxide semiconductor sensor, or CMOS. You fit don hear dem use the term CMOS sensor for camera sensors.

Camera sensors na digital sensors; dem dey send image data as digital data, usually with help from library wey dey provide the communication. Cameras dey connect with protocols like SPI so dem fit send plenty data - images big pass single numbers from sensor like temperature sensor by far.

✅ Wetin be the limits wey dey affect image size for IoT devices? Think about the limits, especially for microcontroller hardware.

## Capture image with IoT device

You fit use your IoT device capture image make dem classify am.

### Task - capture image with IoT device

Follow the guide wey concern your device to capture image with your IoT device:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Single-board computer - Raspberry Pi](pi-camera.md)
* [Single-board computer - Virtual device](virtual-device-camera.md)

## Publish your image classifier

You train your image classifier for the last lesson. Before you fit use am from your IoT device, you need publish the model.

### Model iterations

When your model dey train for the last lesson, you fit don notice say the **Performance** tab dey show iterations for one side. When you first train the model, you for don see *Iteration 1* as e dey train. When you improve the model with the prediction images, you for don see *Iteration 2* as e dey train.

Every time you train the model, you go get new iteration. Na one way to keep track of the different versions of your model wey you train with different datasets. When you do **Quick Test**, you go see dropdown wey you fit use choose the iteration, so you fit compare the results for different iterations.

When you don satisfied with one iteration, you fit publish am make external applications fit use am. This way, your devices fit dey use one published version, while you dey work on new version across different iterations, then publish am when you don satisfied with am.

### Task - publish one iteration

Dem dey publish iterations from the Custom Vision portal.

1. Open the Custom Vision portal for [CustomVision.ai](https://customvision.ai) and sign in if e no dey open already. Then open your `fruit-quality-detector` project.

1. Choose the **Performance** tab from the options for top

1. Choose the newest iteration from the *Iterations* list for one side

1. Choose the **Publish** button for the iteration

    ![The publish button](../../../../../translated_images/pcm/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. For the *Publish Model* dialog, set the *Prediction resource* to the `fruit-quality-detector-prediction` resource wey you create for the last lesson. Leave the name as `Iteration2`, then choose the **Publish** button.

1. After you publish am, choose the **Prediction URL** button. E go show details about the prediction API, and you go need dem to call the model from your IoT device. Dem label the lower section *If you get image file*, and na these details you want. Copy the URL wey e show; e go look something like:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Where `<location>` na the location wey you use when you create your custom vision resource, and `<id>` na long ID wey dem make from letters and numbers.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pcm/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ When dem publish new iteration, e go get different name. How you think you fit change the iteration wey IoT device dey use?

## Classify images from your IoT device

Now you fit use these connection details to call the image classifier from your IoT device.

### Task - classify images from your IoT device

Follow the guide wey concern your device to classify images with your IoT device:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-classify-image.md)

## Improve the model

You fit notice say the results wey you get when you use camera wey connect to your IoT device no match wetin you expect. The predictions no dey always accurate like when you use images wey you upload from your computer. Na because dem train the model with different data from the one dem dey use for predictions.

To get the best results from image classifier, you go want train the model with images wey resemble the images dem dey use for predictions as much as possible. For example, if you use your phone camera to capture images for training, the image quality, sharpness, and colour go different from camera wey connect to IoT device.

![Two banana pictures: one get low resolution and poor lighting from IoT device, the other get high resolution and good lighting from phone](../../../../../translated_images/pcm/banana-picture-compare.174df164dc326a42.webp)

For the image wey dey above, dem take the banana picture for left with Raspberry Pi Camera, while dem take the one for right of the same banana for the same place with iPhone. You fit notice the difference for quality - the iPhone picture sharp pass, get brighter colours and more contrast.

✅ Wetin else fit make the images wey your IoT device capture get wrong predictions? Think about the kind place wey person fit use IoT device, and wetin fit affect the image wey e capture.

To improve the model, you fit train am again with images wey your IoT device capture.

### Task - improve the model

1. Use your IoT device classify plenty images of ripe and unripe fruit.

1. For Custom Vision portal, train the model again with the images wey dey for *Predictions* tab.

    > ⚠️ If you need am, you fit check [the instructions for training your classifier again for lesson 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. If your images look very different from the original ones dem use to train, you fit delete all the original images by selecting dem for the *Training Images* tab and selecting the **Delete** button. To select image, move your cursor over am and tick go show; select the tick to select or deselect the image.

1. Train new iteration of the model and publish am with the steps above.

1. Update the endpoint URL for your code, then run the app again.

1. Repeat these steps until you don satisfied with the prediction results.

---

## 🚀 Challenge

How much image resolution or lighting dey affect prediction?

Try change the image resolution for your device code and check whether e change the image quality. Try change the lighting too.

If you wan create production device to sell to farms or factories, how you go make sure say e dey give consistent results all the time?

## Quiz after class

[Quiz after class](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Review & Self Study

You train your custom vision model with the portal. This one depend on having images ready - and for the real world, you fit no get training data wey match wetin your device camera dey capture. You fit work around this by training straight from your device with the training API, to train model with images wey your IoT device capture.

* Read about the training API for the [quick start for using the Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Assignment

[Respond to classification results](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->