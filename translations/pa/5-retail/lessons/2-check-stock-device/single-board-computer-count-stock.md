# ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਸਟਾਕ ਗਿਣੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਭਵਿੱਖਬਾਣੀਆਂ ਅਤੇ ਉਹਨਾਂ ਦੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਦੇ ਜੋੜ ਦੀ ਵਰਤੋਂ ਚਿੱਤਰ ਵਿੱਚ ਸਟਾਕ ਗਿਣਨ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ

## ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦਿਖਾਓ

ਇੱਕ ਮਦਦਗਾਰ ਡੀਬੱਗਿੰਗ ਕਦਮ ਵਜੋਂ, ਤੁਸੀਂ ਨਾ ਸਿਰਫ਼ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਨੂੰ ਪ੍ਰਿੰਟ ਕਰ ਸਕਦੇ ਹੋ, ਸਗੋਂ ਉਹਨਾਂ ਨੂੰ ਉਸ ਚਿੱਤਰ ਉੱਤੇ ਵੀ ਬਣਾ ਸਕਦੇ ਹੋ ਜੋ ਚਿੱਤਰ ਕੈਪਚਰ ਹੋਣ ਵੇਲੇ ਡਿਸਕ ਉੱਤੇ ਲਿਖਿਆ ਗਿਆ ਸੀ।

### ਕੰਮ - ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਪ੍ਰਿੰਟ ਕਰੋ

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ `stock-counter` ਪ੍ਰੋਜੈਕਟ VS Code ਵਿੱਚ ਖੁੱਲ੍ਹਾ ਹੈ, ਅਤੇ ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ ਤਾਂ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਸਰਗਰਮ ਹੈ।

1. ਬਦਲੋ `print` ਵਿੱਚਲੇ ਕਥਨ ਨੂੰ `for` ਕੰਸੋਲ ਉੱਤੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਪ੍ਰਿੰਟ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਅਨੁਸਾਰ ਲੂਪ ਵਿੱਚ:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ਕੈਮਰੇ ਨੂੰ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਪਏ ਕੁਝ ਸਟਾਕ ਵੱਲ ਕਰਕੇ ਐਪ ਚਲਾਓ। ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਕੰਸੋਲ ਉੱਤੇ ਪ੍ਰਿੰਟ ਹੋਣਗੇ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਖੱਬੇ, ਉੱਪਰ, ਚੌੜਾਈ ਅਤੇ ਉਚਾਈ ਦੇ ਮੁੱਲ 0-1 ਤੱਕ ਹੋਣਗੇ।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### ਕੰਮ - ਚਿੱਤਰ ਉੱਤੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਬਣਾਓ

