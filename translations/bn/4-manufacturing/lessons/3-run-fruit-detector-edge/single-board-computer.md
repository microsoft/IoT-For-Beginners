# IoT Edge-ভিত্তিক image classifier ব্যবহার করে একটি ছবি শ্রেণিবদ্ধ করুন - ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

এই পাঠের এই অংশে, আপনি IoT Edge ডিভাইসে চলমান Image Classifier ব্যবহার করবেন।

## IoT Edge classifier ব্যবহার করুন

IoT ডিভাইসটিকে IoT Edge image classifier ব্যবহার করার জন্য পুনর্নির্দেশ করা যায়। Image Classifier-এর URL হলো `http://<IP address or name>/image`; এখানে `<IP address or name>` এর জায়গায় IoT Edge চালানো কম্পিউটারের IP ঠিকানা বা হোস্টনেম বসান।

Custom Vision-এর Python লাইব্রেরি শুধু ক্লাউডে হোস্ট করা মডেলের সঙ্গে কাজ করে, IoT Edge-এ হোস্ট করা মডেলের সঙ্গে নয়। তাই classifier-কে কল করতে আপনাকে REST API ব্যবহার করতে হবে।

### কাজ - IoT Edge classifier ব্যবহার করুন

1. খুলুন `fruit-quality-detector` প্রকল্পটি VS Code-এ, যদি এটি আগে থেকেই খোলা না থাকে। ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে, ভার্চুয়াল এনভায়রনমেন্ট সক্রিয় আছে কিনা নিশ্চিত করুন।

1. খুলুন `app.py` ফাইলটি, এবং `azure.cognitiveservices.vision.customvision.prediction` থেকে import স্টেটমেন্টগুলো সরিয়ে ফেলুন `msrest.authentication`.

1. ফাইলের শুরুতে নিচের import-টি যোগ করুন:

    ```python
    import requests
    ```

1. ছবিটি ফাইলে সংরক্ষণ করার পরের সমস্ত কোড মুছে ফেলুন, `image_file.write(image.read())` থেকে ফাইলের শেষ পর্যন্ত।

1. ফাইলের শেষে নিচের কোডটি যোগ করুন:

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

    প্রতিস্থাপন করুন `<URL>` আপনার classifier-এর URL দিয়ে।

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. ক্যামেরাটি কিছু ফলের দিকে তাক করে, অথবা উপযুক্ত ছবি নির্বাচন করে, কিংবা ভার্চুয়াল IoT হার্ডওয়্যার ব্যবহার করলে ওয়েবক্যামে ফল দেখিয়ে আপনার কোড চালান। কনসোলে আউটপুট দেখতে পাবেন:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 এই কোডটি পাওয়া যাবে [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) অথবা [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ফোল্ডারে।

😀 আপনার ফলের মান শ্রেণিবদ্ধ করার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->