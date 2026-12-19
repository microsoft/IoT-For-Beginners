# Take one picture - Raspberry Pi

For dis part of di lesson, you go add camera sensor to your Raspberry Pi, and read images from am.

## Hardware

Raspberry Pi need camera.

Di camera wey you go use na di [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Dem design dis camera to work wit Raspberry Pi, and e dey connect through one special connector for di Pi.

> 💁 Dis camera dey use di [Camera Serial Interface, wey be protocol from di Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), dem dey call am MIPI-CSI. Na special protocol for sending images

## Connect di camera

You fit connect di camera to Raspberry Pi wit ribbon cable.

### Task - connect di camera

![One Raspberry Pi Camera](../../../../../translated_images/pcm/pi-camera-module.4278753c31bd6e75.webp)

1. Switch off di Pi.

1. Connect di ribbon cable wey come wit di camera to di camera. To do am, gently pull di black plastic clip for di holder so e go come out small, then slide di cable enter di socket, make di blue side face away from di lens, and di metal pin strips face di lens. When e don enter reach inside, push di black plastic clip go back to im place.

    You fit see animation wey show how to open di clip and put di cable for di [Raspberry Pi guide for starting wit di Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Di ribbon cable wey dem put inside di camera module](../../../../../translated_images/pcm/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Remove di Grove Base Hat from di Pi.

1. Pass di ribbon cable through di camera slot for di Grove Base Hat. Make sure say di blue side of di cable face di analog ports wey dem label **A0**, **A1** and so on.

    ![Di ribbon cable wey pass through di Grove Base Hat](../../../../../translated_images/pcm/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Put di ribbon cable inside di camera port for di Pi. Again, pull di black plastic clip up, put di cable inside, then push di clip go back down. Di blue side of di cable suppose face di USB and ethernet ports.

    ![Di ribbon cable wey connect to di camera socket for di Pi](../../../../../translated_images/pcm/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Put di Grove Base Hat back

## Program di camera

You fit now program Raspberry Pi to use di camera wit di [PiCamera](https://pypi.org/project/picamera/) Python library.

### Task - turn on legacy camera mode

Unfortunately, when Raspberry Pi OS Bullseye come out, dem change di camera software wey come wit di OS, so by default PiCamera no dey work again. Dem dey work on replacement wey dem call PiCamera2, but e never ready to use yet.

For now, you fit set your Pi to legacy camera mode so PiCamera go work. Di camera socket dey off by default too, but when you turn on di legacy camera software, e go turn on di socket automatically.

1. Turn on di Pi and wait make e boot

1. Open VS Code, either direct for di Pi or connect through di Remote SSH extension.

1. Run dese commands from your terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Dis one go change one setting to turn on di legacy camera software, then reboot di Pi so di setting go take effect.

1. Wait make di Pi reboot, then open VS Code again.

### Task - program di camera

Program di device.

1. From di terminal, create new folder inside di `pi` users home directory wey dem call `fruit-quality-detector`. Create file inside dis folder wey dem call `app.py`.

1. Open dis folder for VS Code

1. To use di camera, you fit use di PiCamera Python library. Install di Pip package for am wit dis command:

    ```sh
    pip3 install picamera
    ```

1. Add dis code to your `app.py` file:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Dis code import some libraries wey e need, including di `PiCamera` library.

1. Add dis code below am to set up di camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Dis code create PiCamera object, set di resolution to 640x480. Even though e support higher resolutions (reach 3280x2464), di image classifier dey work wit much smaller images (227x227) so no need to capture and send bigger images.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/pcm/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Di camera dey take some seconds to start, na why di `time.sleep(2)`

1. Add dis code below am to capture di image as binary data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Dis code create one `BytesIO` object to store binary data. Di camera read di image as JPEG file and store am for dis object. Dis object get position indicator wey show where e dey for di data, so you fit write more data for di end if you need am. Na why di `image.seek(0)` line move dis position go back to di beginning so you fit read all di data later.

1. Below dis, add di following to save di image to one file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Dis code open one file wey dem call `image.jpg` for writing, then e read all di data from di `BytesIO` object and write am inside di file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Point di camera to something and run dis code.

1. Dem go capture one image and save am as `image.jpg` for di current folder. You go see dis file for di VS Code explorer. Select di file to view di image. If e need rotation, change di `camera.rotation = 0` line as e need and take another picture.

> 💁 You fit find dis code for di [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) folder.

😀 Your camera program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->