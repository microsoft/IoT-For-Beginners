# আপনার অ্যাপ্লিকেশনের লজিক ক্লাউডে স্থানান্তর করুন

![এই পাঠের স্কেচনোটের সারসংক্ষেপ](../../../../../translated_images/bn/lesson-9.dfe99c8e891f48e1.webp)

> স্কেচনোট: [Nitya Narasimhan](https://github.com/nitya)। বড় সংস্করণ দেখতে ছবিতে ক্লিক করুন।


এই পাঠটি পড়ানো হয়েছিল [IoT for Beginners Project 2 - Digital Agriculture সিরিজের অংশ হিসেবে](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) এর [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![সার্ভারলেস কোড দিয়ে আপনার IoT ডিভাইস নিয়ন্ত্রণ করুন](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## পাঠের আগে কুইজ

[পাঠের আগে কুইজ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## ভূমিকা

আগের পাঠে, আপনি শিখেছেন কীভাবে আপনার গাছের মাটির আর্দ্রতা পর্যবেক্ষণ এবং রিলে নিয়ন্ত্রণকে ক্লাউড-ভিত্তিক IoT পরিষেবার সঙ্গে সংযুক্ত করতে হয়। পরবর্তী ধাপ হলো, রিলের সময় নিয়ন্ত্রণকারী সার্ভার কোডটি ক্লাউডে সরিয়ে নেওয়া। এই পাঠে আপনি সার্ভারলেস ফাংশন ব্যবহার করে এটি কীভাবে করতে হয় তা শিখবেন।

এই পাঠে আমরা আলোচনা করব:

* [সার্ভারলেস কী?](#what-is-serverless)
* [একটি সার্ভারলেস অ্যাপ্লিকেশন তৈরি করুন](#create-a-serverless-application)
* [একটি IoT Hub ইভেন্ট ট্রিগার তৈরি করুন](#create-an-iot-hub-event-trigger)
* [সার্ভারলেস কোড থেকে সরাসরি মেথডের অনুরোধ পাঠান](#send-direct-method-requests-from-serverless-code)
* [আপনার সার্ভারলেস কোড ক্লাউডে স্থাপন করুন](#deploy-your-serverless-code-to-the-cloud)

## সার্ভারলেস কী?

সার্ভারলেস বা সার্ভারলেস কম্পিউটিং বলতে ক্লাউডে চালানো ছোট ছোট কোড ব্লক তৈরি করাকে বোঝায়, যেগুলো বিভিন্ন ধরনের ইভেন্টের প্রতিক্রিয়ায় চলে। ইভেন্ট ঘটলে আপনার কোড চালানো হয় এবং ইভেন্ট-সম্পর্কিত তথ্য এতে পাঠানো হয়। ওয়েব অনুরোধ, কিউতে রাখা বার্তা, ডেটাবেসের ডেটায় পরিবর্তন, অথবা IoT ডিভাইস থেকে IoT পরিষেবায় পাঠানো বার্তাসহ নানা ধরনের উৎস থেকে এসব ইভেন্ট আসতে পারে।

![একটি IoT পরিষেবা থেকে সার্ভারলেস পরিষেবায় পাঠানো ইভেন্ট, যেগুলো একসঙ্গে একাধিক ফাংশন চালিয়ে প্রক্রিয়া করা হচ্ছে](../../../../../translated_images/bn/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 আপনি আগে ডেটাবেস ট্রিগার ব্যবহার করে থাকলে, এটিকে একই ধরনের ব্যাপার হিসেবে ভাবতে পারেন—যেমন, একটি সারি যোগ করার মতো কোনো ইভেন্টের কারণে কোড চালু হওয়া।

![একই সময়ে অনেক ইভেন্ট পাঠানো হলে, সার্ভারলেস পরিষেবার সক্ষমতা বাড়িয়ে সবগুলোকে একই সঙ্গে চালানো হয়](../../../../../translated_images/bn/serverless-scaling.f8c769adf0413fd1.webp)

ইভেন্ট ঘটলেই শুধু আপনার কোড চলে; অন্য সময়ে কোডকে চালু রাখার কিছু নেই। ইভেন্ট ঘটে, আপনার কোড লোড হয় এবং চলে। এ কারণেই সার্ভারলেস অত্যন্ত সম্প্রসারণযোগ্য—একই সময়ে অনেক ইভেন্ট ঘটলে, ক্লাউড প্রদানকারী তার কাছে থাকা যেকোনো সার্ভারে আপনার প্রয়োজনমতো যতবার দরকার ফাংশনটি চালাতে পারে। এর অসুবিধা হলো, ইভেন্টগুলোর মধ্যে তথ্য ভাগাভাগি করতে হলে তা মেমরিতে রাখার বদলে ডেটাবেসের মতো কোথাও সংরক্ষণ করতে হবে।

আপনার কোড একটি ফাংশন হিসেবে লেখা হয়, যা প্যারামিটার হিসেবে ইভেন্টের বিবরণ গ্রহণ করে। এই সার্ভারলেস ফাংশনগুলো লিখতে আপনি নানা ধরনের প্রোগ্রামিং ভাষা ব্যবহার করতে পারেন।

> 🎓 সার্ভারলেসকে Functions as a Service-ও বলা হয় (FaaS) কারণ প্রতিটি ইভেন্ট ট্রিগার কোডে একটি ফাংশন হিসেবে বাস্তবায়িত হয়।

নামটি এমন হলেও, সার্ভারলেসে আসলে সার্ভার ব্যবহার করা হয়। এই নামকরণের কারণ হলো, একজন ডেভেলপার হিসেবে আপনার কোড চালানোর জন্য কী সার্ভার দরকার, তা নিয়ে আপনাকে ভাবতে হয় না; আপনার কাছে শুধু এটুকুই গুরুত্বপূর্ণ যে কোনো ইভেন্টের প্রতিক্রিয়ায় আপনার কোড চলে। ক্লাউড প্রদানকারীর সার্ভারলেস *রানটাইম* সার্ভার বরাদ্দ, নেটওয়ার্কিং, স্টোরেজ, CPU, মেমরি এবং আপনার কোড চালানোর জন্য প্রয়োজনীয় বাকি সবকিছু পরিচালনা করে। এই মডেলে পরিষেবাটির জন্য সার্ভারপ্রতি অর্থ দিতে হয় না, কারণ এখানে কোনো নির্দিষ্ট সার্ভার নেই। এর বদলে, আপনার কোড যতক্ষণ চলে এবং যতটা মেমরি ব্যবহার করে, তার জন্য অর্থ দিতে হয়।

> 💰 ক্লাউডে কোড চালানোর সবচেয়ে সাশ্রয়ী উপায়গুলোর একটি হলো সার্ভারলেস। উদাহরণস্বরূপ, এই লেখা তৈরির সময় একজন ক্লাউড প্রদানকারী মাসে আপনার সব সার্ভারলেস ফাংশন মিলিয়ে ১,০০০,০০০ বার চালানোর সুযোগ দেয়, এরপর চার্জ নেওয়া শুরু করে। তারপর তারা প্রতি ১,০০০,০০০ বার চালানোর জন্য$US$0.20 চার্জ করে। আপনার কোড না চললে কোনো খরচ হয় না।

একজন IoT ডেভেলপার হিসেবে সার্ভারলেস মডেলটি আপনার জন্য আদর্শ। আপনার ক্লাউডে থাকা IoT পরিষেবার সঙ্গে সংযুক্ত যেকোনো IoT ডিভাইস থেকে পাঠানো বার্তার প্রতিক্রিয়ায় চালু হয় এমন একটি ফাংশন লিখতে পারেন। আপনার কোড পাঠানো সব বার্তা সামলাবে, তবে কেবল প্রয়োজন হলেই চলবে।

✅ MQTT-তে বার্তা শোনার জন্য সার্ভার কোড হিসেবে লেখা কোডটি আবার দেখুন। সার্ভারলেস ব্যবহার করে এটি ক্লাউডে কীভাবে চলতে পারে? সার্ভারলেস কম্পিউটিং সমর্থন করার জন্য কোডটি কীভাবে পরিবর্তন করতে হতে পারে বলে আপনার মনে হয়?

> 💁 কোড চালানোর পাশাপাশি সার্ভারলেস মডেলটি অন্যান্য ক্লাউড পরিষেবাতেও ছড়িয়ে পড়ছে। উদাহরণস্বরূপ, ক্লাউডে সার্ভারলেস মূল্য নির্ধারণ পদ্ধতিতে সার্ভারলেস ডেটাবেস পাওয়া যায়। এতে ডেটাবেসে করা প্রতিটি অনুরোধের জন্য—যেমন কোয়েরি বা ইনসার্ট—অর্থ দিতে হয়। সাধারণত অনুরোধটি সম্পন্ন করতে যতটা কাজ করা হয়, তার ওপর ভিত্তি করে মূল্য নির্ধারিত হয়। উদাহরণস্বরূপ, প্রাইমারি কী ব্যবহার করে একটি সারি নির্বাচন করতে অনেক টেবিল যুক্ত করে হাজার হাজার সারি ফেরত দেওয়া জটিল অপারেশনের তুলনায় কম খরচ হবে।

## একটি সার্ভারলেস অ্যাপ্লিকেশন তৈরি করুন

Microsoft-এর সার্ভারলেস কম্পিউটিং পরিষেবাটির নাম Azure Functions।

![Azure Functions-এর লোগো](../../../../../translated_images/bn/azure-functions-logo.1cfc8e3204c9c44a.webp)

নিচের ছোট ভিডিওটিতে Azure Functions সম্পর্কে একটি সারসংক্ষেপ রয়েছে

[![Azure Functions-এর সারসংক্ষেপ ভিডিও](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ভিডিওটি দেখতে উপরের ছবিতে ক্লিক করুন

✅ একটু সময় নিয়ে গবেষণা করুন এবং Azure Functions-এর সারসংক্ষেপটি পড়ুন [Microsoft Azure Functions ডকুমেন্টেশনে](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions লিখতে হলে, প্রথমে আপনার পছন্দের ভাষায় একটি Azure Functions অ্যাপ তৈরি করতে হয়। Azure Functions শুরু থেকেই Python, JavaScript, TypeScript, C#, F#, Java এবং Powershell সমর্থন করে। এই পাঠে আপনি Python-এ Azure Functions অ্যাপ লিখতে শিখবেন।

> 💁 Azure Functions কাস্টম হ্যান্ডলারও সমর্থন করে, তাই COBOL-এর মতো পুরোনো ভাষাসহ HTTP অনুরোধ সমর্থন করে এমন যেকোনো ভাষায় ফাংশন লিখতে পারেন।

Functions অ্যাপে এক বা একাধিক *ট্রিগার* থাকে—এগুলো ইভেন্টের প্রতিক্রিয়ায় চালু হওয়া ফাংশন। একটি Functions অ্যাপের মধ্যে একাধিক ট্রিগার থাকতে পারে এবং তারা সবাই একই কনফিগারেশন ব্যবহার করতে পারে। উদাহরণস্বরূপ, আপনার Functions অ্যাপের কনফিগারেশন ফাইলে IoT Hub-এর সংযোগের বিবরণ রাখতে পারেন, আর অ্যাপের সব ফাংশন এটি ব্যবহার করে সংযোগ করতে ও ইভেন্ট শুনতে পারে।

### কাজ - Azure Functions টুলিং ইনস্টল করুন

> এই লেখা তৈরির সময়, Python প্রজেক্টের জন্য Azure Functions-এর কোড টুলগুলো Apple Silicon-এ পুরোপুরি কাজ করছে না। এর বদলে আপনাকে Intel-ভিত্তিক Mac, Windows PC অথবা Linux PC ব্যবহার করতে হবে।

Azure Functions-এর একটি চমৎকার সুবিধা হলো, আপনি এগুলো স্থানীয়ভাবে চালাতে পারেন। ক্লাউডে ব্যবহৃত একই রানটাইম আপনার কম্পিউটারে চালানো যায়, ফলে IoT বার্তার প্রতিক্রিয়ায় কোড লিখে তা স্থানীয়ভাবে চালাতে পারবেন। ইভেন্ট সামলানোর সময় আপনার কোড ডিবাগও করতে পারবেন। কোড নিয়ে সন্তুষ্ট হলে, সেটি ক্লাউডে স্থাপন করা যাবে।

Azure Functions-এর টুলিং CLI হিসেবে পাওয়া যায়, যার নাম Azure Functions Core Tools।

1. নির্দেশাবলি অনুসরণ করে Azure Functions core tools ইনস্টল করুন [Azure Functions Core Tools ডকুমেন্টেশন](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code-এর জন্য Azure Functions এক্সটেনশন ইনস্টল করুন। এই এক্সটেনশনটি Azure ফাংশন তৈরি, ডিবাগ এবং স্থাপন করার সুবিধা দেয়। দেখুন [Azure Functions এক্সটেনশনের ডকুমেন্টেশন](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code-এ এই এক্সটেনশনটি ইনস্টল করার নির্দেশাবলির জন্য।

আপনার Azure Functions অ্যাপ ক্লাউডে স্থাপন করার সময়, অ্যাপ্লিকেশনের ফাইল ও লগ ফাইলের মতো জিনিস সংরক্ষণ করতে অল্প পরিমাণ ক্লাউড স্টোরেজ ব্যবহার করতে হয়। Functions অ্যাপ স্থানীয়ভাবে চালালেও ক্লাউড স্টোরেজের সঙ্গে সংযোগ করতে হয়। তবে প্রকৃত ক্লাউড স্টোরেজ ব্যবহার না করে, আপনি [Azurite](https://github.com/Azure/Azurite)নামের একটি স্টোরেজ এমুলেটর ব্যবহার করতে পারেন। এটি স্থানীয়ভাবে চলে, কিন্তু ক্লাউড স্টোরেজের মতো কাজ করে।

> 🎓 Azure-এ Azure Functions যে স্টোরেজ ব্যবহার করে, সেটি হলো Azure Storage Account। এই অ্যাকাউন্টগুলোতে ফাইল, ব্লব, টেবিলের ডেটা অথবা কিউয়ের ডেটা সংরক্ষণ করা যায়। একটি Functions অ্যাপ ও একটি ওয়েব অ্যাপের মতো অনেক অ্যাপের মধ্যে একই স্টোরেজ অ্যাকাউন্ট ভাগ করে ব্যবহার করতে পারেন।

1. Azurite হলো একটি Node.js অ্যাপ, তাই আপনাকে Node.js ইনস্টল করতে হবে। ডাউনলোড ও ইনস্টল করার নির্দেশাবলি পাবেন [Node.js ওয়েবসাইটে](https://nodejs.org/)। আপনি Mac ব্যবহার করলে, এটি এখান থেকেও ইনস্টল করতে পারেন [Homebrew](https://formulae.brew.sh/formula/node).

1. নিচের কমান্ডটি ব্যবহার করে Azurite ইনস্টল করুন (`npm` Node.js ইনস্টল করার সময় ইনস্টল হওয়া একটি টুল):

    ```sh
    npm install -g azurite
    ```

1. নামে একটি ফোল্ডার তৈরি করুন `azurite` যাতে Azurite ডেটা সংরক্ষণ করতে পারে:

    ```sh
    mkdir azurite
    ```

1. নতুন ফোল্ডারটি নির্দিষ্ট করে Azurite চালান:

    ```sh
    azurite --location azurite
    ```

    Azurite স্টোরেজ এমুলেটর চালু হবে এবং স্থানীয় Functions রানটাইমের সঙ্গে সংযোগের জন্য প্রস্তুত থাকবে।

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### কাজ - একটি Azure Functions প্রজেক্ট তৈরি করুন

নতুন Functions অ্যাপ তৈরি করতে Azure Functions CLI ব্যবহার করা যায়।

1. আপনার Functions অ্যাপের জন্য একটি ফোল্ডার তৈরি করে সেটিতে যান। এর নাম দিন `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. এই ফোল্ডারের মধ্যে একটি Python ভার্চুয়াল এনভায়রনমেন্ট তৈরি করুন:

    ```sh
    python3 -m venv .venv
    ```

1. ভার্চুয়াল এনভায়রনমেন্টটি সক্রিয় করুন:

    * Windows-এ:
        * আপনি যদি Command Prompt অথবা Windows Terminal-এর মধ্যে Command Prompt ব্যবহার করেন, তাহলে চালান:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * আপনি যদি PowerShell ব্যবহার করেন, তাহলে চালান:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS বা Linux-এ চালান:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ভার্চুয়াল এনভায়রনমেন্ট তৈরি করার কমান্ডটি যে একই অবস্থান থেকে চালিয়েছেন, সেখান থেকেই এই কমান্ডগুলো চালাতে হবে। আপনাকে কখনোই `.venv` ফোল্ডারে যেতে হবে না; ভার্চুয়াল এনভায়রনমেন্ট তৈরি করার সময় যে ফোল্ডারে ছিলেন, সবসময় সেখান থেকেই activate কমান্ড এবং প্যাকেজ ইনস্টল বা কোড চালানোর কমান্ডগুলো চালাবেন।

1. এই ফোল্ডারে একটি Functions অ্যাপ তৈরি করতে নিচের কমান্ডটি চালান:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    এতে বর্তমান ফোল্ডারের মধ্যে তিনটি ফাইল তৈরি হবে:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. এই `local.settings.json` ফাইলে Functions অ্যাপ যে স্টোরেজ অ্যাকাউন্ট ব্যবহার করবে, তার একটি সেটিং রয়েছে। ডিফল্টভাবে এটি খালি থাকে, তাই সেট করতে হবে। Azurite স্থানীয় স্টোরেজ এমুলেটরের সঙ্গে সংযোগ করতে, এই মানটি নিচের মতো নির্ধারণ করুন:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ফাইল ব্যবহার করে প্রয়োজনীয় Pip প্যাকেজগুলো ইনস্টল করুন:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 প্রয়োজনীয় Pip প্যাকেজগুলো এই ফাইলে থাকতে হবে, যাতে Functions অ্যাপটি ক্লাউডে স্থাপন করার সময় রানটাইম সঠিক প্যাকেজগুলো ইনস্টল করতে পারে।

1. সবকিছু ঠিকমতো কাজ করছে কি না পরীক্ষা করতে Functions রানটাইম চালু করতে পারেন। এটি করতে নিচের কমান্ডটি চালান:

    ```sh
    func start
    ```

    আপনি দেখতে পাবেন রানটাইম চালু হয়েছে এবং জানাচ্ছে যে কোনো job function (ট্রিগার).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ফায়ারওয়াল সংক্রান্ত বিজ্ঞপ্তি পেলে, অনুমতি দিন, কারণ `func` অ্যাপ্লিকেশনটির আপনার নেটওয়ার্কে পড়া ও লেখার অনুমতি থাকা দরকার।

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Functions অ্যাপটি ঠিকভাবে চালু হলে এবং চলমান ফাংশনগুলোর তালিকা দেখালে, এগুলো উপেক্ষা করতে পারেন। যেমনটি উল্লেখ করা হয়েছে [Microsoft Docs Q&A-এর এই প্রশ্নে](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) এটি উপেক্ষা করা যেতে পারে।

1. চেপে Functions অ্যাপটি বন্ধ করুন `ctrl+c`.

1. বর্তমান ফোল্ডারটি VS Code-এ খুলুন—হয় VS Code খুলে তারপর এই ফোল্ডারটি খুলুন, নয়তো নিচের কমান্ডটি চালান:

    ```sh
    code .
    ```

    VS Code আপনার Functions প্রজেক্ট শনাক্ত করবে এবং একটি বিজ্ঞপ্তি দেখাবে, যেখানে লেখা থাকবে:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![বিজ্ঞপ্তিটি](../../../../../translated_images/bn/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code টার্মিনালে Python virtual environment চালু আছে কি না নিশ্চিত করুন। প্রয়োজনে এটি বন্ধ করে আবার চালু করুন।

## একটি IoT Hub event trigger তৈরি করুন

Functions app হলো আপনার serverless কোডের মূল কাঠামো। IoT Hub-এর ইভেন্টে সাড়া দিতে, আপনি এই অ্যাপে একটি IoT Hub trigger যোগ করতে পারেন। এই trigger-কে IoT Hub-এ পাঠানো বার্তাগুলোর stream-এর সঙ্গে সংযুক্ত হয়ে সেগুলোর জবাব দিতে হবে। এই বার্তাগুলোর stream পেতে, আপনার trigger-কে IoT Hubs-এর *event hub-সামঞ্জস্যপূর্ণ endpoint*.

IoT Hub, Azure Event Hubs নামের আরেকটি Azure service-এর ওপর ভিত্তি করে তৈরি। Event Hubs এমন একটি service, যার সাহায্যে বার্তা পাঠানো ও গ্রহণ করা যায়। IoT Hub IoT ডিভাইসের জন্য বৈশিষ্ট্য যোগ করে এটিকে সম্প্রসারিত করেছে। IoT Hub থেকে বার্তা পড়তে সংযোগ করার পদ্ধতি Event Hubs ব্যবহার করলেও একই।

✅ একটু খোঁজখবর করুন: [Azure Event Hubs documentation](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)-এ Event Hubs-এর সংক্ষিপ্ত বিবরণ পড়ুন। মৌলিক বৈশিষ্ট্যগুলো IoT Hub-এর সঙ্গে কীভাবে তুলনীয়?

কোনো IoT ডিভাইসকে IoT Hub-এ সংযোগ করতে হলে, তাকে একটি গোপন কী ব্যবহার করতে হয়, যা নিশ্চিত করে যে কেবল অনুমোদিত ডিভাইসই সংযোগ করতে পারবে। বার্তা পড়ার জন্য সংযোগ করার ক্ষেত্রেও একই নিয়ম প্রযোজ্য। আপনার কোডে IoT Hub-এর বিবরণের পাশাপাশি একটি গোপন কী-সহ connection string লাগবে।

> 💁 আপনি যে ডিফল্ট connection string পান, তাতে **iothubowner** অনুমতি থাকে। ফলে এটি ব্যবহারকারী যেকোনো কোডের IoT Hub-এ পূর্ণ অনুমতি থাকে। আদর্শভাবে, প্রয়োজনীয় সর্বনিম্ন স্তরের অনুমতি নিয়ে সংযোগ করা উচিত। পরের পাঠে এ বিষয়ে আলোচনা করা হবে।

আপনার trigger সংযোগ করার পর, IoT Hub-এ পাঠানো প্রতিটি বার্তার জন্য function-এর ভেতরের কোডটি চালানো হবে—বার্তাটি যে ডিভাইস থেকেই পাঠানো হোক না কেন। বার্তাটি একটি parameter হিসেবে trigger-এ পাঠানো হবে।

### কাজ - Event Hub-সামঞ্জস্যপূর্ণ endpoint-এর connection string সংগ্রহ করুন

1. IoT Hub-এর Event Hub-সামঞ্জস্যপূর্ণ endpoint-এর connection string পেতে VS Code টার্মিনালে নিচের কমান্ডটি চালান:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    প্রতিস্থাপন করুন `<hub_name>` আপনার IoT Hub-এর জন্য ব্যবহৃত নাম দিয়ে।

1. VS Code-এ `local.settings.json` ফাইলটি খুলুন। এর `Values` অংশের ভেতরে নিচের অতিরিক্ত মানটি যোগ করুন:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    প্রতিস্থাপন করুন `<connection string>` আগের ধাপের মান দিয়ে। বৈধ JSON করার জন্য আগের লাইনের শেষে একটি কমা যোগ করতে হবে।

### কাজ - একটি event trigger তৈরি করুন

এখন আপনি event trigger তৈরি করতে প্রস্তুত।

1. VS Code টার্মিনাল থেকে `soil-moisture-trigger` ফোল্ডারের ভেতরে নিচের কমান্ডটি চালান:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    এটি `iot-hub-trigger`নামের একটি নতুন Function তৈরি করবে। Trigger-টি IoT Hub-এর Event Hub-সামঞ্জস্যপূর্ণ endpoint-এ সংযোগ করবে, তাই আপনি একটি event hub trigger ব্যবহার করতে পারেন। IoT Hub-এর জন্য আলাদা কোনো নির্দিষ্ট trigger নেই।

এতে `soil-moisture-trigger` ফোল্ডারের ভেতরে `iot-hub-trigger` নামের একটি ফোল্ডার তৈরি হবে, যাতে এই function থাকবে। এই ফোল্ডারে নিচের ফাইলগুলো থাকবে:

* `__init__.py` - এটি হলো Python কোড ফাইল, যেখানে trigger রয়েছে। ফোল্ডারটিকে Python module-এ রূপান্তর করতে এখানে Python-এর আদর্শ ফাইল-নামকরণের নিয়ম ব্যবহার করা হয়েছে।

    এই ফাইলে নিচের কোডটি থাকবে:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Trigger-এর মূল অংশ হলো `main` function। IoT Hub-এর event-গুলো এই function-এ পাঠানো হয়। এই function-এ `event` নামের একটি parameter আছে, যাতে একটি `EventHubEvent`থাকে। IoT Hub-এ প্রতিবার কোনো বার্তা পাঠানো হলে, সেই বার্তাটি `event`হিসেবে দিয়ে এই function-টি কল করা হয়; এর সঙ্গে আগের পাঠে দেখা annotation-এর মতো বৈশিষ্ট্যও থাকে।

    The core of this function logs the event.

* `function.json` - এতে trigger-এর configuration রয়েছে। মূল configuration থাকে `bindings`নামের একটি অংশে। Binding হলো Azure Functions ও অন্যান্য Azure service-এর মধ্যকার সংযোগের নাম। এই function-এ event hub-এর জন্য একটি input binding আছে—এটি event hub-এর সঙ্গে সংযোগ করে এবং ডেটা গ্রহণ করে।

    > 💁 আপনি output binding-ও ব্যবহার করতে পারেন, যাতে function-এর আউটপুট অন্য service-এ পাঠানো হয়। উদাহরণস্বরূপ, আপনি একটি database-এ output binding যোগ করে function থেকে IoT Hub event ফেরত দিতে পারেন; তখন সেটি স্বয়ংক্রিয়ভাবে database-এ ঢোকানো হবে।

    ✅ একটু খোঁজখবর করুন: [Azure Functions triggers and bindings concepts documentation](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    -এ binding সম্পর্কে পড়ুন। `bindings` অংশে binding-এর configuration রয়েছে। যে মানগুলো গুরুত্বপূর্ণ, সেগুলো হলো:

  * `"type": "eventHubTrigger"` - এটি function-কে জানায় যে Event Hub-এর event-গুলোর জন্য শুনতে হবে
  * `"name": "events"` - এটি Event Hub event-এর জন্য ব্যবহারের parameter-এর নাম। Python কোডের `main` function-এর parameter-এর নামের সঙ্গে এটি মিলে যায়।
  * `"direction": "in"` - এটি একটি input binding; event hub থেকে ডেটা function-এ আসে
  * `"connection": ""` - connection string পড়ার জন্য কোন setting-এর নাম ব্যবহার করতে হবে, তা এটি নির্ধারণ করে। স্থানীয়ভাবে চালানোর সময় এটি `local.settings.json` ফাইল থেকে এই setting পড়বে।

    > 💁 Connection string `function.json` ফাইলে সংরক্ষণ করা যাবে না; এটি settings থেকে পড়তে হবে। এতে ভুল করে connection string প্রকাশ হয়ে যাওয়া ঠেকানো যায়।

1. এর কারণে [Azure Functions template-এ একটি বাগ](https://github.com/Azure/azure-functions-templates/issues/1250)থাকায়, `function.json` -এ `cardinality` ক্ষেত্রটির মান ভুল আছে। এই ক্ষেত্রটির মান `many` থেকে `one`:

    ```json
    "cardinality": "one",
    ```

1. এর মান আপডেট করে `"connection"` -এর `function.json` ফাইলের মানটি `local.settings.json` ফাইলে যোগ করা নতুন মানের দিকে নির্দেশ করান:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 মনে রাখবেন—এটি setting-এর দিকে নির্দেশ করবে, আসল connection string থাকবে না।

1. Connection string-এ `eventHubName` মানটি রয়েছে, তাই `function.json` ফাইলে এর মান মুছে দিতে হবে। এই মানটি একটি খালি string-এ আপডেট করুন:

    ```json
    "eventHubName": "",
    ```

### কাজ - event trigger চালান

1. IoT Hub event monitor চালু নেই তা নিশ্চিত করুন। এটি Functions app-এর সঙ্গে একই সময়ে চালু থাকলে, Functions app সংযোগ করে event গ্রহণ করতে পারবে না।

    > 💁 একাধিক app ভিন্ন *consumer group*. ব্যবহার করে IoT Hub endpoint-এ সংযোগ করতে পারে। এ বিষয়ে পরের পাঠে আলোচনা করা হবে।

1. Functions app চালাতে, VS Code টার্মিনাল থেকে নিচের কমান্ডটি চালান

    ```sh
    func start
    ```

    Functions app চালু হবে এবং `iot-hub-trigger` function খুঁজে পাবে। এরপর এটি গত দিনে IoT Hub-এ পাঠানো আগের যেকোনো event প্রক্রিয়া করবে।

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Function-এ প্রতিটি কলের চারপাশে আউটপুটে একটি `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` block থাকবে, ফলে প্রতিটি function কলের সময় কতগুলো বার্তা প্রক্রিয়া হয়েছে তা দেখতে পারবেন।

1. আপনার IoT ডিভাইস চলছে কি না নিশ্চিত করুন। Functions app-এ নতুন soil moisture বার্তা দেখা যাবে।

1. Functions app বন্ধ করে আবার চালু করুন। দেখবেন, এটি আগের বার্তাগুলো আবার প্রক্রিয়া করবে না; শুধু নতুন বার্তাগুলোই প্রক্রিয়া করবে।

> 💁 VS Code-এ Functions ডিবাগ করার সুবিধাও আছে। প্রতিটি কোড লাইনের শুরুতে থাকা প্রান্তে ক্লিক করে, অথবা কোনো লাইনে কার্সর রেখে *Run -> Toggle breakpoint*, নির্বাচন করে, অথবা `F9`চেপে breakpoint সেট করতে পারেন। *Run -> Start debugging*, নির্বাচন করে, `F5`চেপে, অথবা *Run and debug* প্যানেল থেকে **Start debugging** বোতামটি নির্বাচন করে debugger চালু করতে পারেন। এভাবে প্রক্রিয়াধীন event-গুলোর বিবরণ দেখতে পারবেন।

#### সমস্যা সমাধান

* নিচের ত্রুটিটি পেলে:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite চলছে কি না এবং `AzureWebJobsStorage` ফাইলে `local.settings.json` মানটি সেট করেছেন কি না, তা পরীক্ষা করুন `UseDevelopmentStorage=true`.

* নিচের ত্রুটিটি পেলে:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    আপনি `cardinality` ফাইলে `function.json` মানটি সেট করেছেন কি না, তা পরীক্ষা করুন `one`.

* নিচের ত্রুটিটি পেলে:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    আপনি `eventHubName` ফাইলে `function.json` মানটি একটি খালি string হিসেবে সেট করেছেন কি না, তা পরীক্ষা করুন।

## Serverless কোড থেকে direct method অনুরোধ পাঠান

এখন পর্যন্ত আপনার Functions app Event Hub-সামঞ্জস্যপূর্ণ endpoint ব্যবহার করে IoT Hub-এর বার্তা শুনছে। এবার আপনাকে IoT ডিভাইসে কমান্ড পাঠাতে হবে। এটি করা হয় IoT Hub-এর সঙ্গে অন্য একটি সংযোগ ব্যবহার করে, যার নাম *Registry Manager*. Registry Manager এমন একটি টুল, যা IoT Hub-এ নিবন্ধিত ডিভাইসগুলো দেখায় এবং cloud-to-device বার্তা, direct method অনুরোধ পাঠানো বা device twin আপডেট করার মাধ্যমে সেগুলোর সঙ্গে যোগাযোগ করতে দেয়। IoT Hub থেকে IoT ডিভাইস নিবন্ধন, আপডেট বা মুছতেও এটি ব্যবহার করা যায়।

Registry Manager-এ সংযোগ করতে আপনার একটি connection string লাগবে।

### কাজ - Registry Manager-এর connection string সংগ্রহ করুন

1. Connection string পেতে নিচের কমান্ডটি চালান:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    প্রতিস্থাপন করুন `<hub_name>` আপনার IoT Hub-এর জন্য ব্যবহৃত নাম দিয়ে।

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code-এ `local.settings.json` ফাইলটি খুলুন। এর `Values` অংশের ভেতরে নিচের অতিরিক্ত মানটি যোগ করুন:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    প্রতিস্থাপন করুন `<connection string>` আগের ধাপের মান দিয়ে। বৈধ JSON করার জন্য আগের লাইনের শেষে একটি কমা যোগ করতে হবে।

### কাজ - কোনো ডিভাইসে direct method অনুরোধ পাঠান

1. Registry Manager-এর SDK একটি Pip package-এর মাধ্যমে পাওয়া যায়। এই package-এর dependency যোগ করতে `requirements.txt` ফাইলে নিচের লাইনটি যোগ করুন:

    ```sh
    azure-iot-hub
    ```

1. VS Code টার্মিনালে virtual environment সক্রিয় আছে কি না নিশ্চিত করুন, তারপর Pip package ইনস্টল করতে নিচের কমান্ডটি চালান:

    ```sh
    pip install -r requirements.txt
    ```

1. নিচের import-গুলো `__init__.py` ফাইলে যোগ করুন:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    এতে কিছু system library-র পাশাপাশি Registry Manager-এর সঙ্গে কাজ করা এবং direct method অনুরোধ পাঠানোর library-গুলো import করা হয়।

1. এর ভেতরের কোড সরিয়ে ফেলুন `main` method, তবে method-টি রেখে দিন।

1. এর `main` method-এ নিচের কোডটি যোগ করুন:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    এই কোডটি event-এর body বের করে, যাতে IoT ডিভাইস থেকে পাঠানো JSON বার্তাটি রয়েছে।

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. এর নিচে, নিচের কোডটি যোগ করুন:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    এই কোডটি বার্তা থেকে soil moisture-এর মান সংগ্রহ করে। এরপর এটি soil moisture পরীক্ষা করে এবং মানের ওপর নির্ভর করে direct method অনুরোধের জন্য একটি helper class তৈরি করে `relay_on` অথবা `relay_off` direct method-এর জন্য। Method অনুরোধে কোনো payload-এর প্রয়োজন নেই, তাই একটি খালি JSON document পাঠানো হয়।

1. এর নিচে, নিচের কোডটি যোগ করুন:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    এই কোডটি `REGISTRY_MANAGER_CONNECTION_STRING` লোড করে `local.settings.json` ফাইল থেকে। এই ফাইলের মানগুলো environment variable হিসেবে পাওয়া যায়, এবং সেগুলো পড়তে `os.environ` function ব্যবহার করা যায়। এই function সব environment variable-এর একটি dictionary ফেরত দেয়।

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. এর নিচে নিম্নলিখিত কোড যোগ করুন:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    এই কোডটি রেজিস্ট্রি ম্যানেজারকে টেলিমেট্রি পাঠানো ডিভাইসে সরাসরি মেথডের অনুরোধ পাঠাতে বলে।

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions অ্যাপটি চালান এবং নিশ্চিত করুন যে আপনার IoT ডিভাইস ডেটা পাঠাচ্ছে। আপনি বার্তাগুলো প্রক্রিয়া হতে এবং সরাসরি মেথডের অনুরোধ পাঠানো হতে দেখবেন। মানের পরিবর্তন এবং রিলে চালু-বন্ধ হতে দেখতে মাটির আর্দ্রতা সেন্সরটি মাটিতে ঢোকান ও বের করুন।

> এই কোডটি আপনি খুঁজে পাবেন [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ফোল্ডারে।

## আপনার সার্ভারলেস কোড ক্লাউডে স্থাপন করুন

আপনার কোড এখন স্থানীয়ভাবে কাজ করছে, তাই পরবর্তী ধাপ হলো Functions App-টি ক্লাউডে স্থাপন করা।

### কাজ — ক্লাউড রিসোর্স তৈরি করুন

আপনার Functions অ্যাপটি Azure-এর একটি Functions App রিসোর্সে স্থাপন করতে হবে, যা আপনার IoT Hub-এর জন্য তৈরি করা Resource Group-এর মধ্যে থাকবে। Azure-এ একটি Storage Account-ও তৈরি করতে হবে, যাতে স্থানীয়ভাবে চালানো এমুলেটেড অ্যাকাউন্টটির পরিবর্তে সেটি ব্যবহার করা যায়।

1. একটি Storage Account তৈরি করতে নিম্নলিখিত কমান্ডটি চালান:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    এর পরিবর্তে `<storage_name>` আপনার Storage Account-এর জন্য একটি নাম দিন। Storage Account-এ প্রবেশের URL-এর অংশ হওয়ায় নামটি বিশ্বব্যাপী অনন্য হতে হবে। এই নামে শুধু ছোট হাতের অক্ষর ও সংখ্যা ব্যবহার করা যাবে, অন্য কোনো অক্ষর নয়, এবং নামটি সর্বোচ্চ ২৪ অক্ষরের হতে পারবে। এ ধরনের একটি নাম ব্যবহার করুন `sms` এবং শেষে কিছু এলোমেলো শব্দ বা আপনার নামের মতো একটি অনন্য শনাক্তকারী যোগ করুন।

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. একটি Function App তৈরি করতে নিম্নলিখিত কমান্ডটি চালান:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    এর পরিবর্তে `<location>` আগের পাঠে Resource Group তৈরি করার সময় যে অবস্থানটি ব্যবহার করেছিলেন, সেটি দিন।

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### কাজ — আপনার অ্যাপ্লিকেশন সেটিংস আপলোড করুন

আপনি যখন Functions App তৈরি করেছিলেন, তখন কিছু সেটিংস সংরক্ষণ করেছিলেন `local.settings.json` আপনার IoT Hub-এর সংযোগ স্ট্রিংয়ের জন্য ফাইলে। এগুলো Azure-এ আপনার Function App-এর Application Settings-এ লিখতে হবে, যাতে আপনার কোড এগুলো ব্যবহার করতে পারে।

> 🎓 `local.settings.json` ফাইলটি শুধু স্থানীয় উন্নয়ন সেটিংসের জন্য, তাই এগুলো GitHub-এর মতো সোর্স কোড কন্ট্রোলে জমা দেওয়া উচিত নয়। ক্লাউডে স্থাপন করার সময় Application Settings ব্যবহার করা হয়। Application Settings হলো ক্লাউডে থাকা কী/-মানের জোড়া, যেগুলো আপনার কোডে এনভায়রনমেন্ট ভেরিয়েবল থেকে পড়া হয়, অথবা IoT Hub-এর সঙ্গে সংযোগ করার সময় রানটাইম পড়ে।

1. Functions App-এর Application Settings-এ `IOT_HUB_CONNECTION_STRING` সেটিংটি নির্ধারণ করতে নিম্নলিখিত কমান্ডটি চালান:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    এর পরিবর্তে `<functions_app_name>` আপনার Functions App-এর জন্য যে নামটি ব্যবহার করেছিলেন, সেটি দিন।

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. উপরের ধাপটি আবার করুন, তবে `REGISTRY_MANAGER_CONNECTION_STRING` এর মান হিসেবে আপনার `local.settings.json` ফাইলের সংশ্লিষ্ট মানটি নির্ধারণ করুন।

এই কমান্ডগুলো চালালে ফাংশন অ্যাপের সব Application Settings-এর তালিকাও দেখানো হবে। আপনার মানগুলো সঠিকভাবে সেট করা হয়েছে কি না, তা যাচাই করতে এটি ব্যবহার করতে পারেন।

> আপনি দেখতে পাবেন যে `AzureWebJobsStorage`-এর জন্য একটি মান আগে থেকেই সেট করা আছে। আপনার `local.settings.json` ফাইলে, এটি স্থানীয় স্টোরেজ এমুলেটর ব্যবহারের জন্য একটি মানে সেট করা ছিল। Functions App তৈরি করার সময় আপনি একটি প্যারামিটার হিসেবে Storage Account দিয়েছিলেন, এবং এই সেটিংয়ে সেটি স্বয়ংক্রিয়ভাবে নির্ধারিত হয়।

### কাজ — আপনার Functions App ক্লাউডে স্থাপন করুন

এখন Functions App প্রস্তুত, তাই আপনার কোড স্থাপন করা যাবে।

1. আপনার Functions App প্রকাশ করতে VS Code টার্মিনাল থেকে নিম্নলিখিত কমান্ডটি চালান:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    এর পরিবর্তে `<functions_app_name>` আপনার Functions App-এর জন্য যে নামটি ব্যবহার করেছিলেন, সেটি দিন।

কোডটি প্যাকেজ করে Functions App-এ পাঠানো হবে, যেখানে এটি স্থাপন ও চালু করা হবে। কনসোলে অনেক আউটপুট দেখা যাবে, যার শেষে স্থাপন নিশ্চিত করার বার্তা এবং স্থাপিত ফাংশনগুলোর তালিকা থাকবে। এই ক্ষেত্রে তালিকায় শুধু ট্রিগারটি থাকবে।

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

আপনার IoT ডিভাইসটি চালু আছে কি না নিশ্চিত করুন। মাটির আর্দ্রতা সামঞ্জস্য করে, অথবা সেন্সরটি মাটিতে ঢুকিয়ে ও বের করে আর্দ্রতার মাত্রা পরিবর্তন করুন। মাটির আর্দ্রতা পরিবর্তিত হওয়ার সঙ্গে সঙ্গে রিলেটি চালু ও বন্ধ হতে দেখবেন।

---

## 🚀 চ্যালেঞ্জ

আগের পাঠে, রিলে চালু থাকা অবস্থায় এবং বন্ধ হওয়ার পর অল্প সময়ের জন্য MQTT বার্তা থেকে আনসাবস্ক্রাইব করে রিলের সময় নিয়ন্ত্রণ করেছিলেন। এখানে এই পদ্ধতি ব্যবহার করা যাবে না — আপনার IoT Hub ট্রিগার থেকে আনসাবস্ক্রাইব করা সম্ভব নয়।

আপনার Functions App-এ এটি সামলানোর বিভিন্ন উপায় নিয়ে ভাবুন।

## পাঠ-পরবর্তী কুইজ

[পাঠ-পরবর্তী কুইজ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## পর্যালোচনা ও স্ব-অধ্যয়ন

* সার্ভারলেস কম্পিউটিং সম্পর্কে পড়ুন [উইকিপিডিয়ার Serverless Computing পাতায়](https://wikipedia.org/wiki/Serverless_computing)
* Azure-এ সার্ভারলেস ব্যবহারের বিষয়ে আরও কিছু উদাহরণসহ পড়ুন [Azure ব্লগ পোস্ট Go serverless for your IoT needs-এ](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions সম্পর্কে আরও জানুন [Azure Functions YouTube চ্যানেলে](https://www.youtube.com/c/AzureFunctions)

## অ্যাসাইনমেন্ট

[রিলের ম্যানুয়াল নিয়ন্ত্রণ যোগ করুন](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->