1. Pip ਪੈਕੇਜ [Pillow](https://pypi.org/project/Pillow/) ਦੀ ਵਰਤੋਂ ਚਿੱਤਰਾਂ ਉੱਤੇ ਬਣਾਉਣ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਇਸਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip3 install pillow
    ```

    ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਇਹ ਕਮਾਂਡ ਸਰਗਰਮ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਦੇ ਅੰਦਰੋਂ ਚਲਾਉਣਾ ਯਕੀਨੀ ਬਣਾਓ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਇੰਪੋਰਟ ਕਥਨ ਫਾਈਲ ਦੇ `app.py` ਸਿਖਰ ਉੱਤੇ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    ਇਹ ਚਿੱਤਰ ਨੂੰ ਸੋਧਣ ਲਈ ਲੋੜੀਂਦਾ ਕੋਡ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਫਾਈਲ ਦੇ `app.py` ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    ਇਹ ਕੋਡ ਪਹਿਲਾਂ ਸੰਪਾਦਨ ਲਈ ਸੇਵ ਕੀਤੇ ਚਿੱਤਰ ਨੂੰ ਖੋਲ੍ਹਦਾ ਹੈ। ਫਿਰ ਇਹ ਭਵਿੱਖਬਾਣੀਆਂ ਵਿੱਚੋਂ ਲੰਘਦਾ ਹੈ, ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ ਅਤੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦੇ 0-1 ਤੱਕ ਦੇ ਮੁੱਲਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਹੇਠਲੇ ਸੱਜੇ ਕੋਨੇ ਦੇ ਨਿਰਦੇਸ਼ਾਂਕ ਦੀ ਗਣਨਾ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹਨਾਂ ਨੂੰ ਚਿੱਤਰ ਦੇ ਸੰਬੰਧਿਤ ਮਾਪ ਨਾਲ ਗੁਣਾ ਕਰਕੇ ਚਿੱਤਰ ਦੇ ਨਿਰਦੇਸ਼ਾਂਕਾਂ ਵਿੱਚ ਬਦਲਿਆ ਜਾਂਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਜੇ 600 ਪਿਕਸਲ ਚੌੜੇ ਚਿੱਤਰ ਵਿੱਚ ਖੱਬੇ ਪਾਸੇ ਦਾ ਮੁੱਲ 0.5 ਹੋਵੇ, ਤਾਂ ਇਹ 300 ਵਿੱਚ ਬਦਲ ਜਾਵੇਗਾ (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ਕੈਮਰੇ ਨੂੰ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਪਏ ਕੁਝ ਸਟਾਕ ਵੱਲ ਕਰਕੇ ਐਪ ਚਲਾਓ। ਤੁਹਾਨੂੰ VS Code ਐਕਸਪਲੋਰਰ ਵਿੱਚ `image.jpg` ਫਾਈਲ ਦਿਖੇਗੀ, ਅਤੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਵੇਖਣ ਲਈ ਤੁਸੀਂ ਇਸਨੂੰ ਚੁਣ ਸਕੋਗੇ।

    ![ਹਰ ਡੱਬੇ ਦੇ ਦੁਆਲੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਵਾਲੇ ਟਮਾਟਰ ਪੇਸਟ ਦੇ 4 ਡੱਬੇ](../../../../../translated_images/pa/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## ਸਟਾਕ ਗਿਣੋ

ਉੱਪਰ ਦਿਖਾਏ ਚਿੱਤਰ ਵਿੱਚ, ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਥੋੜ੍ਹੇ ਜਿਹੇ ਇੱਕ-ਦੂਜੇ ਉੱਤੇ ਚੜ੍ਹੇ ਹੋਏ ਹਨ। ਜੇ ਇਹ ਓਵਰਲੈਪ ਕਾਫ਼ੀ ਵੱਡਾ ਹੁੰਦਾ, ਤਾਂ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਇੱਕੋ ਵਸਤੂ ਦਰਸਾ ਸਕਦੇ ਸਨ। ਵਸਤੂਆਂ ਨੂੰ ਸਹੀ ਤਰੀਕੇ ਨਾਲ ਗਿਣਨ ਲਈ, ਤੁਹਾਨੂੰ ਕਾਫ਼ੀ ਓਵਰਲੈਪ ਵਾਲੇ ਬਾਕਸਾਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਨਾ ਪਵੇਗਾ।

### ਕੰਮ - ਓਵਰਲੈਪ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰਕੇ ਸਟਾਕ ਗਿਣੋ

1. Pip ਪੈਕੇਜ [Shapely](https://pypi.org/project/Shapely/) ਦੀ ਵਰਤੋਂ ਇੰਟਰਸੈਕਸ਼ਨ ਦੀ ਗਣਨਾ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਜੇ ਤੁਸੀਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਪਹਿਲਾਂ ਇੱਕ ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾ ਇੰਸਟਾਲ ਕਰਨੀ ਪਵੇਗੀ:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip3 install shapely
    ```

    ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਇਹ ਕਮਾਂਡ ਸਰਗਰਮ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਦੇ ਅੰਦਰੋਂ ਚਲਾਉਣਾ ਯਕੀਨੀ ਬਣਾਓ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਇੰਪੋਰਟ ਕਥਨ ਫਾਈਲ ਦੇ `app.py` ਸਿਖਰ ਉੱਤੇ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    from shapely.geometry import Polygon
    ```

    ਇਹ ਓਵਰਲੈਪ ਦੀ ਗਣਨਾ ਲਈ ਬਹੁਭੁਜ ਬਣਾਉਣ ਵਾਲਾ ਕੋਡ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ।

1. ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਬਣਾਉਣ ਵਾਲੇ ਕੋਡ ਤੋਂ ਉੱਪਰ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    overlap_threshold = 0.20
    ```

    ਇਹ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਨੂੰ ਇੱਕੋ ਵਸਤੂ ਮੰਨਣ ਤੋਂ ਪਹਿਲਾਂ ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਓਵਰਲੈਪ ਪ੍ਰਤੀਸ਼ਤ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ। 0.20 ਦਾ ਅਰਥ 20% ਓਵਰਲੈਪ ਹੈ।

1. Shapely ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਓਵਰਲੈਪ ਦੀ ਗਣਨਾ ਕਰਨ ਲਈ, ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਨੂੰ Shapely ਬਹੁਭੁਜਾਂ ਵਿੱਚ ਬਦਲਣ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਇਹ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ਇਹ ਭਵਿੱਖਬਾਣੀ ਦੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਬਹੁਭੁਜ ਬਣਾਉਂਦਾ ਹੈ।

1. ਓਵਰਲੈਪ ਕਰਦੀਆਂ ਵਸਤੂਆਂ ਨੂੰ ਹਟਾਉਣ ਦੇ ਤਰਕ ਵਿੱਚ ਸਾਰੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨੀ ਅਤੇ ਜੇ ਭਵਿੱਖਬਾਣੀਆਂ ਦੇ ਕਿਸੇ ਜੋੜੇ ਦੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਨਿਰਧਾਰਤ ਹੱਦ ਤੋਂ ਵੱਧ ਓਵਰਲੈਪ ਕਰਦੇ ਹੋਣ ਤਾਂ ਇੱਕ ਭਵਿੱਖਬਾਣੀ ਮਿਟਾਉਣੀ ਸ਼ਾਮਲ ਹੈ। ਸਾਰੀਆਂ ਭਵਿੱਖਬਾਣੀਆਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਲਈ, ਭਵਿੱਖਬਾਣੀ 1 ਦੀ ਤੁਲਨਾ 2, 3, 4 ਆਦਿ ਨਾਲ ਕਰੋ, ਫਿਰ 2 ਦੀ ਤੁਲਨਾ 3, 4 ਆਦਿ ਨਾਲ ਕਰੋ। ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਇਹ ਕਰਦਾ ਹੈ:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    ਓਵਰਲੈਪ ਦੀ ਗਣਨਾ Shapely ਦੇ `Polygon.intersection` ਮੈਥਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਜੋ ਓਵਰਲੈਪ ਵਾਲਾ ਬਹੁਭੁਜ ਵਾਪਸ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਸ ਬਹੁਭੁਜ ਤੋਂ ਖੇਤਰਫਲ ਦੀ ਗਣਨਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਇਹ ਓਵਰਲੈਪ ਹੱਦ ਕੋਈ ਨਿਸ਼ਚਿਤ ਮੁੱਲ ਨਹੀਂ ਹੈ, ਸਗੋਂ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦਾ ਪ੍ਰਤੀਸ਼ਤ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਲਈ ਸਭ ਤੋਂ ਛੋਟਾ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਲੱਭਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਓਵਰਲੈਪ ਹੱਦ ਦੀ ਵਰਤੋਂ ਇਹ ਗਿਣਨ ਲਈ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਕਿ ਓਵਰਲੈਪ ਦਾ ਖੇਤਰਫਲ ਕਿੰਨਾ ਹੋ ਸਕਦਾ ਹੈ, ਤਾਂ ਜੋ ਸਭ ਤੋਂ ਛੋਟੇ ਬਾਊਂਡਿੰਗ ਬਾਕਸ ਦੀ ਨਿਰਧਾਰਤ ਓਵਰਲੈਪ ਪ੍ਰਤੀਸ਼ਤ ਹੱਦ ਨਾ ਲੰਘੇ। ਜੇ ਓਵਰਲੈਪ ਇਸ ਤੋਂ ਵੱਧ ਹੋਵੇ, ਤਾਂ ਭਵਿੱਖਬਾਣੀ ਨੂੰ ਮਿਟਾਉਣ ਲਈ ਚਿੰਨ੍ਹਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ਕੈਮਰੇ ਨੂੰ ਸ਼ੈਲਫ਼ ਉੱਤੇ ਪਏ ਕੁਝ ਸਟਾਕ ਵੱਲ ਕਰਕੇ ਐਪ ਚਲਾਓ। ਨਤੀਜੇ ਵਿੱਚ ਉਹਨਾਂ ਬਾਊਂਡਿੰਗ ਬਾਕਸਾਂ ਦੀ ਗਿਣਤੀ ਦਿਖਾਈ ਜਾਵੇਗੀ ਜਿਨ੍ਹਾਂ ਦਾ ਓਵਰਲੈਪ ਨਿਰਧਾਰਤ ਹੱਦ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੈ। `overlap_threshold` ਮੁੱਲ ਬਦਲ ਕੇ ਵੇਖੋ ਕਿ ਕਿਹੜੀਆਂ ਭਵਿੱਖਬਾਣੀਆਂ ਅਣਡਿੱਠੀਆਂ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ਜਾਂ [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਸਟਾਕ ਗਿਣਨ ਵਾਲਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->