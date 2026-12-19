# Wio Terminal

Seeed Studios-এর [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) একটি Arduino-সামঞ্জস্যপূর্ণ মাইক্রোকন্ট্রোলার, যাতে WiFi এবং কিছু সেন্সর ও অ্যাকচুয়েটর বিল্ট-ইন রয়েছে; পাশাপাশি আরও সেন্সর ও অ্যাকচুয়েটর যোগ করার পোর্টও আছে, যা [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studios-এর একটি Wio Terminal](../../../../../translated_images/bn/wio-terminal.b8299ee16587db9a.webp)

## সেটআপ

আপনার Wio Terminal ব্যবহার করতে, কম্পিউটারে কিছু বিনামূল্যের সফটওয়্যার ইনস্টল করতে হবে। WiFi-তে সংযোগ করার আগে Wio Terminal-এর ফার্মওয়্যারও আপডেট করতে হবে।

### কাজ — সেটআপ

প্রয়োজনীয় সফটওয়্যার ইনস্টল করুন এবং ফার্মওয়্যার আপডেট করুন।

1. Visual Studio Code ইনস্টল করুন (VS Code)। এটি সেই এডিটর, যেটি দিয়ে আপনি আপনার ডিভাইসের কোড C/C++-এ লিখবেন। নির্দেশনার জন্য দেখুন [VS Code-এর ডকুমেন্টেশন](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) VS Code ইনস্টল করার নির্দেশনার জন্য।

    > 💁 Arduino ডেভেলপমেন্টের জন্য আরেকটি জনপ্রিয় IDE হলো [Arduino IDE](https://www.arduino.cc/en/software)। আপনি যদি এই টুলের সঙ্গে আগে থেকেই পরিচিত হন, তাহলে VS Code ও PlatformIO-এর পরিবর্তে এটি ব্যবহার করতে পারেন; তবে পাঠগুলোতে VS Code ব্যবহারের নির্দেশনা দেওয়া হবে।

1. VS Code PlatformIO এক্সটেনশন ইনস্টল করুন। এটি VS Code-এর একটি এক্সটেনশন, যা মাইক্রোকন্ট্রোলারকে C/C++-এ প্রোগ্রাম করার সুবিধা দেয়। নির্দেশনার জন্য দেখুন [PlatformIO এক্সটেনশনের ডকুমেন্টেশন](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) VS Code-এ এই এক্সটেনশন ইনস্টল করার নির্দেশনার জন্য। C ও C++ কোডের সঙ্গে কাজ করতে এই এক্সটেনশনটির Microsoft C/C++ এক্সটেনশন প্রয়োজন, আর PlatformIO ইনস্টল করার সময় C/C++ এক্সটেনশনটি স্বয়ংক্রিয়ভাবে ইনস্টল হয়ে যায়।

1. আপনার Wio Terminal কম্পিউটারের সঙ্গে সংযুক্ত করুন। Wio Terminal-এর নিচের দিকে একটি USB-C পোর্ট রয়েছে, যেটি কম্পিউটারের USB পোর্টের সঙ্গে সংযুক্ত করতে হবে। Wio Terminal-এর সঙ্গে USB-C থেকে USB-A কেবল দেওয়া আছে; তবে আপনার কম্পিউটারে যদি শুধু USB-C পোর্ট থাকে, তাহলে USB-C কেবল অথবা USB-A থেকে USB-C অ্যাডাপ্টার লাগবে।

1. এর নির্দেশনা অনুসরণ করুন [Wio Terminal Wiki-এর WiFi Overview ডকুমেন্টেশন](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) আপনার Wio Terminal সেট আপ করতে এবং ফার্মওয়্যার আপডেট করতে।

## হ্যালো ওয়ার্ল্ড

নতুন কোনো প্রোগ্রামিং ভাষা বা প্রযুক্তি দিয়ে কাজ শুরু করার সময় 'Hello World' অ্যাপ্লিকেশন তৈরি করা একটি প্রচলিত রীতি—এটি এমন একটি ছোট অ্যাপ্লিকেশন, যা এই ধরনের লেখা আউটপুট দেয় `"Hello World"` যাতে বোঝা যায় সব টুল সঠিকভাবে কনফিগার করা হয়েছে।

Wio Terminal-এর Hello World অ্যাপটি নিশ্চিত করবে যে Visual Studio Code সঠিকভাবে ইনস্টল করা হয়েছে এবং PlatformIO দিয়ে মাইক্রোকন্ট্রোলার ডেভেলপমেন্টের জন্য সেট আপ করা আছে।

### PlatformIO প্রজেক্ট তৈরি করুন

প্রথম ধাপ হলো Wio Terminal-এর জন্য কনফিগার করা PlatformIO ব্যবহার করে একটি নতুন প্রজেক্ট তৈরি করা।

#### কাজ — PlatformIO প্রজেক্ট তৈরি করুন

PlatformIO প্রজেক্টটি তৈরি করুন।

1. Wio Terminal কম্পিউটারের সঙ্গে সংযুক্ত করুন

1. VS Code চালু করুন

1. PlatformIO আইকনটি পাশের মেনু বারে থাকবে:

    ![PlatformIO মেনু বিকল্প](../../../../../translated_images/bn/vscode-platformio-menu.297be26b9733e5c4.webp)

    এই মেনু আইটেমটি নির্বাচন করুন, তারপর নির্বাচন করুন *PIO Home -> খুলুন*

    ![PlatformIO খোলার বিকল্প](../../../../../translated_images/bn/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. স্বাগতম পর্দা থেকে নির্বাচন করুন **+ নতুন প্রজেক্ট** বোতামটি

    ![নতুন প্রজেক্ট বোতাম](../../../../../translated_images/bn/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. এখানে প্রজেক্টটি কনফিগার করুন *প্রজেক্ট উইজার্ড*:

    1. আপনার প্রজেক্টের নাম দিন `nightlight`

    1. থেকে *বোর্ড* ড্রপডাউনে, লিখুন `WIO` বোর্ডগুলো ফিল্টার করতে, এবং নির্বাচন করুন *Seeeduino Wio Terminal*

    1. যেমন আছে তেমনই রাখুন *ফ্রেমওয়ার্ক* হিসেবে *Arduino*

    1. হয় ডিফল্ট অবস্থান ব্যবহার করুন *চেকবক্সটি চিহ্নিত রাখুন* অথবা চিহ্নটি তুলে নিয়ে আপনার প্রজেক্টের জন্য একটি অবস্থান নির্বাচন করুন

    1. নির্বাচন করুন **শেষ করুন** বোতামটি

    ![সম্পূর্ণ করা প্রজেক্ট উইজার্ড](../../../../../translated_images/bn/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO Wio Terminal-এর জন্য কোড কম্পাইল করতে প্রয়োজনীয় উপাদানগুলো ডাউনলোড করবে এবং আপনার প্রজেক্ট তৈরি করবে। এতে কয়েক মিনিট সময় লাগতে পারে।

### PlatformIO প্রজেক্টটি খতিয়ে দেখুন

VS Code এক্সপ্লোরারে PlatformIO উইজার্ডের তৈরি করা বেশ কিছু ফাইল ও ফোল্ডার দেখা যাবে।

#### ফোল্ডারসমূহ

* `.pio` — এই ফোল্ডারে PlatformIO-এর প্রয়োজনীয় অস্থায়ী ডেটা থাকে, যেমন লাইব্রেরি বা কম্পাইল করা কোড। মুছে ফেললে এটি স্বয়ংক্রিয়ভাবে আবার তৈরি হয়, আর GitHub-এর মতো সাইটে প্রজেক্ট শেয়ার করলে সোর্স কোড কন্ট্রোলে এটি যোগ করার দরকার নেই।
* `.vscode` — এই ফোল্ডারে PlatformIO ও VS Code-এর ব্যবহৃত কনফিগারেশন থাকে। মুছে ফেললে এটি স্বয়ংক্রিয়ভাবে আবার তৈরি হয়, আর GitHub-এর মতো সাইটে প্রজেক্ট শেয়ার করলে সোর্স কোড কন্ট্রোলে এটি যোগ করার দরকার নেই।
* `include` — আপনার কোডে অতিরিক্ত লাইব্রেরি যোগ করার সময় প্রয়োজনীয় বাহ্যিক হেডার ফাইলের জন্য এই ফোল্ডারটি। এই পাঠগুলোর কোনোটিতেই আপনি এই ফোল্ডারটি ব্যবহার করবেন না।
* `lib` — আপনার কোড থেকে কল করতে চান এমন বাহ্যিক লাইব্রেরির জন্য এই ফোল্ডারটি। এই পাঠগুলোর কোনোটিতেই আপনি এই ফোল্ডারটি ব্যবহার করবেন না।
* `src` — এই ফোল্ডারে আপনার অ্যাপ্লিকেশনের মূল সোর্স কোড থাকে। শুরুতে এতে একটি ফাইল থাকবে — `main.cpp`.
* `test` — আপনার কোডের যেকোনো ইউনিট টেস্ট এই ফোল্ডারে রাখবেন

#### ফাইলসমূহ

* `main.cpp` — এই ফাইলটি `src` ফোল্ডারে থাকে এবং আপনার অ্যাপ্লিকেশনের এন্ট্রি পয়েন্ট ধারণ করে। এই ফাইলটি খুললে নিচের কোডটি দেখতে পাবেন:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    ডিভাইস চালু হলে Arduino ফ্রেমওয়ার্ক `setup` ফাংশনটি একবার চালাবে, তারপর `loop` ফাংশনটি বারবার চালাবে, যতক্ষণ না ডিভাইসটি বন্ধ করা হয়।

* `.gitignore` — এই ফাইলটিতে সেই ফাইল ও ডিরেক্টরিগুলোর তালিকা থাকে, যেগুলো Git-এ সোর্স কোড কন্ট্রোলে যুক্ত করার সময় উপেক্ষা করতে হবে; যেমন GitHub-এর কোনো রিপোজিটরিতে আপলোড করার সময়।

* `platformio.ini` — এই ফাইলটিতে আপনার ডিভাইস ও অ্যাপের কনফিগারেশন থাকে। এই ফাইলটি খুললে নিচের কোডটি দেখতে পাবেন:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    এই `[env:seeed_wio_terminal]` বিভাগে Wio Terminal-এর কনফিগারেশন রয়েছে। আপনি একাধিক `env` বিভাগ রাখতে পারেন, যাতে আপনার কোড একাধিক বোর্ডের জন্য কম্পাইল করা যায়।

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminal-এ ব্যবহৃত হার্ডওয়্যার নির্ধারণ করে (ATSAMD51-ভিত্তিক একটি মাইক্রোকন্ট্রোলার)
  * `board = seeed_wio_terminal` মাইক্রোকন্ট্রোলার বোর্ডের ধরন নির্ধারণ করে (Wio Terminal)
  * `framework = arduino` এই প্রজেক্টে Arduino ফ্রেমওয়ার্ক ব্যবহার করা হচ্ছে তা নির্ধারণ করে।

### Hello World অ্যাপটি লিখুন

এখন আপনি Hello World অ্যাপটি লেখার জন্য প্রস্তুত।

#### কাজ — Hello World অ্যাপটি লিখুন

Hello World অ্যাপটি লিখুন।

1. খুলুন `main.cpp` VS Code-এ ফাইলটি

1. নিচের কোডের সঙ্গে মিলিয়ে কোডটি পরিবর্তন করুন:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    এই `setup` ফাংশনটি সিরিয়াল পোর্টের সঙ্গে সংযোগ শুরু করে—এক্ষেত্রে, Wio Terminal-কে কম্পিউটারের সঙ্গে সংযোগ করতে ব্যবহৃত USB পোর্ট। প্যারামিটারটি `9600` হলো [বড রেট](https://wikipedia.org/wiki/Symbol_rate) (যা Symbol rate নামেও পরিচিত)অথবা সিরিয়াল পোর্টের মাধ্যমে প্রতি সেকেন্ডে কত বিটে ডেটা পাঠানো হবে তার গতি। এই সেটিংয়ের অর্থ হলো প্রতি সেকেন্ডে 9,600 বিট (0 ও 1) ডেটা পাঠানো হবে। এরপর এটি সিরিয়াল পোর্ট প্রস্তুত হওয়ার জন্য অপেক্ষা করে।

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. আপনার Wio Terminal-কে আপলোড মোডে রাখুন। ডিভাইসে নতুন কোড আপলোড করার প্রতিবার আপনাকে এটি করতে হবে:

    1. পাওয়ার সুইচটি দ্রুত পরপর দুবার নিচের দিকে টানুন—প্রতিবারই এটি আবার চালু অবস্থানে ফিরে আসবে।

    1. USB পোর্টের ডান পাশে থাকা নীল স্ট্যাটাস LED-টি দেখুন। এটি স্পন্দিত হওয়ার কথা।
    
    [![Wio Terminal-কে আপলোড মোডে রাখার পদ্ধতি দেখানো ভিডিও](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    কীভাবে করবেন তা দেখানো ভিডিওটি দেখতে উপরের ছবিতে ক্লিক করুন।

1. Wio Terminal-এ কোডটি বিল্ড ও আপলোড করুন

    1. VS Code কমান্ড প্যালেট খুলুন

    1. লিখুন `PlatformIO Upload` আপলোড বিকল্পটি খুঁজতে, এবং নির্বাচন করুন *PlatformIO: Upload*

        ![কমান্ড প্যালেটে PlatformIO আপলোড বিকল্প](../../../../../translated_images/bn/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        আপলোড করার আগে প্রয়োজন হলে PlatformIO স্বয়ংক্রিয়ভাবে কোডটি বিল্ড করবে।

    1. কোডটি কম্পাইল করে Wio Terminal-এ আপলোড করা হবে

        > 💁 আপনি যদি macOS ব্যবহার করেন, তাহলে *DISK NOT EJECTED PROPERLY* সম্পর্কে একটি বিজ্ঞপ্তি দেখা যাবে। ফ্ল্যাশ করার প্রক্রিয়ার অংশ হিসেবে Wio Terminal-কে একটি ড্রাইভ হিসেবে মাউন্ট করা হয় এবং কম্পাইল করা কোড ডিভাইসে লেখার সময় এটি সংযোগ বিচ্ছিন্ন হয়ে যায় বলে এমনটি ঘটে। এই বিজ্ঞপ্তিটি উপেক্ষা করতে পারেন।

    ⚠️ আপলোড পোর্ট উপলভ্য নয়—এমন ত্রুটি পেলে, প্রথমে নিশ্চিত করুন Wio Terminal কম্পিউটারের সঙ্গে সংযুক্ত, স্ক্রিনের বাম পাশের সুইচ দিয়ে চালু এবং আপলোড মোডে আছে। নিচের সবুজ আলোটি জ্বলে থাকা উচিত এবং নীল আলোটি স্পন্দিত হওয়া উচিত। তারপরও ত্রুটি পেলে, পাওয়ার অন/অফ সুইচটি আবার দ্রুত পরপর দুবার নিচের দিকে টানুন, যাতে Wio Terminal জোর করে আপলোড মোডে যায়; তারপর আবার আপলোড করার চেষ্টা করুন।

PlatformIO-তে একটি Serial Monitor রয়েছে, যা Wio Terminal থেকে USB কেবলের মাধ্যমে পাঠানো ডেটা পর্যবেক্ষণ করতে পারে। এর মাধ্যমে `Serial.println("Hello World");` কমান্ডের পাঠানো ডেটা পর্যবেক্ষণ করা যায়।

1. VS Code কমান্ড প্যালেট খুলুন

1. লিখুন `PlatformIO Serial` Serial Monitor বিকল্পটি খুঁজতে, এবং নির্বাচন করুন *PlatformIO: Serial Monitor*

    ![কমান্ড প্যালেটে PlatformIO Serial Monitor বিকল্প](../../../../../translated_images/bn/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    একটি নতুন টার্মিনাল খুলবে, এবং সিরিয়াল পোর্টের মাধ্যমে পাঠানো ডেটা এই টার্মিনালে প্রদর্শিত হবে:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` প্রতি 5 সেকেন্ডে Serial Monitor-এ প্রিন্ট হবে।

> 💁 এই কোডটি পাওয়া যাবে [কোড/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) ফোল্ডারে।

😀 আপনার 'Hello World' প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->