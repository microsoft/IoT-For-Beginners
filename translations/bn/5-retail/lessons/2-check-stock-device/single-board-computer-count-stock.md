# আপনার IoT ডিভাইস থেকে স্টকের হিসাব রাখুন - ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

পূর্বাভাস এবং সেগুলোর বাউন্ডিং বক্স একত্রে ব্যবহার করে একটি ছবিতে স্টকের হিসাব রাখা যায়

## বাউন্ডিং বক্স দেখান

সহায়ক ডিবাগিংয়ের একটি ধাপ হিসেবে আপনি শুধু বাউন্ডিং বক্স প্রিন্ট করতেই পারেন না, বরং ছবি তোলার সময় ডিস্কে সংরক্ষিত ছবিতেও সেগুলো আঁকতে পারেন।

### কাজ - বাউন্ডিং বক্স প্রিন্ট করুন

1. নিশ্চিত করুন যে `stock-counter` প্রকল্পটি VS Code-এ খোলা আছে এবং আপনি ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে ভার্চুয়াল পরিবেশটি সক্রিয় করা হয়েছে।

1. পরিবর্তন করুন `print` বিবৃতিটি `for` লুপে নিচের মতো করে, যাতে কনসোলে বাউন্ডিং বক্সগুলো প্রিন্ট হয়:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ক্যামেরাটি তাকের কিছু স্টকের দিকে তাক করে অ্যাপটি চালান। বাউন্ডিং বক্সগুলো কনসোলে প্রিন্ট হবে; বাম, ওপর, প্রস্থ এবং উচ্চতার মান ০ থেকে ১-এর মধ্যে থাকবে।

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### কাজ - ছবিতে বাউন্ডিং বক্স আঁকুন

