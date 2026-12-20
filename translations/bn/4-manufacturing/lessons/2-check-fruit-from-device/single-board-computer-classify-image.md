# একটি ছবি শ্রেণিবদ্ধ করুন - ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

এই পাঠের অংশে, আপনি ক্যামেরায় তোলা ছবিটি শ্রেণিবদ্ধ করার জন্য Custom Vision পরিষেবায় পাঠাবেন।

## Custom Vision-এ ছবি পাঠান

Custom Vision পরিষেবায় একটি Python SDK রয়েছে, যা দিয়ে আপনি ছবি শ্রেণিবদ্ধ করতে পারেন।

### কাজ - Custom Vision-এ ছবি পাঠান

1. খুলুন `fruit-quality-detector` ফোল্ডারটি VS Code-এ। আপনি যদি ভার্চুয়াল IoT ডিভাইস ব্যবহার করেন, তাহলে টার্মিনালে ভার্চুয়াল এনভায়রনমেন্ট চালু আছে কি না নিশ্চিত করুন।

1. Custom Vision-এ ছবি পাঠানোর Python SDK একটি Pip প্যাকেজ হিসেবে পাওয়া যায়। নিচের কমান্ডটি দিয়ে এটি ইনস্টল করুন:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. ফাইলের শীর্ষে নিচের import স্টেটমেন্টগুলো যোগ করুন: `app.py` ফাইল:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    এতে Custom Vision লাইব্রেরির কিছু মডিউল যুক্ত হবে—একটি prediction key দিয়ে প্রমাণীকরণের জন্য এবং অন্যটি এমন একটি prediction client class সরবরাহ করে, যা Custom Vision-এ কল করতে পারে।

1. ফাইলের শেষে নিচের কোডটি যোগ করুন:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    প্রতিস্থাপন করুন `<prediction_url>` আপনি যে URL-টি কপি করেছেন, তা দিয়ে *Prediction URL* ডায়ালগ থেকে, যা এই পাঠের আগে দেখানো হয়েছিল। প্রতিস্থাপন করুন `<prediction key>` একই ডায়ালগ থেকে কপি করা prediction key দিয়ে।

1. Custom Vision যে prediction URL দিয়েছিল, সেটি *Prediction URL* ডায়ালগটি সরাসরি REST endpoint-এ কল করার জন্য তৈরি। Python SDK-তে URL-এর বিভিন্ন অংশ বিভিন্ন জায়গায় ব্যবহার করা হয়। URL-টিকে প্রয়োজনীয় অংশে ভাগ করতে নিচের কোডটি যোগ করুন:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    এটি URL-টিকে ভাগ করে এর endpoint বের করে `https://<location>.api.cognitive.microsoft.com`, project ID এবং প্রকাশিত iteration-এর নাম।

1. prediction করার জন্য নিচের কোড দিয়ে একটি predictor object তৈরি করুন:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    এটি `prediction_credentials` prediction key-টিকে মোড়কবদ্ধ করে। এরপর এগুলো endpoint-এ নির্দেশ করা একটি prediction client object তৈরি করতে ব্যবহৃত হয়।

1. নিচের কোডটি ব্যবহার করে ছবিটি Custom Vision-এ পাঠান:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    এটি ছবিটিকে আবার শুরুতে ফিরিয়ে নিয়ে prediction client-এ পাঠায়।

1. সবশেষে, নিচের কোডটি দিয়ে ফলাফল দেখান:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    এটি ফেরত আসা সব prediction-এর মধ্য দিয়ে লুপ চালিয়ে টার্মিনালে সেগুলো দেখাবে। ফেরত আসা probability-গুলো ০ থেকে ১ পর্যন্ত floating-point সংখ্যা; ০ মানে ট্যাগটির সঙ্গে মেলার সম্ভাবনা ০%, আর ১ মানে ১০০%।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. আপনার ক্যামেরা কিছু ফলের দিকে তাক করে কোডটি চালান। অথবা উপযুক্ত কোনো ছবির সেট ব্যবহার করুন, কিংবা ভার্চুয়াল IoT হার্ডওয়্যার ব্যবহার করলে ওয়েবক্যামে দেখা যাচ্ছে এমন ফল ব্যবহার করুন। কনসোলে আউটপুট দেখতে পাবেন:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    তোলা ছবিটি এবং এই মানগুলো দেখতে পাবেন **Predictions** Custom Vision-এর ট্যাবে।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/bn/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 এই কোডটি পাবেন [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) অথবা [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ফোল্ডারে।

😀 আপনার ফলের গুণমান শ্রেণিবিন্যাসের প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->