# একটি ছবি ক্যাপচার করুন - ভার্চুয়াল IoT হার্ডওয়্যার

এই পাঠের এই অংশে, আপনি আপনার ভার্চুয়াল IoT ডিভাইসে একটি ক্যামেরা সেন্সর যোগ করবেন এবং সেখান থেকে ছবি পড়বেন।

## হার্ডওয়্যার

ভার্চুয়াল IoT ডিভাইসটি একটি সিমুলেটেড ক্যামেরা ব্যবহার করবে, যেটি ফাইল থেকে অথবা আপনার ওয়েবক্যাম থেকে ছবি পাঠায়।

### CounterFit-এ ক্যামেরা যোগ করুন

ভার্চুয়াল ক্যামেরা ব্যবহার করতে, আপনাকে CounterFit অ্যাপে একটি ক্যামেরা যোগ করতে হবে

#### কাজ - CounterFit-এ ক্যামেরা যোগ করুন

CounterFit অ্যাপে ক্যামেরা যোগ করুন।

1. আপনার কম্পিউটারে একটি ফোল্ডারে নতুন Python অ্যাপ তৈরি করুন, যার নাম `fruit-quality-detector` এবং একটি মাত্র ফাইল রাখুন, যার নাম `app.py` এবং একটি Python ভার্চুয়াল এনভায়রনমেন্ট তৈরি করে CounterFit pip প্যাকেজগুলো যোগ করুন।

    > ⚠️ প্রয়োজনে আপনি দেখতে পারেন [পাঠ ১-এ CounterFit Python প্রজেক্ট তৈরি ও সেট আপ করার নির্দেশনা](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Camera সেন্সরের সঙ্গে যোগাযোগ করতে পারে এমন একটি CounterFit shim ইনস্টল করার জন্য আরেকটি Pip প্যাকেজ ইনস্টল করুন, যা এর কিছু বৈশিষ্ট্য সিমুলেট করে [Picamera Pip প্যাকেজ](https://pypi.org/project/picamera/). ভার্চুয়াল এনভায়রনমেন্ট সক্রিয় থাকা অবস্থায় টার্মিনাল থেকে এটি ইনস্টল করতে ভুলবেন না।

    ```sh
    pip install counterfit-shims-picamera
    ```

1. CounterFit ওয়েব অ্যাপটি চালু আছে কি না নিশ্চিত করুন

1. একটি ক্যামেরা তৈরি করুন:

    1. এর *সেন্সর তৈরি করুন* বক্সে *সেন্সর* প্যান থেকে ড্রপ-ডাউন খুলে *সেন্সরের ধরন* বক্সে নির্বাচন করুন *ক্যামেরা*.

    1. এর *নাম* এভাবে সেট করুন `Picamera`

    1. নির্বাচন করুন **যোগ করুন** ক্যামেরা তৈরি করতে বোতামটি

    ![ক্যামেরার সেটিংস](../../../../../translated_images/bn/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    ক্যামেরাটি তৈরি হবে এবং সেন্সর তালিকায় দেখা যাবে।

    ![তৈরি করা ক্যামেরা](../../../../../translated_images/bn/counterfit-camera.001ec52194c8ee5d.webp)

## ক্যামেরা প্রোগ্রাম করুন

ভার্চুয়াল IoT ডিভাইসটিকে এখন ভার্চুয়াল ক্যামেরা ব্যবহার করার জন্য প্রোগ্রাম করা যাবে।

### কাজ - ক্যামেরা প্রোগ্রাম করুন

ডিভাইসটি প্রোগ্রাম করুন।

1. নিশ্চিত করুন যে `fruit-quality-detector` অ্যাপটি VS Code-এ খোলা আছে

1. খুলুন `app.py` ফাইলটি

1. সংযোগ করতে নিচের কোডটি এর শুরুতে যোগ করুন `app.py` অ্যাপটিকে CounterFit-এর সঙ্গে:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. আপনার `app.py` ফাইলে নিচের কোডটি যোগ করুন:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    এই কোডে প্রয়োজনীয় কয়েকটি লাইব্রেরি ইমপোর্ট করা হয়েছে, যার মধ্যে রয়েছে `PiCamera` ক্লাসটি counterfit_shims_picamera লাইব্রেরি থেকে।

1. ক্যামেরা চালু করতে এর নিচে নিচের কোডটি যোগ করুন:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    এই কোডটি একটি PiCamera অবজেক্ট তৈরি করে এবং রেজোলিউশন 640x480 সেট করে। আরও বেশি রেজোলিউশন সমর্থিত হলেও, ইমেজ ক্লাসিফায়ার আরও অনেক ছোট ছবি নিয়ে কাজ করে (227x227) তাই এর চেয়ে বড় ছবি ক্যাপচার করে পাঠানোর দরকার নেই।

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. ছবিটি বাইনারি ডেটা হিসেবে ক্যাপচার করতে এর নিচে নিচের কোডটি যোগ করুন:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    এই কোডটি একটি `BytesIO` অবজেক্ট তৈরি করে, যেখানে বাইনারি ডেটা রাখা হয়। ক্যামেরা থেকে ছবিটি JPEG ফাইল হিসেবে পড়ে এই অবজেক্টে রাখা হয়। ডেটার মধ্যে অবজেক্টটি কোথায় আছে তা বোঝার জন্য এতে একটি অবস্থান নির্দেশক থাকে, যাতে প্রয়োজনে শেষে আরও ডেটা লেখা যায়। তাই `image.seek(0)` লাইনটি এই অবস্থানকে শুরুতে ফিরিয়ে আনে, যাতে পরে সব ডেটা পড়া যায়।

1. এর নিচে, ছবিটি ফাইলে সংরক্ষণ করতে নিচের কোডটি যোগ করুন:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    এই কোডটি `image.jpg` নামক একটি ফাইল লেখার জন্য খোলে, তারপর `BytesIO` অবজেক্ট থেকে সব ডেটা পড়ে ফাইলে লেখে।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit-এর ক্যামেরা যে ছবিটি ক্যাপচার করবে, সেটি কনফিগার করুন। আপনি *উৎস* এ সেট করতে পারেন *ফাইল*, এরপর একটি ছবি ফাইল আপলোড করুন, অথবা *উৎস* এ সেট করুন *ওয়েবক্যাম*, এবং আপনার ওয়েবক্যাম থেকে ছবি ক্যাপচার হবে। ছবি নির্বাচন করার বা ওয়েবক্যাম বেছে নেওয়ার পর **সেট** বোতামটি নির্বাচন করতে ভুলবেন না।

    ![CounterFit-এ ছবির উৎস হিসেবে একটি ফাইল সেট করা আছে, আর ওয়েবক্যাম সেট করে প্রিভিউতে একজন ব্যক্তিকে কলা ধরে থাকতে দেখা যাচ্ছে](../../../../../translated_images/bn/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. একটি ছবি ক্যাপচার করে সংরক্ষণ করা হবে `image.jpg` বর্তমান ফোল্ডারে। VS Code এক্সপ্লোরারে এই ফাইলটি দেখতে পাবেন। ছবিটি দেখতে ফাইলটি নির্বাচন করুন। ঘোরানোর প্রয়োজন হলে, `camera.rotation = 0` লাইনটি প্রয়োজনমতো আপডেট করে আরেকটি ছবি তুলুন।

> 💁 আপনি এই কোডটি খুঁজে পাবেন [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) ফোল্ডারে।

😀 আপনার ক্যামেরা প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->