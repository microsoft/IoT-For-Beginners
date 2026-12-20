# ضبط مؤقّت - عتاد إنترنت الأشياء الافتراضي وRaspberry Pi

في هذا الجزء من الدرس، ستستدعي الشيفرة عديمة الخادم لفهم الكلام، وضبط مؤقّت على جهاز إنترنت الأشياء الافتراضي أو Raspberry Pi استنادًا إلى النتائج.

## ضبط مؤقّت

يجب إرسال النص الناتج عن استدعاء تحويل الكلام إلى نص إلى الشيفرة عديمة الخادم لمعالجته بواسطة LUIS، والحصول على عدد الثواني للمؤقّت. ويمكن استخدام هذا العدد لضبط مؤقّت.

يمكن ضبط المؤقّتات باستخدام فئة Python `threading.Timer` class. تستقبل هذه الفئة مدة تأخير ودالة، وبعد انقضاء مدة التأخير، تُنفَّذ الدالة.

### المهمة - إرسال النص إلى الدالة عديمة الخادم

1. افتح مشروع `smart-timer` في VS Code، وتأكد من تحميل البيئة الافتراضية في الطرفية إذا كنت تستخدم جهاز إنترنت الأشياء افتراضيًا.

1. أعلى الدالة `process_text` عرّف دالة باسم `get_timer_time` لاستدعاء نقطة نهاية REST التي أنشأتها:

    ```python
    def get_timer_time(text):
    ```

1. أضف الشيفرة التالية إلى هذه الدالة لتعريف عنوان URL المراد استدعاؤه:

    ```python
    url = '<URL>'
    ```

    استبدل `<URL>` بعنوان URL لنقطة نهاية REST التي أنشأتها في الدرس السابق، سواء على حاسوبك أو في السحابة.

1. أضف الشيفرة التالية لتعيين النص كخاصية تُمرَّر بصيغة JSON إلى الاستدعاء:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. أسفل هذا، استخرج `seconds` من حمولة الاستجابة، وأعِد 0 إذا فشل الاستدعاء:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    تعيد استدعاءات HTTP الناجحة رمز حالة ضمن نطاق 200، وتعيد شيفرتك عديمة الخادم الرمز 200 إذا عولج النص وتعرّف عليه على أنه نية ضبط المؤقّت.

### المهمة - ضبط مؤقّت في خيط تنفيذ يعمل في الخلفية

1. أضف عبارة الاستيراد التالية في أعلى الملف لاستيراد مكتبة threading في Python:

    ```python
    import threading
    ```

1. أعلى الدالة `process_text` أضف دالة للتحدث بردّ. في الوقت الحالي، ستكتب هذه الدالة في وحدة التحكم فحسب، لكن لاحقًا في هذا الدرس ستنطق النص.

    ```python
    def say(text):
        print(text)
    ```

1. أضف أسفل هذا دالةً سيستدعيها المؤقّت للإعلان عن اكتماله:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    تستقبل هذه الدالة عدد الدقائق والثواني للمؤقّت، وتُنشئ جملة للإعلان عن اكتماله. وستتحقق من عدد الدقائق والثواني، ولن تضمّن إلا وحدات الوقت التي لها قيمة. على سبيل المثال، إذا كان عدد الدقائق 0، فستُضمّن الثواني فقط في الرسالة. ثم تُمرَّر هذه الجملة إلى الدالة `say` الدالة.

1. أضف أسفل هذا الدالة التالية `create_timer` لإنشاء مؤقّت:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    تستقبل هذه الدالة إجمالي عدد الثواني للمؤقّت الذي سيُرسل في الأمر، وتحول هذا العدد إلى دقائق وثوانٍ. ثم تنشئ كائن مؤقّت وتبدأ تشغيله باستخدام إجمالي عدد الثواني، مع تمرير الدالة `announce_timer` وقائمة تحتوي على الدقائق والثواني. عند انقضاء المؤقّت، ستستدعي الدالة `announce_timer` وستمرر محتويات هذه القائمة كوسيطات؛ لذا سيُمرر العنصر الأول في القائمة باعتباره وسيط `minutes` والعنصر الثاني باعتباره وسيط `seconds` كذلك.

1. في نهاية الدالة `create_timer` أضف بعض الشيفرة لإنشاء رسالة تُقال للمستخدم للإعلان عن بدء المؤقّت:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    مرة أخرى، لا يتضمن هذا إلا وحدة الوقت التي لها قيمة. ثم تُمرَّر هذه الجملة إلى الدالة `say` الدالة.

1. أضف ما يلي إلى نهاية الدالة `process_text` لاستخراج مدة المؤقّت من النص، ثم إنشاء المؤقّت:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    لا يُنشأ المؤقّت إلا إذا كان عدد الثواني أكبر من 0.

1. شغّل التطبيق، وتأكد من تشغيل تطبيق الدوال أيضًا. اضبط بعض المؤقّتات، وسيُظهر الناتج ضبط المؤقّت، ثم يُظهر وقت انقضائه:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) أو [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 نجح برنامج المؤقّت لديك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->