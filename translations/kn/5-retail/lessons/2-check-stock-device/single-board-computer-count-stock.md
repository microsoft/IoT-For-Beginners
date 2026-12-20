# ನಿಮ್ಮ IoT ಸಾಧನದಿಂದ ಸ್ಟಾಕ್ ಎಣಿಸಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ಮುನ್ಸೂಚನೆಗಳು ಮತ್ತು ಅವುಗಳ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳ ಸಂಯೋಜನೆಯನ್ನು ಬಳಸಿ ಚಿತ್ರದಲ್ಲಿನ ಸ್ಟಾಕ್ ಅನ್ನು ಎಣಿಸಬಹುದು

## ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ತೋರಿಸಿ

ಡೀಬಗ್ ಮಾಡಲು ಸಹಾಯಕವಾದ ಹಂತವಾಗಿ, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಮುದ್ರಿಸುವುದಷ್ಟೇ ಅಲ್ಲದೆ, ಚಿತ್ರವನ್ನು ಸೆರೆಹಿಡಿದಾಗ ಡಿಸ್ಕ್‌ಗೆ ಉಳಿಸಲಾದ ಚಿತ್ರದ ಮೇಲೂ ಅವುಗಳನ್ನು ಚಿತ್ರಿಸಬಹುದು.

### ಕಾರ್ಯ - ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಮುದ್ರಿಸಿ

1. ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ `stock-counter` ಪ್ರಾಜೆಕ್ಟ್ VS Code ನಲ್ಲಿ ತೆರೆದಿದೆ ಮತ್ತು ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ ವರ್ಚುವಲ್ ಪರಿಸರ ಸಕ್ರಿಯವಾಗಿದೆ.

1. ಬದಲಾಯಿಸಿ `print` ಹೇಳಿಕೆಯನ್ನು `for` ಲೂಪ್‌ನಲ್ಲಿ ಕನ್ಸೋಲ್‌ಗೆ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಮುದ್ರಿಸಲು ಕೆಳಗಿನಂತೆ ಬದಲಾಯಿಸಿ:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ಕ್ಯಾಮೆರಾವನ್ನು ಕಪಾಟಿನಲ್ಲಿರುವ ಕೆಲವು ಸ್ಟಾಕ್‌ನತ್ತ ತಿರುಗಿಸಿ ಅಪ್ಲಿಕೇಶನ್ ಚಲಾಯಿಸಿ. ಎಡ, ಮೇಲ್ಭಾಗ, ಅಗಲ ಮತ್ತು ಎತ್ತರದ ಮೌಲ್ಯಗಳು 0-1 ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಕನ್ಸೋಲ್‌ಗೆ ಮುದ್ರಿಸಲಾಗುತ್ತದೆ.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### ಕಾರ್ಯ - ಚಿತ್ರದ ಮೇಲೆ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಚಿತ್ರಿಸಿ

