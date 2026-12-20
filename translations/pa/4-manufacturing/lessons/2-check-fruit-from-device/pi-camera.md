# ਇੱਕ ਤਸਵੀਰ ਖਿੱਚੋ - Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Raspberry Pi ਵਿੱਚ ਇੱਕ ਕੈਮਰਾ ਸੈਂਸਰ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਤਸਵੀਰਾਂ ਪੜ੍ਹੋਗੇ।

## ਹਾਰਡਵੇਅਰ

Raspberry Pi ਲਈ ਇੱਕ ਕੈਮਰੇ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ ਜੋ ਕੈਮਰਾ ਵਰਤੋਗੇ, ਉਹ ਹੈ [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). ਇਹ ਕੈਮਰਾ Raspberry Pi ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ ਬਣਾਇਆ ਗਿਆ ਹੈ ਅਤੇ Pi ਦੇ ਇੱਕ ਖ਼ਾਸ ਕਨੈਕਟਰ ਰਾਹੀਂ ਜੁੜਦਾ ਹੈ।

> 💁 ਇਹ ਕੈਮਰਾ ਵਰਤਦਾ ਹੈ [Camera Serial Interface, Mobile Industry Processor Interface Alliance ਦਾ ਇੱਕ ਪ੍ਰੋਟੋਕੋਲ](https://wikipedia.org/wiki/Camera_Serial_Interface), ਜਿਸਨੂੰ MIPI-CSI ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਤਸਵੀਰਾਂ ਭੇਜਣ ਲਈ ਇੱਕ ਸਮਰਪਿਤ ਪ੍ਰੋਟੋਕੋਲ ਹੈ

## ਕੈਮਰਾ ਜੋੜੋ

ਕੈਮਰੇ ਨੂੰ ਇੱਕ ਰਿਬਨ ਕੇਬਲ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Raspberry Pi ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - ਕੈਮਰਾ ਜੋੜੋ

![ਇੱਕ Raspberry Pi ਕੈਮਰਾ](../../../../../translated_images/pa/pi-camera-module.4278753c31bd6e75.webp)

1. Pi ਦੀ ਪਾਵਰ ਬੰਦ ਕਰੋ।

1. ਕੈਮਰੇ ਨਾਲ ਆਈ ਰਿਬਨ ਕੇਬਲ ਨੂੰ ਕੈਮਰੇ ਨਾਲ ਜੋੜੋ। ਇਸ ਲਈ, ਹੋਲਡਰ ਵਿੱਚ ਲੱਗੀ ਕਾਲੀ ਪਲਾਸਟਿਕ ਕਲਿੱਪ ਨੂੰ ਹੌਲੀ ਜਿਹਾ ਖਿੱਚੋ ਤਾਂ ਜੋ ਇਹ ਥੋੜ੍ਹੀ ਬਾਹਰ ਆ ਜਾਵੇ, ਫਿਰ ਕੇਬਲ ਨੂੰ ਸਾਕਟ ਵਿੱਚ ਸਰਕਾਓ। ਨੀਲਾ ਪਾਸਾ ਲੈਂਸ ਤੋਂ ਉਲਟ ਦਿਸ਼ਾ ਵੱਲ ਅਤੇ ਧਾਤੂ ਪਿੰਨਾਂ ਵਾਲੀਆਂ ਧਾਰੀਆਂ ਲੈਂਸ ਵੱਲ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ। ਜਦੋਂ ਕੇਬਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਅੰਦਰ ਚਲੀ ਜਾਵੇ, ਤਾਂ ਕਾਲੀ ਪਲਾਸਟਿਕ ਕਲਿੱਪ ਨੂੰ ਵਾਪਸ ਆਪਣੀ ਥਾਂ 'ਤੇ ਧੱਕੋ।

    ਤੁਸੀਂ ਕਲਿੱਪ ਖੋਲ੍ਹਣ ਅਤੇ ਕੇਬਲ ਪਾਉਣ ਦਾ ਐਨੀਮੇਸ਼ਨ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ: [Raspberry Pi Getting Started with the Camera module ਦਸਤਾਵੇਜ਼](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![ਕੈਮਰਾ ਮੋਡੀਊਲ ਵਿੱਚ ਪਾਈ ਗਈ ਰਿਬਨ ਕੇਬਲ](../../../../../translated_images/pa/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Pi ਤੋਂ Grove Base Hat ਹਟਾਓ।

1. ਰਿਬਨ ਕੇਬਲ ਨੂੰ Grove Base Hat ਦੇ ਕੈਮਰਾ ਸਲਾਟ ਵਿੱਚੋਂ ਲੰਘਾਓ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਕੇਬਲ ਦਾ ਨੀਲਾ ਪਾਸਾ ਉਹਨਾਂ ਐਨਾਲੌਗ ਪੋਰਟਾਂ ਵੱਲ ਹੋਵੇ ਜਿਨ੍ਹਾਂ ਉੱਤੇ ਇਹ ਲੇਬਲ ਲੱਗੇ ਹਨ **A0**, **A1** ਆਦਿ।

    ![Grove Base Hat ਵਿੱਚੋਂ ਲੰਘਦੀ ਰਿਬਨ ਕੇਬਲ](../../../../../translated_images/pa/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. ਰਿਬਨ ਕੇਬਲ ਨੂੰ Pi ਦੇ ਕੈਮਰਾ ਪੋਰਟ ਵਿੱਚ ਪਾਓ। ਫਿਰ ਕਾਲੀ ਪਲਾਸਟਿਕ ਕਲਿੱਪ ਨੂੰ ਉੱਪਰ ਖਿੱਚੋ, ਕੇਬਲ ਪਾਓ ਅਤੇ ਕਲਿੱਪ ਨੂੰ ਵਾਪਸ ਦਬਾਓ। ਕੇਬਲ ਦਾ ਨੀਲਾ ਪਾਸਾ USB ਅਤੇ ਈਥਰਨੈੱਟ ਪੋਰਟਾਂ ਵੱਲ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।

    ![Pi ਦੇ ਕੈਮਰਾ ਸਾਕਟ ਨਾਲ ਜੁੜੀ ਰਿਬਨ ਕੇਬਲ](../../../../../translated_images/pa/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat ਨੂੰ ਮੁੜ ਲਗਾਓ

## ਕੈਮਰੇ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ Raspberry Pi ਨੂੰ ਕੈਮਰਾ ਵਰਤਣ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ ਲਈ [PiCamera](https://pypi.org/project/picamera/) Python ਲਾਇਬ੍ਰੇਰੀ ਵਰਤੋ।

### ਕੰਮ - ਲੈਗੇਸੀ ਕੈਮਰਾ ਮੋਡ ਚਾਲੂ ਕਰੋ

ਬਦਕਿਸਮਤੀ ਨਾਲ, Raspberry Pi OS Bullseye ਜਾਰੀ ਹੋਣ ਨਾਲ OS ਦੇ ਨਾਲ ਆਉਣ ਵਾਲਾ ਕੈਮਰਾ ਸੌਫਟਵੇਅਰ ਬਦਲ ਗਿਆ। ਇਸ ਕਰਕੇ, ਮੂਲ ਰੂਪ ਵਿੱਚ PiCamera ਹੁਣ ਕੰਮ ਨਹੀਂ ਕਰਦਾ। ਇਸ ਦੇ ਬਦਲ ਵਜੋਂ PiCamera2 ਨਾਮ ਦਾ ਸੌਫਟਵੇਅਰ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ, ਪਰ ਇਹ ਹਾਲੇ ਵਰਤਣ ਲਈ ਤਿਆਰ ਨਹੀਂ ਹੈ।

ਫਿਲਹਾਲ, PiCamera ਨੂੰ ਕੰਮ ਕਰਨ ਦੇਣ ਲਈ ਤੁਸੀਂ ਆਪਣੇ Pi ਨੂੰ ਲੈਗੇਸੀ ਕੈਮਰਾ ਮੋਡ ਵਿੱਚ ਸੈੱਟ ਕਰ ਸਕਦੇ ਹੋ। ਕੈਮਰਾ ਸਾਕਟ ਵੀ ਮੂਲ ਰੂਪ ਵਿੱਚ ਬੰਦ ਹੁੰਦਾ ਹੈ, ਪਰ ਲੈਗੇਸੀ ਕੈਮਰਾ ਸੌਫਟਵੇਅਰ ਚਾਲੂ ਕਰਨ ਨਾਲ ਸਾਕਟ ਆਪਣੇ ਆਪ ਚਾਲੂ ਹੋ ਜਾਂਦਾ ਹੈ।

1. Pi ਨੂੰ ਚਾਲੂ ਕਰੋ ਅਤੇ ਇਸ ਦੇ ਬੂਟ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰੋ

1. VS Code ਖੋਲ੍ਹੋ—ਜਾਂ ਤਾਂ ਸਿੱਧਾ Pi ਉੱਤੇ, ਜਾਂ Remote SSH ਐਕਸਟੈਂਸ਼ਨ ਰਾਹੀਂ ਕਨੈਕਟ ਕਰੋ।

1. ਆਪਣੇ ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠ ਲਿਖੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    ਇਸ ਨਾਲ ਲੈਗੇਸੀ ਕੈਮਰਾ ਸੌਫਟਵੇਅਰ ਚਾਲੂ ਕਰਨ ਵਾਲੀ ਸੈਟਿੰਗ ਬਦਲੇਗੀ, ਫਿਰ Pi ਰੀਬੂਟ ਹੋਵੇਗਾ ਤਾਂ ਜੋ ਇਹ ਸੈਟਿੰਗ ਲਾਗੂ ਹੋ ਸਕੇ।

1. Pi ਦੇ ਰੀਬੂਟ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰੋ, ਫਿਰ VS Code ਮੁੜ ਖੋਲ੍ਹੋ।

### ਕੰਮ - ਕੈਮਰੇ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. ਟਰਮੀਨਲ ਤੋਂ, `pi` ਯੂਜ਼ਰ ਦੀ ਹੋਮ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ ਇੱਕ ਨਵਾਂ ਫੋਲਡਰ ਬਣਾਓ, ਜਿਸਦਾ ਨਾਮ `fruit-quality-detector`ਹੋਵੇ। ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਇੱਕ ਫ਼ਾਈਲ ਬਣਾਓ, ਜਿਸਦਾ ਨਾਮ `app.py`.

1. ਇਸ ਫੋਲਡਰ ਨੂੰ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ

1. ਕੈਮਰੇ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ, ਤੁਸੀਂ PiCamera Python ਲਾਇਬ੍ਰੇਰੀ ਵਰਤ ਸਕਦੇ ਹੋ। ਇਸਨੂੰ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠ ਲਿਖੀ ਕਮਾਂਡ ਨਾਲ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip3 install picamera
    ```

1. ਆਪਣੀ `app.py` ਫ਼ਾਈਲ ਵਿੱਚ ਹੇਠ ਲਿਖਿਆ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    ਇਹ ਕੋਡ ਕੁਝ ਲੋੜੀਂਦੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ `PiCamera` ਲਾਇਬ੍ਰੇਰੀ ਵੀ ਸ਼ਾਮਲ ਹੈ।

1. ਕੈਮਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇਸ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    ਇਹ ਕੋਡ ਇੱਕ PiCamera ਆਬਜੈਕਟ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਰੈਜ਼ੋਲਿਊਸ਼ਨ 640x480 ਸੈੱਟ ਕਰਦਾ ਹੈ। ਹਾਲਾਂਕਿ ਇਸ ਤੋਂ ਵੱਧ ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਵੀ ਸਮਰਥਿਤ ਹਨ (3280x2464 ਤੱਕ), ਪਰ ਚਿੱਤਰ ਵਰਗੀਕਰਨ ਮਾਡਲ ਇਸ ਤੋਂ ਕਾਫ਼ੀ ਛੋਟੀਆਂ ਤਸਵੀਰਾਂ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੈ (227x227) ਇਸ ਲਈ ਵੱਡੀਆਂ ਤਸਵੀਰਾਂ ਖਿੱਚਣ ਅਤੇ ਭੇਜਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/pa/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    ਕੈਮਰੇ ਨੂੰ ਚਾਲੂ ਹੋਣ ਵਿੱਚ ਕੁਝ ਸਕਿੰਟ ਲੱਗਦੇ ਹਨ, ਇਸ ਲਈ `time.sleep(2)`

1. ਤਸਵੀਰ ਨੂੰ ਬਾਈਨਰੀ ਡੇਟਾ ਵਜੋਂ ਕੈਪਚਰ ਕਰਨ ਲਈ ਇਸ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    ਇਹ ਕੋਡ ਇੱਕ `BytesIO` ਆਬਜੈਕਟ ਬਣਾਉਂਦਾ ਹੈ ਜਿਸ ਵਿੱਚ ਬਾਈਨਰੀ ਡੇਟਾ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ। ਤਸਵੀਰ ਕੈਮਰੇ ਤੋਂ JPEG ਫ਼ਾਈਲ ਵਜੋਂ ਪੜ੍ਹੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇਸ ਆਬਜੈਕਟ ਵਿੱਚ ਸਟੋਰ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਸ ਆਬਜੈਕਟ ਵਿੱਚ ਇੱਕ ਸਥਿਤੀ-ਸੂਚਕ ਹੁੰਦਾ ਹੈ, ਜੋ ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਡੇਟਾ ਵਿੱਚ ਕਿੱਥੇ ਹੈ, ਤਾਂ ਜੋ ਲੋੜ ਪੈਣ 'ਤੇ ਹੋਰ ਡੇਟਾ ਅੰਤ ਵਿੱਚ ਲਿਖਿਆ ਜਾ ਸਕੇ। ਇਸ ਲਈ `image.seek(0)` ਲਾਈਨ ਇਸ ਸਥਿਤੀ ਨੂੰ ਸ਼ੁਰੂ 'ਤੇ ਵਾਪਸ ਲੈ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਜੋ ਸਾਰਾ ਡੇਟਾ ਬਾਅਦ ਵਿੱਚ ਪੜ੍ਹਿਆ ਜਾ ਸਕੇ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਤਸਵੀਰ ਨੂੰ ਫ਼ਾਈਲ ਵਿੱਚ ਸੰਭਾਲਣ ਲਈ ਇਹ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    ਇਹ ਕੋਡ ਇੱਕ ਫ਼ਾਈਲ ਖੋਲ੍ਹਦਾ ਹੈ, ਜਿਸਦਾ ਨਾਮ `image.jpg` ਹੈ, ਲਿਖਣ ਲਈ; ਫਿਰ `BytesIO` ਆਬਜੈਕਟ ਤੋਂ ਸਾਰਾ ਡੇਟਾ ਪੜ੍ਹ ਕੇ ਉਸਨੂੰ ਫ਼ਾਈਲ ਵਿੱਚ ਲਿਖਦਾ ਹੈ।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. ਕੈਮਰੇ ਨੂੰ ਕਿਸੇ ਚੀਜ਼ ਵੱਲ ਕਰੋ ਅਤੇ ਇਹ ਕੋਡ ਚਲਾਓ।

1. ਇੱਕ ਤਸਵੀਰ ਖਿੱਚੀ ਜਾਵੇਗੀ ਅਤੇ ਮੌਜੂਦਾ ਫੋਲਡਰ ਵਿੱਚ `image.jpg` ਵਜੋਂ ਸੰਭਾਲੀ ਜਾਵੇਗੀ। ਇਹ ਫ਼ਾਈਲ ਤੁਹਾਨੂੰ VS Code ਐਕਸਪਲੋਰਰ ਵਿੱਚ ਦਿਖਾਈ ਦੇਵੇਗੀ। ਤਸਵੀਰ ਵੇਖਣ ਲਈ ਫ਼ਾਈਲ ਚੁਣੋ। ਜੇ ਇਸਨੂੰ ਘੁਮਾਉਣ ਦੀ ਲੋੜ ਹੋਵੇ, ਤਾਂ `camera.rotation = 0` ਲਾਈਨ ਨੂੰ ਲੋੜ ਅਨੁਸਾਰ ਅੱਪਡੇਟ ਕਰੋ ਅਤੇ ਇੱਕ ਹੋਰ ਤਸਵੀਰ ਖਿੱਚੋ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਕੈਮਰਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->