# រាប់ស្តុកពីឧបករណ៍ IoT របស់អ្នក - ផ្នែករឹង IoT និម្មិត និង Raspberry Pi

ការរួមបញ្ចូលការព្យាករណ៍ និងប្រអប់កំណត់ព្រំដែនអាចប្រើសម្រាប់រាប់ស្តុកក្នុងរូបភាព

## បង្ហាញប្រអប់កំណត់ព្រំដែន

ជំហានជួយបំបាត់កំហុសដែលមានប្រយោជន៍មួយគឺ អ្នកមិនត្រឹមតែអាចបោះពុម្ពប្រអប់កំណត់ព្រំដែនប៉ុណ្ណោះទេ ប៉ុន្តែអ្នកក៏អាចគូរវានៅលើរូបភាពដែលបានរក្សាទុកក្នុងថាស នៅពេលថតរូបភាពផងដែរ។

### កិច្ចការ - បោះពុម្ពប្រអប់កំណត់ព្រំដែន

1. សូមប្រាកដថា `stock-counter` គម្រោងត្រូវបានបើកក្នុង VS Code ហើយបរិស្ថាននិម្មិតត្រូវបានធ្វើឱ្យសកម្ម ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត។

1. ប្តូរ `print` សេចក្តីថ្លែងការណ៍នៅក្នុង `for` រង្វិលជុំទៅជាដូចខាងក្រោម ដើម្បីបោះពុម្ពប្រអប់កំណត់ព្រំដែនទៅកុងសូល៖

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ដំណើរការកម្មវិធី ដោយបែរកាមេរ៉ាទៅកាន់ស្តុកខ្លះនៅលើធ្នើ។ ប្រអប់កំណត់ព្រំដែននឹងត្រូវបានបោះពុម្ពទៅកុងសូល ដោយមានតម្លៃឆ្វេង កំពូល ទទឹង និងកម្ពស់ចាប់ពី 0-1។

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### កិច្ចការ - គូរប្រអប់កំណត់ព្រំដែនលើរូបភាព