1. Pip ಪ್ಯಾಕೇಜ್ [Pillow](https://pypi.org/project/Pillow/) ಚಿತ್ರಗಳ ಮೇಲೆ ಚಿತ್ರಿಸಲು ಬಳಸಬಹುದು. ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ ಇದನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip3 install pillow
    ```

    ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ಸಕ್ರಿಯಗೊಳಿಸಿದ ವರ್ಚುವಲ್ ಪರಿಸರದ ಒಳಗಿನಿಂದ ಇದನ್ನು ಚಲಾಯಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ಕೆಳಗಿನ import ಹೇಳಿಕೆಯನ್ನು `app.py` ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಸೇರಿಸಿ:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    ಇದು ಚಿತ್ರವನ್ನು ಸಂಪಾದಿಸಲು ಅಗತ್ಯವಾದ ಕೋಡ್ ಅನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `app.py` ಫೈಲ್‌ನ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಹಿಂದೆ ಉಳಿಸಲಾದ ಚಿತ್ರವನ್ನು ಸಂಪಾದನೆಗಾಗಿ ತೆರೆಯುತ್ತದೆ. ನಂತರ ಇದು ಮುನ್ಸೂಚನೆಗಳ ಮೂಲಕ ಲೂಪ್ ಮಾಡಿ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಪಡೆಯುತ್ತದೆ ಮತ್ತು 0-1 ಮೌಲ್ಯಗಳಲ್ಲಿರುವ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ನ ಮೌಲ್ಯಗಳನ್ನು ಬಳಸಿಕೊಂಡು ಕೆಳಗಿನ ಬಲದ ನಿರ್ದೇಶಾಂಕವನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡುತ್ತದೆ. ನಂತರ ಚಿತ್ರದ ಸಂಬಂಧಿತ ಆಯಾಮದಿಂದ ಗುಣಿಸುವ ಮೂಲಕ ಇವುಗಳನ್ನು ಚಿತ್ರದ ನಿರ್ದೇಶಾಂಕಗಳಾಗಿ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ. ಉದಾಹರಣೆಗೆ, 600 ಪಿಕ್ಸೆಲ್ ಅಗಲದ ಚಿತ್ರದಲ್ಲಿ ಎಡದ ಮೌಲ್ಯ 0.5 ಆಗಿದ್ದರೆ, ಅದು 300ಕ್ಕೆ ಪರಿವರ್ತನೆಯಾಗುತ್ತದೆ (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ಕ್ಯಾಮೆರಾವನ್ನು ಕಪಾಟಿನಲ್ಲಿರುವ ಕೆಲವು ಸ್ಟಾಕ್‌ನತ್ತ ತಿರುಗಿಸಿ ಅಪ್ಲಿಕೇಶನ್ ಚಲಾಯಿಸಿ. ನೀವು `image.jpg` ಫೈಲ್ ಅನ್ನು VS Code ಎಕ್ಸ್‌ಪ್ಲೋರರ್‌ನಲ್ಲಿ ಕಾಣುತ್ತೀರಿ; ಅದನ್ನು ಆಯ್ಕೆ ಮಾಡಿದರೆ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ನೋಡಬಹುದು.

    ![ಪ್ರತಿಯೊಂದು ಡಬ್ಬಿಯ ಸುತ್ತಲೂ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳಿರುವ ಟೊಮೆಟೊ ಪೇಸ್ಟ್‌ನ 4 ಡಬ್ಬಿಗಳು](../../../../../translated_images/kn/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## ಸ್ಟಾಕ್ ಎಣಿಸಿ

ಮೇಲೆ ತೋರಿಸಿರುವ ಚಿತ್ರದಲ್ಲಿ, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳು ಸ್ವಲ್ಪ ಅತಿಕ್ರಮಿಸಿವೆ. ಈ ಅತಿಕ್ರಮಣವು ಇನ್ನೂ ಹೆಚ್ಚಾಗಿದ್ದರೆ, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳು ಒಂದೇ ವಸ್ತುವನ್ನು ಸೂಚಿಸಬಹುದು. ವಸ್ತುಗಳನ್ನು ಸರಿಯಾಗಿ ಎಣಿಸಲು, ಗಮನಾರ್ಹವಾಗಿ ಅತಿಕ್ರಮಿಸುವ ಬಾಕ್ಸ್‌ಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಕು.

### ಕಾರ್ಯ - ಅತಿಕ್ರಮಣವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಸ್ಟಾಕ್ ಎಣಿಸಿ

1. Pip ಪ್ಯಾಕೇಜ್ [Shapely](https://pypi.org/project/Shapely/) ಛೇದನವನ್ನು ಲೆಕ್ಕಿಸಲು ಬಳಸಬಹುದು. ನೀವು Raspberry Pi ಬಳಸುತ್ತಿದ್ದರೆ, ಮೊದಲು ಲೈಬ್ರರಿ ಅವಲಂಬನೆಯನ್ನು ಸ್ಥಾಪಿಸಬೇಕಾಗುತ್ತದೆ:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip3 install shapely
    ```

    ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ಸಕ್ರಿಯಗೊಳಿಸಿದ ವರ್ಚುವಲ್ ಪರಿಸರದ ಒಳಗಿನಿಂದ ಇದನ್ನು ಚಲಾಯಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ಕೆಳಗಿನ import ಹೇಳಿಕೆಯನ್ನು `app.py` ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಸೇರಿಸಿ:

    ```python
    from shapely.geometry import Polygon
    ```

    ಅತಿಕ್ರಮಣವನ್ನು ಲೆಕ್ಕಿಸಲು ಬಹುಭುಜಗಳನ್ನು ರಚಿಸಲು ಅಗತ್ಯವಾದ ಕೋಡ್ ಅನ್ನು ಇದು ಆಮದು ಮಾಡುತ್ತದೆ.

1. ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಚಿತ್ರಿಸುವ ಕೋಡ್‌ನ ಮೇಲೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    overlap_threshold = 0.20
    ```

    ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಒಂದೇ ವಸ್ತುವೆಂದು ಪರಿಗಣಿಸುವ ಮೊದಲು ಅನುಮತಿಸಲಾದ ಅತಿಕ್ರಮಣದ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣವನ್ನು ಇದು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. 0.20 ಎಂದರೆ 20% ಅತಿಕ್ರಮಣ.

1. Shapely ಬಳಸಿ ಅತಿಕ್ರಮಣವನ್ನು ಲೆಕ್ಕಿಸಲು, ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು Shapely ಬಹುಭುಜಗಳಾಗಿ ಪರಿವರ್ತಿಸಬೇಕು. ಇದನ್ನು ಮಾಡಲು ಕೆಳಗಿನ ಕಾರ್ಯವನ್ನು ಸೇರಿಸಿ:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ಇದು ಮುನ್ಸೂಚನೆಯ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್ ಬಳಸಿ ಬಹುಭುಜವನ್ನು ರಚಿಸುತ್ತದೆ.

1. ಅತಿಕ್ರಮಿಸುವ ವಸ್ತುಗಳನ್ನು ತೆಗೆದುಹಾಕುವ ತರ್ಕದಲ್ಲಿ, ಎಲ್ಲಾ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳನ್ನು ಹೋಲಿಸಲಾಗುತ್ತದೆ. ಯಾವುದೇ ಎರಡು ಮುನ್ಸೂಚನೆಗಳ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳು ನಿಗದಿತ ಮಿತಿಗಿಂತ ಹೆಚ್ಚು ಅತಿಕ್ರಮಿಸಿದರೆ, ಆ ಮುನ್ಸೂಚನೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಅಳಿಸಲಾಗುತ್ತದೆ. ಎಲ್ಲಾ ಮುನ್ಸೂಚನೆಗಳನ್ನು ಹೋಲಿಸಲು, ಮುನ್ಸೂಚನೆ 1 ಅನ್ನು 2, 3, 4 ಇತ್ಯಾದಿಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ, ನಂತರ 2 ಅನ್ನು 3, 4 ಇತ್ಯಾದಿಗಳೊಂದಿಗೆ ಹೋಲಿಸಬೇಕು. ಕೆಳಗಿನ ಕೋಡ್ ಇದನ್ನು ಮಾಡುತ್ತದೆ:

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

    ಅತಿಕ್ರಮಣವನ್ನು Shapely ಯ `Polygon.intersection` ವಿಧಾನವನ್ನು ಬಳಸಿ ಲೆಕ್ಕಿಸಲಾಗುತ್ತದೆ; ಇದು ಅತಿಕ್ರಮಣವನ್ನು ಒಳಗೊಂಡಿರುವ ಬಹುಭುಜವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ನಂತರ ಈ ಬಹುಭುಜದ ವಿಸ್ತೀರ್ಣವನ್ನು ಲೆಕ್ಕಿಸಲಾಗುತ್ತದೆ. ಈ ಅತಿಕ್ರಮಣ ಮಿತಿಯು ಸಂಪೂರ್ಣ ಮೌಲ್ಯವಲ್ಲ; ಇದು ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ನ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣವಾಗಿರಬೇಕು. ಆದ್ದರಿಂದ, ಅತ್ಯಂತ ಚಿಕ್ಕ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್ ಅನ್ನು ಕಂಡುಹಿಡಿದು, ಚಿಕ್ಕ ಬಾಕ್ಸ್‌ನ ಶೇಕಡಾವಾರು ಅತಿಕ್ರಮಣದ ಮಿತಿಯನ್ನು ಮೀರದಂತೆ ಅತಿಕ್ರಮಣದ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟಿರಬಹುದು ಎಂದು ಲೆಕ್ಕಿಸಲು ಅತಿಕ್ರಮಣ ಮಿತಿಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ಅತಿಕ್ರಮಣವು ಇದನ್ನು ಮೀರಿದರೆ, ಆ ಮುನ್ಸೂಚನೆಯನ್ನು ಅಳಿಸಲು ಗುರುತಿಸಲಾಗುತ್ತದೆ.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ಕ್ಯಾಮೆರಾವನ್ನು ಕಪಾಟಿನಲ್ಲಿರುವ ಕೆಲವು ಸ್ಟಾಕ್‌ನತ್ತ ತಿರುಗಿಸಿ ಅಪ್ಲಿಕೇಶನ್ ಚಲಾಯಿಸಿ. ಮಿತಿಗಿಂತ ಹೆಚ್ಚು ಅತಿಕ್ರಮಣವಿಲ್ಲದ ಬೌಂಡಿಂಗ್ ಬಾಕ್ಸ್‌ಗಳ ಸಂಖ್ಯೆಯನ್ನು ಔಟ್‌ಪುಟ್ ಸೂಚಿಸುತ್ತದೆ. ಮುನ್ಸೂಚನೆಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದನ್ನು ನೋಡಲು `overlap_threshold` ಮೌಲ್ಯವನ್ನು ಬದಲಾಯಿಸಿ ನೋಡಿ.

> ಈ ಕೋಡ್ ಅನ್ನು [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ಅಥವಾ [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಸ್ಟಾಕ್ ಎಣಿಕೆ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->