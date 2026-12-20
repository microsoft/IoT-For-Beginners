# ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਿੱਚ ਕੈਮਰਾ ਸੈਂਸਰ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਤਸਵੀਰਾਂ ਪੜ੍ਹੋਗੇ।

## ਹਾਰਡਵੇਅਰ

ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਇੱਕ ਸਿਮੂਲੇਟ ਕੀਤਾ ਕੈਮਰਾ ਵਰਤੇਗਾ, ਜੋ ਜਾਂ ਤਾਂ ਫਾਈਲਾਂ ਤੋਂ ਜਾਂ ਤੁਹਾਡੇ ਵੈੱਬਕੈਮ ਤੋਂ ਤਸਵੀਰਾਂ ਭੇਜੇਗਾ।

### CounterFit ਵਿੱਚ ਕੈਮਰਾ ਜੋੜੋ

ਵਰਚੁਅਲ ਕੈਮਰਾ ਵਰਤਣ ਲਈ, ਤੁਹਾਨੂੰ CounterFit ਐਪ ਵਿੱਚ ਇੱਕ ਕੈਮਰਾ ਜੋੜਨਾ ਪਵੇਗਾ

#### ਕੰਮ - CounterFit ਵਿੱਚ ਕੈਮਰਾ ਜੋੜੋ

CounterFit ਐਪ ਵਿੱਚ ਕੈਮਰਾ ਜੋੜੋ।

1. ਆਪਣੇ ਕੰਪਿਊਟਰ ਉੱਤੇ ਇੱਕ ਫੋਲਡਰ ਵਿੱਚ ਨਵੀਂ Python ਐਪ ਬਣਾਓ, ਜਿਸਦਾ ਨਾਮ `fruit-quality-detector` ਇੱਕੋ ਫਾਈਲ ਹੋਵੇ, ਜਿਸਦਾ ਨਾਮ `app.py` ਹੋਵੇ, ਅਤੇ ਇੱਕ Python ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਬਣਾਓ। ਫਿਰ CounterFit pip ਪੈਕੇਜ ਜੋੜੋ।

    > ⚠️ ਤੁਸੀਂ ਲੋੜ ਪੈਣ 'ਤੇ [ਪਾਠ 1 ਵਿੱਚ CounterFit Python ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਅਤੇ ਸੈੱਟ ਅੱਪ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. ਇੱਕ ਵਾਧੂ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ, ਤਾਂ ਜੋ CounterFit shim ਇੰਸਟਾਲ ਹੋ ਸਕੇ। ਇਹ shim ਕੁਝ [Picamera Pip ਪੈਕੇਜ](https://pypi.org/project/picamera/)ਦੀ ਨਕਲ ਕਰਕੇ ਕੈਮਰਾ ਸੈਂਸਰਾਂ ਨਾਲ ਗੱਲਬਾਤ ਕਰ ਸਕਦਾ ਹੈ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ ਇਸਨੂੰ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਚਾਲੂ ਕਰਕੇ ਟਰਮੀਨਲ ਤੋਂ ਇੰਸਟਾਲ ਕਰ ਰਹੇ ਹੋ।

    ```sh
    pip install counterfit-shims-picamera
    ```

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ CounterFit ਵੈੱਬ ਐਪ ਚੱਲ ਰਹੀ ਹੈ

