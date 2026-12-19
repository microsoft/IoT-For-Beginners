# صنّف صورة باستخدام مصنّف صور قائم على IoT Edge - عتاد إنترنت الأشياء الافتراضي وRaspberry Pi

في هذا الجزء من الدرس، ستستخدم مصنّف الصور الذي يعمل على جهاز IoT Edge.

## استخدام مصنّف IoT Edge

يمكن إعادة توجيه جهاز إنترنت الأشياء لاستخدام مصنّف صور IoT Edge. عنوان URL لمصنّف الصور هو `http://<IP address or name>/image`، مع استبدال `<IP address or name>` بعنوان IP أو اسم المضيف للكمبيوتر الذي يشغّل IoT Edge.

لا تعمل مكتبة Python الخاصة بـ Custom Vision إلا مع النماذج المستضافة سحابيًا، وليس النماذج المستضافة على IoT Edge. وهذا يعني أنك ستحتاج إلى استخدام REST API لاستدعاء المصنّف.

### المهمة - استخدام مصنّف IoT Edge

1. افتح `fruit-quality-detector` في VS Code إذا لم يكن مفتوحًا بالفعل. إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تفعيل البيئة الافتراضية.

1. افتح `app.py` وأزل عبارات الاستيراد من الملف `azure.cognitiveservices.vision.customvision.prediction` و `msrest.authentication`.

1. أضف عبارة الاستيراد التالية في أعلى الملف:

    ```python
    import requests
    ```

1. احذف كل التعليمات البرمجية بعد حفظ الصورة في ملف، بدءًا من `image_file.write(image.read())` وحتى نهاية الملف.

1. أضف التعليمات البرمجية التالية إلى نهاية الملف:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    استبدل `<URL>` بعنوان URL الخاص بالمصنّف.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. شغّل التعليمات البرمجية، مع توجيه الكاميرا نحو بعض الفاكهة، أو مجموعة صور مناسبة، أو فاكهة ظاهرة في كاميرا الويب إذا كنت تستخدم عتاد إنترنت الأشياء الافتراضي. سترى الناتج في وحدة التحكم:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) أو [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 نجح برنامج تصنيف جودة الفاكهة لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->