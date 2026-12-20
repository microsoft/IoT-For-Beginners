# Count stock from your IoT device - Virtual IoT Hardware and Raspberry Pi

You fit use the predictions together with their bounding boxes to count stock for one image

## Show bounding boxes

As one useful debugging step, no be only say you fit print the bounding boxes, you fit draw dem too for the image wey save for disk when you capture am.

### Task - print the bounding boxes

1. Make sure say the `stock-counter` project dey open for VS Code, and the virtual environment don activate if you dey use virtual IoT device.

1. Change the `print` statement for the `for` loop to the following one so e go print the bounding boxes for the console:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Run the app with the camera facing some stock for shelf. The bounding boxes go print for the console, with left, top, width and height values from 0-1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Task - draw bounding boxes for the image

1. The Pip package [Pillow](https://pypi.org/project/Pillow/) fit help you draw for images. Install am with this command:

    ```sh
    pip3 install pillow
    ```

    If you dey use virtual IoT device, make sure say you run this from inside the activated virtual environment.

1. Add the following import statement for the top of the `app.py` file:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    This one imports code wey you need to edit the image.

1. Add the following code for the end of the `app.py` file:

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

    This code opens the image wey dem save earlier, make you edit am. E then dey go through the predictions to get the bounding boxes, and e calculate the bottom-right coordinate with the bounding box values from 0-1. Dem then turn am to image coordinates by multiplying am by the correct dimension of the image. For example, if the left value na 0.5 for image wey wide reach 600 pixels, this go turn am to 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Run the app with the camera facing some stock for shelf. You go see the `image.jpg` file for the VS Code explorer, and you go fit select am to see the bounding boxes.

    ![4 cans of tomato paste, with bounding boxes around each can](../../../../../translated_images/pcm/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Count stock

For the image wey dem show above, the bounding boxes overlap small. If this overlap big well-well, the bounding boxes fit dey point to the same object. To count the objects well, you need ignore boxes wey overlap plenty.

### Task - count stock and ignore overlap

1. The Pip package [Shapely](https://pypi.org/project/Shapely/) fit help calculate the intersection. If you dey use Raspberry Pi, you go need install one library dependency first:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Install the Shapely Pip package:

    ```sh
    pip3 install shapely
    ```

    If you dey use virtual IoT device, make sure say you run this from inside the activated virtual environment.

1. Add the following import statement for the top of the `app.py` file:

    ```python
    from shapely.geometry import Polygon
    ```

    This one imports code wey you need to create polygons to calculate overlap.

1. Add the following code above the code wey dey draw the bounding boxes:

    ```python
    overlap_threshold = 0.20
    ```

    This one set the percentage of overlap wey e allow before e consider the bounding boxes as the same object. 0.20 mean 20% overlap.

1. To calculate overlap with Shapely, you need convert the bounding boxes to Shapely polygons. Add the following function to do this:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    This one create polygon with the bounding box of one prediction.

1. The logic to remove overlapping objects dey compare all the bounding boxes, and if any pair of predictions get bounding boxes wey overlap pass the threshold, e delete one of the predictions. To compare all the predictions, you compare prediction 1 with 2, 3, 4, and so on, then 2 with 3, 4, and so on. The following code dey do this:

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

    Dem calculate the overlap with the Shapely `Polygon.intersection` method wey dey return one polygon wey show the overlap. Dem then calculate the area from this polygon. This overlap threshold no be one fixed value; e need to be percentage of the bounding box. So dem go find the smallest bounding box, then use the overlap threshold to calculate the area wey the overlap fit reach without passing the percentage threshold for the smallest bounding box. If the overlap pass this, dem mark the prediction for deletion.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Run the app with the camera facing some stock for shelf. The output go show the number of bounding boxes wey no overlap pass the threshold. Try adjust the `overlap_threshold` value to see predictions wey the app ignore.

> 💁 You fit find this code for the [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) or [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) folder.

😀 Your stock counter program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->