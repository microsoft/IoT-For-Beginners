# একটি ছবি ক্যাপচার করুন - Raspberry Pi

এই পাঠের এই অংশে, আপনি আপনার Raspberry Pi-তে একটি ক্যামেরা সেন্সর যুক্ত করবেন এবং সেখান থেকে ছবি পড়বেন।

## হার্ডওয়্যার

Raspberry Pi-এর জন্য একটি ক্যামেরা প্রয়োজন।

আপনি যে ক্যামেরাটি ব্যবহার করবেন তা হলো [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)। এই ক্যামেরাটি Raspberry Pi-এর সঙ্গে কাজ করার জন্য তৈরি এবং Pi-এর একটি নির্দিষ্ট সংযোগকারীর মাধ্যমে সংযুক্ত হয়।

> 💁 এই ক্যামেরাটি ব্যবহার করে [Camera Serial Interface, Mobile Industry Processor Interface Alliance-এর একটি প্রোটোকল](https://wikipedia.org/wiki/Camera_Serial_Interface)যা MIPI-CSI নামে পরিচিত। এটি ছবি পাঠানোর জন্য একটি নির্দিষ্ট প্রোটোকল

## ক্যামেরা সংযুক্ত করুন

একটি ফিতার তার ব্যবহার করে ক্যামেরাটি Raspberry Pi-এর সঙ্গে সংযুক্ত করা যায়।

### কাজ - ক্যামেরা সংযুক্ত করুন

![একটি Raspberry Pi Camera](../../../../../translated_images/bn/pi-camera-module.4278753c31bd6e75.webp)

1. Pi বন্ধ করুন।

1. ক্যামেরার সঙ্গে দেওয়া ফিতার তারটি ক্যামেরার সঙ্গে সংযুক্ত করুন। এটি করতে, ধারকের কালো প্লাস্টিকের ক্লিপটি আলতো করে টানুন, যাতে এটি সামান্য বেরিয়ে আসে। এরপর তারটি সকেটে ঢোকান; নীল দিকটি লেন্সের বিপরীত দিকে এবং ধাতব পিনের সারিগুলো লেন্সের দিকে রাখুন। তারটি পুরোপুরি ঢোকানো হলে কালো প্লাস্টিকের ক্লিপটি আবার জায়গায় ঠেলে দিন।

    ক্লিপটি কীভাবে খুলতে হয় এবং তারটি কীভাবে ঢোকাতে হয় তা দেখানো অ্যানিমেশনটি এখানে পাবেন [Raspberry Pi Camera module দিয়ে শুরু করার নির্দেশিকা](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![ক্যামেরা মডিউলে ঢোকানো ফিতার তার](../../../../../translated_images/bn/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Pi থেকে Grove Base Hat খুলে ফেলুন।

1. ফিতার তারটি Grove Base Hat-এর ক্যামেরা স্লট দিয়ে প্রবেশ করান। নিশ্চিত করুন যেন তারের নীল দিকটি **A0**, **A1** ইত্যাদি

    ![ফিতার তারটি Grove Base Hat-এর মধ্য দিয়ে গেছে](../../../../../translated_images/bn/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. ফিতার তারটি Pi-এর ক্যামেরা পোর্টে ঢোকান। আবার কালো প্লাস্টিকের ক্লিপটি ওপরে তুলুন, তারটি ঢোকান, তারপর ক্লিপটি আবার নিচে ঠেলে দিন। তারের নীল দিকটি USB এবং ইথারনেট পোর্টের দিকে থাকা উচিত।

    ![Pi-এর ক্যামেরা সকেটে সংযুক্ত ফিতার তার](../../../../../translated_images/bn/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat আবার লাগান

## ক্যামেরা প্রোগ্রাম করুন

এখন Raspberry Pi-কে [PiCamera](https://pypi.org/project/picamera/) Python লাইব্রেরি ব্যবহার করে ক্যামেরা চালানোর জন্য প্রোগ্রাম করা যাবে।

### কাজ - লিগ্যাসি ক্যামেরা মোড চালু করুন

দুর্ভাগ্যবশত, Raspberry Pi OS Bullseye প্রকাশের সঙ্গে OS-এর ক্যামেরা সফটওয়্যার বদলে গেছে। ফলে, ডিফল্টভাবে PiCamera আর কাজ করে না। PiCamera2 নামে এর একটি বিকল্প তৈরি করা হচ্ছে, তবে এটি এখনো ব্যবহারের জন্য প্রস্তুত নয়।

আপাতত, PiCamera কাজ করার জন্য আপনি আপনার Pi-কে লিগ্যাসি ক্যামেরা মোডে সেট করতে পারেন। ক্যামেরা সকেটটিও ডিফল্টভাবে নিষ্ক্রিয় থাকে, তবে লিগ্যাসি ক্যামেরা সফটওয়্যার চালু করলে সকেটটি স্বয়ংক্রিয়ভাবে সক্রিয় হয়।

1. Pi চালু করুন এবং বুট হওয়া পর্যন্ত অপেক্ষা করুন

1. Pi-তে সরাসরি অথবা Remote SSH এক্সটেনশনের মাধ্যমে সংযোগ করে VS Code চালু করুন।

1. টার্মিনাল থেকে নিচের কমান্ডগুলো চালান:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    এটি লিগ্যাসি ক্যামেরা সফটওয়্যার চালু করার একটি সেটিং টগল করবে, তারপর সেটিংটি কার্যকর করতে Pi পুনরায় বুট হবে।

1. Pi পুনরায় বুট হওয়া পর্যন্ত অপেক্ষা করুন, তারপর VS Code আবার চালু করুন।

### কাজ - ক্যামেরা প্রোগ্রাম করুন

ডিভাইসটি প্রোগ্রাম করুন।

1. টার্মিনাল থেকে একটি নতুন ফোল্ডার তৈরি করুন `pi` ব্যবহারকারীর home directory-তে, যার নাম `fruit-quality-detector`. এই ফোল্ডারে একটি ফাইল তৈরি করুন, যার নাম `app.py`.

1. VS Code-এ এই ফোল্ডারটি খুলুন

1. ক্যামেরার সঙ্গে কাজ করতে, আপনি PiCamera Python লাইব্রেরি ব্যবহার করতে পারেন। নিচের কমান্ড দিয়ে এর Pip প্যাকেজটি ইনস্টল করুন:

    ```sh
    pip3 install picamera
    ```

1. নিচের কোডটি আপনার `app.py` ফাইলে যোগ করুন:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    এই কোডটি প্রয়োজনীয় কয়েকটি লাইব্রেরি ইমপোর্ট করে, যার মধ্যে রয়েছে `PiCamera` লাইব্রেরি।

1. ক্যামেরা চালু করতে এর নিচে নিচের কোডটি যোগ করুন:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    এই কোডটি একটি PiCamera অবজেক্ট তৈরি করে এবং রেজোলিউশন 640x480 সেট করে। যদিও এর চেয়ে বেশি রেজোলিউশন সমর্থিত (সর্বোচ্চ 3280x2464 পর্যন্ত)তবে ইমেজ ক্লাসিফায়ার অনেক ছোট ছবিতে কাজ করে (227x227) তাই বড় ছবি ক্যাপচার করে পাঠানোর কোনো প্রয়োজন নেই।

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/bn/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    ক্যামেরা চালু হতে কয়েক সেকেন্ড লাগে, তাই `time.sleep(2)`

1. বাইনারি ডেটা হিসেবে ছবিটি ক্যাপচার করতে এর নিচে নিচের কোডটি যোগ করুন:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    এই কোডটি একটি `BytesIO` অবজেক্ট তৈরি করে, যাতে বাইনারি ডেটা রাখা যায়। ক্যামেরা থেকে ছবিটি JPEG ফাইল হিসেবে পড়ে এই অবজেক্টে রাখা হয়। এই অবজেক্টে ডেটার অবস্থান জানার জন্য একটি পজিশন ইন্ডিকেটর থাকে, যাতে প্রয়োজনে শেষে আরও ডেটা লেখা যায়। তাই `image.seek(0)` লাইনটি এই অবস্থানটিকে শুরুতে ফিরিয়ে দেয়, যাতে পরে সব ডেটা পড়া যায়।

1. এর নিচে, ছবিটি একটি ফাইলে সংরক্ষণ করতে নিচের কোডটি যোগ করুন:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    এই কোডটি `image.jpg` নামের একটি ফাইল লেখার জন্য খোলে, তারপর `BytesIO` অবজেক্ট থেকে সব ডেটা পড়ে ফাইলে লেখে।

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. ক্যামেরাটি কোনো কিছুর দিকে তাক করুন এবং এই কোডটি চালান।

1. একটি ছবি ক্যাপচার করে বর্তমান ফোল্ডারে `image.jpg` হিসেবে সংরক্ষণ করা হবে। VS Code এক্সপ্লোরারে এই ফাইলটি দেখতে পাবেন। ছবিটি দেখতে ফাইলটি নির্বাচন করুন। ছবিটি ঘোরানোর প্রয়োজন হলে `camera.rotation = 0` লাইনটি প্রয়োজনমতো পরিবর্তন করুন এবং আরেকটি ছবি তুলুন।

> এই কোডটি এখানে পাবেন [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) ফোল্ডারে।

😀 আপনার ক্যামেরা প্রোগ্রাম সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->