1. ਇੱਕ ਕੈਮਰਾ ਬਣਾਓ:

    1. ਵਿੱਚ *ਸੈਂਸਰ ਬਣਾਓ* ਬਾਕਸ ਵਿੱਚ *ਸੈਂਸਰ* ਪੈਨ ਵਿੱਚ, *ਸੈਂਸਰ ਦੀ ਕਿਸਮ* ਬਾਕਸ ਖੋਲ੍ਹੋ ਅਤੇ *ਕੈਮਰਾ*.

    1. ਚੁਣੋ। *ਨਾਮ* ਨੂੰ `Picamera`

    1. ਸੈੱਟ ਕਰੋ **ਜੋੜੋ** ਕੈਮਰਾ ਬਣਾਉਣ ਲਈ ਬਟਨ ਚੁਣੋ

    ![ਕੈਮਰੇ ਦੀਆਂ ਸੈਟਿੰਗਾਂ](../../../../../translated_images/pa/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    ਕੈਮਰਾ ਬਣ ਜਾਵੇਗਾ ਅਤੇ ਸੈਂਸਰਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਦਿਖਾਈ ਦੇਵੇਗਾ।

    ![ਬਣਾਇਆ ਗਿਆ ਕੈਮਰਾ](../../../../../translated_images/pa/counterfit-camera.001ec52194c8ee5d.webp)

## ਕੈਮਰੇ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਨੂੰ ਵਰਚੁਅਲ ਕੈਮਰਾ ਵਰਤਣ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - ਕੈਮਰੇ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ `fruit-quality-detector` ਐਪ VS Code ਵਿੱਚ ਖੁੱਲ੍ਹੀ ਹੈ

1. ਖੋਲ੍ਹੋ `app.py` ਫਾਈਲ

1. ਦੇ ਸਿਖਰ ਉੱਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ `app.py` ਤਾਂ ਜੋ ਐਪ ਨੂੰ CounterFit ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕੇ:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਆਪਣੀ `app.py` ਫਾਈਲ ਵਿੱਚ ਜੋੜੋ:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    ਇਹ ਕੋਡ ਕੁਝ ਲੋੜੀਂਦੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ `PiCamera` ਕਲਾਸ ਵੀ ਸ਼ਾਮਲ ਹੈ, ਜੋ counterfit_shims_picamera ਲਾਇਬ੍ਰੇਰੀ ਵਿੱਚੋਂ ਹੈ।

1. ਕੈਮਰਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇਸ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    ਇਹ ਕੋਡ PiCamera ਆਬਜੈਕਟ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਰੈਜ਼ੋਲਿਊਸ਼ਨ 640x480 ਸੈੱਟ ਕਰਦਾ ਹੈ। ਭਾਵੇਂ ਵੱਧ ਰੈਜ਼ੋਲਿਊਸ਼ਨ ਵੀ ਸਮਰਥਿਤ ਹਨ, ਪਰ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਮਾਡਲ ਇਸ ਤੋਂ ਕਾਫ਼ੀ ਛੋਟੀਆਂ ਤਸਵੀਰਾਂ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੈ (227x227) ਇਸ ਲਈ ਵੱਡੀਆਂ ਤਸਵੀਰਾਂ ਕੈਪਚਰ ਕਰਕੇ ਭੇਜਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. ਤਸਵੀਰ ਨੂੰ ਬਾਈਨਰੀ ਡੇਟਾ ਵਜੋਂ ਕੈਪਚਰ ਕਰਨ ਲਈ ਇਸ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    ਇਹ ਕੋਡ ਇੱਕ `BytesIO` ਆਬਜੈਕਟ ਬਣਾਉਂਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਬਾਈਨਰੀ ਡੇਟਾ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ। ਤਸਵੀਰ ਕੈਮਰੇ ਤੋਂ JPEG ਫਾਈਲ ਵਜੋਂ ਪੜ੍ਹੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇਸ ਆਬਜੈਕਟ ਵਿੱਚ ਸਟੋਰ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਸ ਆਬਜੈਕਟ ਵਿੱਚ ਇੱਕ ਸਥਿਤੀ ਸੂਚਕ ਹੁੰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਇਹ ਡੇਟਾ ਵਿੱਚ ਕਿੱਥੇ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ ਲੋੜ ਪੈਣ 'ਤੇ ਹੋਰ ਡੇਟਾ ਅੰਤ ਵਿੱਚ ਲਿਖਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ ਲਈ `image.seek(0)` ਲਾਈਨ ਇਸ ਸਥਿਤੀ ਨੂੰ ਵਾਪਸ ਸ਼ੁਰੂ ਵਿੱਚ ਲੈ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਜੋ ਬਾਅਦ ਵਿੱਚ ਸਾਰਾ ਡੇਟਾ ਪੜ੍ਹਿਆ ਜਾ ਸਕੇ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਤਸਵੀਰ ਨੂੰ ਫਾਈਲ ਵਿੱਚ ਸੇਵ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    ਇਹ ਕੋਡ ਲਿਖਣ ਲਈ `image.jpg` ਨਾਮ ਦੀ ਫਾਈਲ ਖੋਲ੍ਹਦਾ ਹੈ, ਫਿਰ `BytesIO` ਆਬਜੈਕਟ ਵਿੱਚੋਂ ਸਾਰਾ ਡੇਟਾ ਪੜ੍ਹ ਕੇ ਉਸਨੂੰ ਫਾਈਲ ਵਿੱਚ ਲਿਖਦਾ ਹੈ।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit ਵਿੱਚ ਕੈਮਰੇ ਵੱਲੋਂ ਕੈਪਚਰ ਕੀਤੀ ਜਾਣ ਵਾਲੀ ਤਸਵੀਰ ਦੀ ਸੰਰਚਨਾ ਕਰੋ। ਤੁਸੀਂ *ਸਰੋਤ* ਨੂੰ *ਫਾਈਲ*, 'ਤੇ ਸੈੱਟ ਕਰਕੇ ਤਸਵੀਰ ਦੀ ਫਾਈਲ ਅੱਪਲੋਡ ਕਰ ਸਕਦੇ ਹੋ, ਜਾਂ *ਸਰੋਤ* ਨੂੰ *ਵੈੱਬਕੈਮ*, 'ਤੇ ਸੈੱਟ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਸ ਨਾਲ ਤਸਵੀਰਾਂ ਤੁਹਾਡੇ ਵੈੱਬਕੈਮ ਤੋਂ ਕੈਪਚਰ ਹੋਣਗੀਆਂ। ਤਸਵੀਰ ਚੁਣਨ ਜਾਂ ਵੈੱਬਕੈਮ ਚੁਣਨ ਤੋਂ ਬਾਅਦ **ਸੈੱਟ ਕਰੋ** ਬਟਨ ਚੁਣਨਾ ਯਕੀਨੀ ਬਣਾਓ।

    ![CounterFit ਵਿੱਚ ਤਸਵੀਰ ਦੇ ਸਰੋਤ ਵਜੋਂ ਇੱਕ ਫਾਈਲ ਸੈੱਟ ਕੀਤੀ ਹੋਈ ਹੈ, ਅਤੇ ਵੈੱਬਕੈਮ ਦੇ ਪ੍ਰੀਵਿਊ ਵਿੱਚ ਇੱਕ ਵਿਅਕਤੀ ਕੇਲਾ ਫੜਿਆ ਦਿਖਾਈ ਦੇ ਰਿਹਾ ਹੈ](../../../../../translated_images/pa/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. ਇੱਕ ਤਸਵੀਰ ਕੈਪਚਰ ਕਰਕੇ `image.jpg` ਮੌਜੂਦਾ ਫੋਲਡਰ ਵਿੱਚ ਸੇਵ ਕੀਤੀ ਜਾਵੇਗੀ। ਤੁਸੀਂ ਇਹ ਫਾਈਲ VS Code ਐਕਸਪਲੋਰਰ ਵਿੱਚ ਵੇਖੋਗੇ। ਤਸਵੀਰ ਵੇਖਣ ਲਈ ਫਾਈਲ ਚੁਣੋ। ਜੇ ਇਸਨੂੰ ਘੁਮਾਉਣ ਦੀ ਲੋੜ ਹੋਵੇ, ਤਾਂ `camera.rotation = 0` ਲਾਈਨ ਨੂੰ ਲੋੜ ਮੁਤਾਬਕ ਅੱਪਡੇਟ ਕਰੋ ਅਤੇ ਇੱਕ ਹੋਰ ਤਸਵੀਰ ਲਓ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਕੈਮਰਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲਤਾਪੂਰਵਕ ਚੱਲਿਆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->