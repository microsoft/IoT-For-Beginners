# Capture one image - Virtual IoT Hardware

For this part of the lesson, you go add camera sensor to your virtual IoT device, and read images from am.

## Hardware

The virtual IoT device go use simulated camera wey dey send images from files or from your webcam.

### Add the camera to CounterFit

To use virtual camera, you need to add one to the CounterFit app

#### Task - add the camera to CounterFit

Add the Camera to the CounterFit app.

1. Create new Python app for your computer inside folder wey dem call `fruit-quality-detector` with one file wey dem call `app.py` and Python virtual environment, then add the CounterFit pip packages.

    > ⚠️ You fit check [the instructions for creating and setting up CounterFit Python project for lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Install one extra Pip package to install CounterFit shim wey fit talk to Camera sensors by simulating some of the [Picamera Pip package](https://pypi.org/project/picamera/). Make sure say you dey install am from terminal wey the virtual environment don activate.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Make sure say CounterFit web app dey run

1. Create camera:

    1. For the *Create sensor* box inside the *Sensors* pane, open the *Sensor type* box and choose *Camera*.

    1. Set the *Name* to `Picamera`

    1. Choose the **Add** button to create the camera

    ![The camera settings](../../../../../translated_images/pcm/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Dem go create the camera and e go show for the sensors list.

    ![The camera wey dem create](../../../../../translated_images/pcm/counterfit-camera.001ec52194c8ee5d.webp)

## Program the camera

Now dem fit program the virtual IoT device to use the virtual camera.

### Task - program the camera

Program the device.

1. Make sure say the `fruit-quality-detector` app dey open for VS Code

1. Open the `app.py` file

1. Add the code wey dey below for the top of `app.py` to connect the app to CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add the code wey dey below to your `app.py` file:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    This code import some libraries wey you need, including the `PiCamera` class from the counterfit_shims_picamera library.

1. Add the code wey dey below here to initialize the camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    This code create PiCamera object and set the resolution to 640x480. Even though e support higher resolutions, the image classifier dey work with much smaller images (227x227) so no need to capture and send bigger images.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Add the code wey dey below here to capture the image as binary data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    This code create `BytesIO` object to store binary data. The camera read the image as JPEG file and store am inside this object. This object get position indicator wey show where e dey inside the data, so more data fit enter for the end if needed. That mean the `image.seek(0)` line go move this position back to the beginning so dem fit read all the data later.

1. Add the code wey dey below here to save the image to file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    This code open file wey dem call `image.jpg` for writing, then e read all the data from the `BytesIO` object and write am inside the file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Set up the image wey the camera for CounterFit go capture. You fit set the *Source* to *File*, then upload image file, or set the *Source* to *WebCam*, and e go capture images from your webcam. Make sure say you select the **Set** button after you select picture or your webcam.

    ![CounterFit with file set as the image source, and webcam set to show person wey dey hold banana for the webcam preview](../../../../../translated_images/pcm/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. E go capture one image and save am as `image.jpg` for the current folder. You go see this file for the VS Code explorer. Select the file to view the image. If e need rotation, update the `camera.rotation = 0` line as needed and take another picture.

> 💁 You fit find this code for the [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) folder.

😀 Your camera program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->