1. Pip প্যাকেজ [Pillow](https://pypi.org/project/Pillow/) ছবিতে আঁকার জন্য ব্যবহার করা যায়। নিচের কমান্ডটি দিয়ে এটি ইনস্টল করুন:

    ```sh
    pip3 install pillow
    ```

    আপনি ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে, সক্রিয় ভার্চুয়াল পরিবেশের ভেতর থেকে এটি চালাতে ভুলবেন না।

1. নিচের import বিবৃতিটি যোগ করুন `app.py` ফাইলের শুরুতে:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    এটি ছবি সম্পাদনা করার জন্য প্রয়োজনীয় কোড ইমপোর্ট করে।

1. নিচের কোডটি ফাইলের `app.py` শেষে যোগ করুন:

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

    এই কোডটি আগে সংরক্ষিত ছবিটি সম্পাদনার জন্য খোলে। এরপর এটি পূর্বাভাসগুলো ঘুরে দেখে বাউন্ডিং বক্সগুলো সংগ্রহ করে এবং বাউন্ডিং বক্সের ০–১ মান ব্যবহার করে নিচের ডান কোণের স্থানাঙ্ক হিসাব করে। তারপর ছবির সংশ্লিষ্ট মাত্রা দিয়ে গুণ করে এগুলোকে ছবির স্থানাঙ্কে রূপান্তর করা হয়। উদাহরণস্বরূপ, ৬০০ পিক্সেল চওড়া ছবিতে বামের মান ০.৫ হলে, এটি ৩০০-এ রূপান্তরিত হবে (০.৫ x ৬০০ = ৩০০).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ক্যামেরাটি তাকের কিছু স্টকের দিকে তাক করে অ্যাপটি চালান। আপনি VS Code এক্সপ্লোরারে `image.jpg` ফাইলটি দেখতে পাবেন এবং বাউন্ডিং বক্সগুলো দেখার জন্য সেটি নির্বাচন করতে পারবেন।

    ![প্রতিটি ক্যানের চারপাশে বাউন্ডিং বক্সসহ টমেটো পেস্টের ৪টি ক্যান](../../../../../translated_images/bn/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## স্টকের হিসাব রাখুন

উপরের ছবিতে বাউন্ডিং বক্সগুলোর মধ্যে সামান্য ওভারল্যাপ রয়েছে। এই ওভারল্যাপ অনেক বেশি হলে, বাউন্ডিং বক্সগুলো একই বস্তু নির্দেশ করতে পারে। বস্তুগুলো সঠিকভাবে গণনা করতে উল্লেখযোগ্য ওভারল্যাপ থাকা বক্সগুলো উপেক্ষা করতে হবে।

### কাজ - ওভারল্যাপ উপেক্ষা করে স্টকের হিসাব রাখুন

1. Pip প্যাকেজ [Shapely](https://pypi.org/project/Shapely/) ছেদফল হিসাব করতে ব্যবহার করা যায়। আপনি Raspberry Pi ব্যবহার করলে, প্রথমে একটি লাইব্রেরি নির্ভরতা ইনস্টল করতে হবে:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip প্যাকেজটি ইনস্টল করুন:

    ```sh
    pip3 install shapely
    ```

    আপনি ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে, সক্রিয় ভার্চুয়াল পরিবেশের ভেতর থেকে এটি চালাতে ভুলবেন না।

1. নিচের import বিবৃতিটি যোগ করুন `app.py` ফাইলের শুরুতে:

    ```python
    from shapely.geometry import Polygon
    ```

    এটি ওভারল্যাপ হিসাব করার জন্য বহুভুজ তৈরি করতে প্রয়োজনীয় কোড ইমপোর্ট করে।

1. বাউন্ডিং বক্স আঁকার কোডের আগে, নিচের কোডটি যোগ করুন:

    ```python
    overlap_threshold = 0.20
    ```

    বাউন্ডিং বক্সগুলোকে একই বস্তু হিসেবে বিবেচনা করার আগে কত শতাংশ ওভারল্যাপ অনুমোদিত, তা এটি নির্ধারণ করে। ০.২০ মানে ২০% ওভারল্যাপ।

1. Shapely ব্যবহার করে ওভারল্যাপ হিসাব করতে বাউন্ডিং বক্সগুলোকে Shapely বহুভুজে রূপান্তর করতে হবে। এটি করার জন্য নিচের ফাংশনটি যোগ করুন:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    এটি একটি পূর্বাভাসের বাউন্ডিং বক্স ব্যবহার করে একটি বহুভুজ তৈরি করে।

1. ওভারল্যাপ হওয়া বস্তু সরানোর যুক্তিতে সব বাউন্ডিং বক্সের তুলনা করা হয় এবং পূর্বাভাসের কোনো জোড়ার বাউন্ডিং বক্স নির্ধারিত সীমার চেয়ে বেশি ওভারল্যাপ করলে, পূর্বাভাসগুলোর একটি মুছে ফেলা হয়। সব পূর্বাভাসের তুলনা করতে, পূর্বাভাস ১-এর সঙ্গে ২, ৩, ৪ ইত্যাদির তুলনা করতে হয়, তারপর ২-এর সঙ্গে ৩, ৪ ইত্যাদির তুলনা করতে হয়। নিচের কোডটি এ কাজ করে:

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

    ওভারল্যাপ হিসাব করা হয় Shapely-এর `Polygon.intersection` মেথড ব্যবহার করে, যা ওভারল্যাপ অংশের একটি বহুভুজ ফেরত দেয়। এরপর এই বহুভুজ থেকে ক্ষেত্রফল হিসাব করা হয়। এই ওভারল্যাপের সীমাটি কোনো নির্দিষ্ট মান নয়; এটি বাউন্ডিং বক্সের শতকরা হিসেবে নির্ধারণ করতে হয়। তাই সবচেয়ে ছোট বাউন্ডিং বক্সটি খুঁজে বের করা হয় এবং ওভারল্যাপের ক্ষেত্রফল যেন সেই বক্সের নির্ধারিত শতাংশের সীমা অতিক্রম না করে, তা হিসাব করতে ওভারল্যাপের সীমাটি ব্যবহার করা হয়। ওভারল্যাপ এই সীমা ছাড়িয়ে গেলে পূর্বাভাসটি মুছে ফেলার জন্য চিহ্নিত করা হয়।

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ক্যামেরাটি তাকের কিছু স্টকের দিকে তাক করে অ্যাপটি চালান। আউটপুটে নির্ধারিত সীমা অতিক্রমকারী ওভারল্যাপ বাদ দিয়ে বাউন্ডিং বক্সের সংখ্যা দেখানো হবে। `overlap_threshold` মানটি পরিবর্তন করে দেখুন, যাতে কোন পূর্বাভাসগুলো উপেক্ষা করা হয় তা বোঝা যায়।

> 💁 এই কোডটি পাওয়া যাবে [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) অথবা [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ফোল্ডারে।

😀 আপনার স্টক গণনার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->