1. កញ្ចប់ Pip [Pillow](https://pypi.org/project/Pillow/) អាចប្រើសម្រាប់គូរលើរូបភាព។ ដំឡើងវាដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    pip3 install pillow
    ```

    ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាដំណើរការពាក្យបញ្ជានេះពីក្នុងបរិស្ថាននិម្មិតដែលបានធ្វើឱ្យសកម្ម។

1. បន្ថែមសេចក្តីថ្លែងការណ៍ import ខាងក្រោមទៅផ្នែកខាងលើនៃ `app.py` ឯកសារ៖

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    វានាំចូលកូដដែលត្រូវការសម្រាប់កែសម្រួលរូបភាព។

1. បន្ថែមកូដខាងក្រោមទៅចុងបញ្ចប់នៃ `app.py` ឯកសារ៖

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

    កូដនេះបើករូបភាពដែលបានរក្សាទុកមុននេះ ដើម្បីកែសម្រួល។ បន្ទាប់មក វាធ្វើរង្វិលជុំលើការព្យាករណ៍ ដើម្បីទទួលបានប្រអប់កំណត់ព្រំដែន ហើយគណនាកូអរដោនេជ្រុងខាងក្រោមស្តាំ ដោយប្រើតម្លៃប្រអប់កំណត់ព្រំដែនចាប់ពី 0-1។ បន្ទាប់មក តម្លៃទាំងនេះត្រូវបានបម្លែងទៅជាកូអរដោនេរូបភាព ដោយគុណនឹងវិមាត្រដែលត្រូវគ្នារបស់រូបភាព។ ឧទាហរណ៍ ប្រសិនបើតម្លៃខាងឆ្វេងគឺ 0.5 នៅលើរូបភាពដែលមានទទឹង 600 ភីកសែល នោះវានឹងត្រូវបម្លែងទៅជា 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ដំណើរការកម្មវិធី ដោយបែរកាមេរ៉ាទៅកាន់ស្តុកខ្លះនៅលើធ្នើ។ អ្នកនឹងឃើញឯកសារ `image.jpg` នៅក្នុងកម្មវិធីរុករកឯកសាររបស់ VS Code ហើយអ្នកអាចជ្រើសរើសវា ដើម្បីមើលប្រអប់កំណត់ព្រំដែន។

    ![កំប៉ុងបិទភ្ជាប់ប៉េងប៉ោះ 4 កំប៉ុង ដែលមានប្រអប់កំណត់ព្រំដែនជុំវិញកំប៉ុងនីមួយៗ](../../../../../translated_images/km/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## រាប់ស្តុក

ក្នុងរូបភាពដែលបង្ហាញខាងលើ ប្រអប់កំណត់ព្រំដែនត្រួតស៊ីគ្នាបន្តិច។ ប្រសិនបើការត្រួតស៊ីគ្នានេះធំជាងនេះច្រើន នោះប្រអប់កំណត់ព្រំដែនអាចបង្ហាញពីវត្ថុតែមួយ។ ដើម្បីរាប់វត្ថុឱ្យបានត្រឹមត្រូវ អ្នកត្រូវមិនរាប់ប្រអប់ដែលត្រួតស៊ីគ្នាយ៉ាងខ្លាំង។

### កិច្ចការ - រាប់ស្តុកដោយមិនរាប់ការត្រួតស៊ីគ្នា

1. កញ្ចប់ Pip [Shapely](https://pypi.org/project/Shapely/) អាចប្រើសម្រាប់គណនាផ្នែកប្រសព្វ។ ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi អ្នកត្រូវដំឡើងភាពអាស្រ័យរបស់បណ្ណាល័យជាមុន៖

    ```sh
    sudo apt install libgeos-dev
    ```

1. ដំឡើងកញ្ចប់ Shapely Pip៖

    ```sh
    pip3 install shapely
    ```

    ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាដំណើរការពាក្យបញ្ជានេះពីក្នុងបរិស្ថាននិម្មិតដែលបានធ្វើឱ្យសកម្ម។

1. បន្ថែមសេចក្តីថ្លែងការណ៍ import ខាងក្រោមទៅផ្នែកខាងលើនៃ `app.py` ឯកសារ៖

    ```python
    from shapely.geometry import Polygon
    ```

    វានាំចូលកូដដែលត្រូវការសម្រាប់បង្កើតពហុកោណ ដើម្បីគណនាការត្រួតស៊ីគ្នា។

1. នៅពីលើកូដដែលគូរប្រអប់កំណត់ព្រំដែន បន្ថែមកូដខាងក្រោម៖

    ```python
    overlap_threshold = 0.20
    ```

    វាកំណត់ភាគរយនៃការត្រួតស៊ីគ្នាដែលអនុញ្ញាត មុនពេលចាត់ទុកប្រអប់កំណត់ព្រំដែនថាជាវត្ថុតែមួយ។ 0.20 កំណត់ការត្រួតស៊ីគ្នា 20%។

1. ដើម្បីគណនាការត្រួតស៊ីគ្នាដោយប្រើ Shapely ប្រអប់កំណត់ព្រំដែនត្រូវបម្លែងទៅជាពហុកោណ Shapely។ បន្ថែមអនុគមន៍ខាងក្រោមដើម្បីធ្វើដូចនេះ៖

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    វាបង្កើតពហុកោណដោយប្រើប្រអប់កំណត់ព្រំដែននៃការព្យាករណ៍។

1. តក្កវិធីសម្រាប់ដកវត្ថុដែលត្រួតស៊ីគ្នាចេញ គឺប្រៀបធៀបប្រអប់កំណត់ព្រំដែនទាំងអស់ ហើយប្រសិនបើប្រអប់កំណត់ព្រំដែនរបស់ការព្យាករណ៍គូណាមួយត្រួតស៊ីគ្នាលើសកម្រិតកំណត់ នោះត្រូវលុបការព្យាករណ៍មួយចេញ។ ដើម្បីប្រៀបធៀបការព្យាករណ៍ទាំងអស់ អ្នកប្រៀបធៀបការព្យាករណ៍ទី 1 ជាមួយទី 2 ទី 3 ទី 4 ជាដើម បន្ទាប់មកប្រៀបធៀបទី 2 ជាមួយទី 3 ទី 4 ជាដើម។ កូដខាងក្រោមធ្វើដូចនេះ៖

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

    ការត្រួតស៊ីគ្នាត្រូវបានគណនាដោយប្រើវិធីសាស្ត្រ `Polygon.intersection` របស់ Shapely ដែលត្រឡប់មកវិញនូវពហុកោណដែលត្រួតស៊ីគ្នា។ បន្ទាប់មក ផ្ទៃក្រឡាត្រូវបានគណនាពីពហុកោណនេះ។ កម្រិតកំណត់នៃការត្រួតស៊ីគ្នានេះមិនមែនជាតម្លៃដាច់ខាតទេ ប៉ុន្តែត្រូវកំណត់ជាភាគរយនៃប្រអប់កំណត់ព្រំដែន។ ដូច្នេះ គេរកប្រអប់កំណត់ព្រំដែនដែលតូចបំផុត ហើយប្រើកម្រិតកំណត់នៃការត្រួតស៊ីគ្នា ដើម្បីគណនាថាតើផ្ទៃក្រឡានៃការត្រួតស៊ីគ្នាអាចមានប៉ុន្មាន ដោយមិនឱ្យលើសភាគរយកំណត់នៃការត្រួតស៊ីគ្នារបស់ប្រអប់កំណត់ព្រំដែនតូចបំផុត។ ប្រសិនបើការត្រួតស៊ីគ្នាលើសពីនេះ ការព្យាករណ៍នោះត្រូវបានសម្គាល់ថាត្រូវលុបចេញ។

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ដំណើរការកម្មវិធី ដោយបែរកាមេរ៉ាទៅកាន់ស្តុកខ្លះនៅលើធ្នើ។ លទ្ធផលនឹងបង្ហាញចំនួនប្រអប់កំណត់ព្រំដែនដែលមិនត្រួតស៊ីគ្នាលើសកម្រិតកំណត់។ សាកល្បងកែតម្លៃ `overlap_threshold` ដើម្បីមើលការព្យាករណ៍ដែលត្រូវបានមិនរាប់។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ឬ [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ។

😀 កម្មវិធីរាប់ស្តុករបស់អ្នកបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->