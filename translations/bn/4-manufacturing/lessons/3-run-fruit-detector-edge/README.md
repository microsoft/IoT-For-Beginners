# এজে আপনার ফল শনাক্তকারী চালান

![এই পাঠের একটি স্কেচনোট সংক্ষিপ্তসার](../../../../../translated_images/bn/lesson-17.bc333c3c35ba8e42.webp)

> স্কেচনোট করেছেন [Nitya Narasimhan](https://github.com/nitya). বড় সংস্করণ দেখতে ছবিতে ক্লিক করুন।

এই ভিডিওতে IoT ডিভাইসে ছবি শ্রেণিবিন্যাসকারী চালানোর একটি সংক্ষিপ্তসার দেওয়া হয়েছে—এই পাঠে যে বিষয়টি আলোচনা করা হয়েছে।

[![Azure IoT Edge-এ Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## পাঠ-পূর্ব কুইজ

[পাঠ-পূর্ব কুইজ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## ভূমিকা

আগের পাঠে আপনি আপনার ছবি শ্রেণিবিন্যাসকারী ব্যবহার করে পাকা ও কাঁচা ফল শনাক্ত করেছিলেন। এ জন্য আপনার IoT ডিভাইসের ক্যামেরায় তোলা ছবি ইন্টারনেটের মাধ্যমে একটি ক্লাউড পরিষেবায় পাঠিয়েছিলেন। এই অনুরোধগুলোতে সময় লাগে, খরচ হয় এবং আপনি যে ধরনের ছবির ডেটা ব্যবহার করছেন তার ওপর নির্ভর করে গোপনীয়তার প্রভাবও থাকতে পারে।

এই পাঠে আপনি শিখবেন কীভাবে মেশিন লার্নিং (ML) মডেল এজে—অর্থাৎ ক্লাউডে নয়, আপনার নিজের নেটওয়ার্কে থাকা IoT ডিভাইসে—চালাতে হয়। ক্লাউড কম্পিউটিংয়ের তুলনায় এজ কম্পিউটিংয়ের সুবিধা ও অসুবিধা, কীভাবে আপনার AI মডেল এজে স্থাপন করতে হয় এবং কীভাবে আপনার IoT ডিভাইস থেকে সেটি ব্যবহার করতে হয়, তা শিখবেন।

এই পাঠে আমরা আলোচনা করব:

* [এজ কম্পিউটিং](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [একটি IoT Edge ডিভাইস নিবন্ধন করুন](#register-an-iot-edge-device)
* [একটি IoT Edge ডিভাইস সেট আপ করুন](#set-up-an-iot-edge-device)
* [আপনার মডেল এক্সপোর্ট করুন](#export-your-model)
* [স্থাপনার জন্য আপনার কনটেইনার প্রস্তুত করুন](#prepare-your-container-for-deployment)
* [আপনার কনটেইনার স্থাপন করুন](#deploy-your-container)
* [আপনার IoT Edge ডিভাইস ব্যবহার করুন](#use-your-iot-edge-device)

## এজ কম্পিউটিং

এজ কম্পিউটিংয়ে IoT ডেটা প্রক্রিয়াকারী কম্পিউটারগুলোকে ডেটা যেখানে তৈরি হয়, তার যতটা সম্ভব কাছাকাছি রাখা হয়। এই প্রক্রিয়াকরণ ক্লাউডে না করে ক্লাউডের প্রান্তে—আপনার অভ্যন্তরীণ নেটওয়ার্কে—নিয়ে আসা হয়।

![ক্লাউডে ইন্টারনেট পরিষেবা এবং স্থানীয় নেটওয়ার্কে IoT ডিভাইস দেখানো একটি স্থাপত্যচিত্র](../../../../../translated_images/bn/cloud-without-edge.b4da641f6022c95e.webp)

এ পর্যন্ত পাঠগুলোতে আপনার ডিভাইসগুলো ডেটা সংগ্রহ করে বিশ্লেষণের জন্য ক্লাউডে পাঠিয়েছে, যেখানে সার্ভারবিহীন ফাংশন বা AI মডেল চালানো হয়েছে।

![স্থানীয় নেটওয়ার্কে থাকা IoT ডিভাইসগুলো এজ ডিভাইসের সঙ্গে সংযুক্ত এবং এজ ডিভাইসগুলো ক্লাউডের সঙ্গে সংযুক্ত—এমন একটি স্থাপত্যচিত্র](../../../../../translated_images/bn/cloud-with-edge.1e26462c62c126fe.webp)

এজ কম্পিউটিংয়ে কিছু ক্লাউড পরিষেবা ক্লাউড থেকে সরিয়ে IoT ডিভাইসের একই নেটওয়ার্কে থাকা কম্পিউটারে চালানো হয়; প্রয়োজন হলেই শুধু ক্লাউডের সঙ্গে যোগাযোগ করা হয়। উদাহরণস্বরূপ, ফল পেকেছে কি না তা বিশ্লেষণ করার জন্য আপনি এজ ডিভাইসে AI মডেল চালাতে পারেন এবং শুধু বিশ্লেষণের ফল—যেমন পাকা ও কাঁচা ফলের সংখ্যা—ক্লাউডে পাঠাতে পারেন।

✅ এ পর্যন্ত তৈরি করা IoT অ্যাপ্লিকেশনগুলো নিয়ে ভাবুন। সেগুলোর কোন অংশগুলো এজে সরিয়ে নেওয়া যেতে পারে?

### সুবিধা

এজ কম্পিউটিংয়ের সুবিধাগুলো হলো:

1. **গতি** - সময়-সংবেদনশীল ডেটার জন্য এজ কম্পিউটিং আদর্শ, কারণ ইন্টারনেটের মাধ্যমে অনুরোধ না পাঠিয়ে ডিভাইসের একই নেটওয়ার্কে কাজগুলো সম্পন্ন হয়। এতে গতি বাড়ে, কারণ অভ্যন্তরীণ নেটওয়ার্কগুলো ইন্টারনেট সংযোগের তুলনায় অনেক দ্রুত চলতে পারে এবং ডেটাকে অনেক কম দূরত্ব অতিক্রম করতে হয়।

    > 💁 ইন্টারনেট সংযোগে আলোকীয় কেবল ব্যবহার করায় ডেটা আলোর গতিতে চলতে পারে, তবুও ক্লাউড প্রদানকারীদের কাছে পৌঁছাতে বিশ্বজুড়ে ডেটার সময় লাগে। উদাহরণস্বরূপ, আপনি যদি ইউরোপ থেকে যুক্তরাষ্ট্রের ক্লাউড পরিষেবায় ডেটা পাঠান, তাহলে আটলান্টিক মহাসাগর পেরিয়ে আলোকীয় কেবলে ডেটা যেতে অন্তত ২৮ ms লাগে। আটলান্টিক-পার কেবলে ডেটা পৌঁছাতে, বৈদ্যুতিক সংকেতকে আলোক সংকেতে এবং অপর প্রান্তে আবার বৈদ্যুতিক সংকেতে রূপান্তর করতে, এরপর আলোকীয় কেবল থেকে ক্লাউড প্রদানকারীর কাছে পৌঁছাতে যে সময় লাগে, তা এতে ধরা হয়নি।

    এজ কম্পিউটিংয়ে নেটওয়ার্ক ট্র্যাফিকও কম লাগে, ফলে ইন্টারনেট সংযোগের সীমিত ব্যান্ডউইডথে যানজটের কারণে আপনার ডেটার গতি কমে যাওয়ার ঝুঁকি হ্রাস পায়।

1. **দূরবর্তী অবস্থান থেকে ব্যবহারযোগ্যতা** - সংযোগ সীমিত বা একেবারেই না থাকলে, কিংবা সব সময় সংযোগ ব্যবহার করা খুব ব্যয়বহুল হলে এজ কম্পিউটিং কাজ করে। উদাহরণস্বরূপ, অবকাঠামো সীমিত এমন মানবিক বিপর্যয় এলাকায় বা উন্নয়নশীল দেশে কাজ করার সময়।

1. **কম খরচ** - এজ ডিভাইসে ডেটা সংগ্রহ, সংরক্ষণ, বিশ্লেষণ এবং পদক্ষেপ শুরু করলে ক্লাউড পরিষেবার ব্যবহার কমে যায়, যা আপনার IoT অ্যাপ্লিকেশনের সামগ্রিক খরচ কমাতে পারে। সম্প্রতি এজ কম্পিউটিংয়ের জন্য তৈরি ডিভাইসের সংখ্যা বেড়েছে; এর মধ্যে রয়েছে [NVIDIA-এর Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)এর মতো AI অ্যাক্সিলারেটর বোর্ড, যেগুলো GPU-ভিত্তিক হার্ডওয়্যার ব্যবহার করে এমন ডিভাইসে AI কাজ চালাতে পারে, যার দাম US$100.

1. **গোপনীয়তা ও নিরাপত্তা** - এজ কম্পিউটিংয়ে ডেটা আপনার নেটওয়ার্কেই থাকে এবং ক্লাউডে আপলোড করা হয় না। সংবেদনশীল ও ব্যক্তিগতভাবে শনাক্তযোগ্য তথ্যের ক্ষেত্রে এটি প্রায়ই পছন্দ করা হয়, বিশেষত কারণ বিশ্লেষণের পর ডেটা সংরক্ষণ করার প্রয়োজন থাকে না, ফলে ডেটা ফাঁসের ঝুঁকি অনেক কমে যায়। চিকিৎসাসংক্রান্ত ডেটা এবং নিরাপত্তা ক্যামেরার ফুটেজ এর উদাহরণ।

1. **অনিরাপদ ডিভাইস সামলানো** - পরিচিত নিরাপত্তা ত্রুটিযুক্ত এমন ডিভাইস থাকলে, যেগুলোকে সরাসরি আপনার নেটওয়ার্ক বা ইন্টারনেটের সঙ্গে যুক্ত করতে চান না, সেগুলোকে একটি IoT Edge গেটওয়ে ডিভাইসের জন্য আলাদা নেটওয়ার্কে যুক্ত করতে পারেন। এরপর এই এজ ডিভাইসটিকে আপনার বৃহত্তর নেটওয়ার্ক বা ইন্টারনেটের সঙ্গেও যুক্ত করা যায় এবং দুই দিকের ডেটা প্রবাহ পরিচালনা করা যায়।

1. **অসামঞ্জস্যপূর্ণ ডিভাইসের সহায়তা** - আপনার এমন ডিভাইস থাকলে যেগুলো IoT Hub-এর সঙ্গে সংযুক্ত হতে পারে না—যেমন শুধু HTTP সংযোগ ব্যবহার করতে পারে বা সংযোগের জন্য শুধু Bluetooth ব্যবহার করে—তাহলে IoT এজ ডিভাইসকে গেটওয়ে হিসেবে ব্যবহার করে বার্তাগুলো IoT Hub-এ পাঠাতে পারেন।

✅ একটু খোঁজখবর করুন: এজ কম্পিউটিংয়ের আর কী কী সুবিধা থাকতে পারে?

### অসুবিধা

এজ কম্পিউটিংয়ের কিছু অসুবিধা আছে, যেসব ক্ষেত্রে ক্লাউড পছন্দের বিকল্প হতে পারে:

1. **পরিসর ও নমনীয়তা** - সার্ভার ও অন্যান্য রিসোর্স বাড়িয়ে বা কমিয়ে ক্লাউড কম্পিউটিং রিয়েল টাইমে নেটওয়ার্ক ও ডেটার চাহিদার সঙ্গে মানিয়ে নিতে পারে। আরও এজ কম্পিউটার যোগ করতে হলে হাতে করে আরও ডিভাইস যোগ করতে হয়।

1. **নির্ভরযোগ্যতা ও স্থিতিস্থাপকতা** - দুর্যোগ পুনরুদ্ধার ও অতিরিক্ত সক্ষমতার জন্য ক্লাউড কম্পিউটিং প্রায়ই একাধিক স্থানে একাধিক সার্ভার সরবরাহ করে। এজে একই মাত্রার অতিরিক্ত সক্ষমতা রাখতে হলে বড় বিনিয়োগ এবং প্রচুর কনফিগারেশনের কাজ দরকার।

1. **রক্ষণাবেক্ষণ** - ক্লাউড পরিষেবা প্রদানকারীরা সিস্টেমের রক্ষণাবেক্ষণ ও আপডেট সরবরাহ করে।

✅ একটু খোঁজখবর করুন: এজ কম্পিউটিংয়ের আর কী কী অসুবিধা থাকতে পারে?

অসুবিধাগুলো আসলে ক্লাউড ব্যবহারের সুবিধাগুলোর বিপরীত—ক্লাউড প্রদানকারীদের দক্ষতা ও ব্যাপকতার ওপর নির্ভর না করে আপনাকেই এসব ডিভাইস তৈরি ও পরিচালনা করতে হবে।

এজ কম্পিউটিংয়ের প্রকৃতির কারণেই কিছু ঝুঁকি কমে যায়। উদাহরণস্বরূপ, কারখানায় যন্ত্রপাতি থেকে ডেটা সংগ্রহের জন্য এজ ডিভাইস চালালে দুর্যোগ পুনরুদ্ধারের কিছু পরিস্থিতি নিয়ে ভাবতে হয় না। কারখানার বিদ্যুৎ চলে গেলে আপনার আরেকটি এজ ডিভাইসের ব্যাকআপ দরকার নেই, কারণ এজ ডিভাইস যে যন্ত্রগুলো থেকে ডেটা প্রক্রিয়া করে সেগুলোরও বিদ্যুৎ থাকবে না।

IoT সিস্টেমে প্রায়ই ক্লাউড ও এজ কম্পিউটিংয়ের সমন্বয় ব্যবহার করতে হয়; সিস্টেম, এর গ্রাহক এবং রক্ষণাবেক্ষণকারীদের চাহিদা অনুযায়ী প্রতিটি পরিষেবা কাজে লাগাতে হয়।

## Azure IoT Edge

![Azure IoT Edge-এর লোগো](../../../../../translated_images/bn/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge এমন একটি পরিষেবা, যা কাজের চাপ ক্লাউড থেকে সরিয়ে এজে নিতে সাহায্য করে। আপনি একটি ডিভাইসকে এজ ডিভাইস হিসেবে সেট আপ করেন এবং ক্লাউড থেকে সেই এজ ডিভাইসে কোড স্থাপন করতে পারেন। এর ফলে ক্লাউড ও এজের সক্ষমতা একসঙ্গে ব্যবহার করা যায়।

> 🎓 *কাজের চাপ* শব্দটি এমন যেকোনো পরিষেবাকে বোঝায় যা কোনো কাজ করে, যেমন AI মডেল, অ্যাপ্লিকেশন বা সার্ভারবিহীন ফাংশন।

উদাহরণস্বরূপ, আপনি ক্লাউডে একটি ছবি শ্রেণিবিন্যাসকারীকে প্রশিক্ষণ দিতে পারেন, তারপর ক্লাউড থেকেই সেটি এজ ডিভাইসে স্থাপন করতে পারেন। এরপর আপনার IoT ডিভাইস ছবিগুলো ইন্টারনেটের মাধ্যমে পাঠানোর পরিবর্তে শ্রেণিবিন্যাসের জন্য এজ ডিভাইসে পাঠায়। মডেলের নতুন সংস্করণ স্থাপন করতে হলে, ক্লাউডে সেটিকে প্রশিক্ষণ দিয়ে IoT Edge ব্যবহার করে এজ ডিভাইসের মডেলটি নতুন সংস্করণে হালনাগাদ করতে পারেন।

> 🎓 IoT Edge-এ স্থাপন করা সফটওয়্যারকে বলা হয় *মডিউল*. IoT Edge-এ ডিফল্টভাবে এমন মডিউল চলে, যেগুলো IoT Hub-এর সঙ্গে যোগাযোগ করে; যেমন `edgeAgent` এবং `edgeHub` মডিউল। আপনি যখন একটি ছবি শ্রেণিবিন্যাসকারী স্থাপন করেন, তখন সেটি একটি অতিরিক্ত মডিউল হিসেবে স্থাপন করা হয়।

IoT Edge, IoT Hub-এর অন্তর্ভুক্ত; তাই IoT ডিভাইস পরিচালনার জন্য যে একই পরিষেবা ব্যবহার করেন, একই মাত্রার নিরাপত্তাসহ সেটি ব্যবহার করে এজ ডিভাইস পরিচালনা করতে পারেন।

IoT Edge কোড চালায় *কনটেইনার* - স্বয়ংসম্পূর্ণ অ্যাপ্লিকেশন, যা আপনার কম্পিউটারের বাকি অ্যাপ্লিকেশন থেকে বিচ্ছিন্নভাবে চলে। কনটেইনার চালালে এটি আপনার কম্পিউটারের ভেতরে চলা একটি পৃথক কম্পিউটারের মতো আচরণ করে, যেখানে নিজস্ব সফটওয়্যার, পরিষেবা ও অ্যাপ্লিকেশন চলে। আপনি কনটেইনারের সঙ্গে কোনো ফোল্ডারের মতো জিনিস ভাগ না করলে সাধারণত কনটেইনার আপনার কম্পিউটারের কিছুই ব্যবহার করতে পারে না। এরপর কনটেইনার একটি খোলা পোর্টের মাধ্যমে পরিষেবা সরবরাহ করে, যার সঙ্গে আপনি সংযোগ করতে পারেন বা সেটিকে আপনার নেটওয়ার্কে উন্মুক্ত করতে পারেন।

![একটি ওয়েব অনুরোধ কনটেইনারে পুনর্নির্দেশিত হয়েছে](../../../../../translated_images/bn/container-web-browser.4ee81dd4f0d8838c.webp)

উদাহরণস্বরূপ, আপনি পোর্ট ৮০-এ—ডিফল্ট HTTP পোর্টে—চলা ওয়েবসাইটসহ একটি কনটেইনার রাখতে পারেন এবং তারপর আপনার কম্পিউটার থেকেও সেটিকে পোর্ট ৮০-তে উন্মুক্ত করতে পারেন।

✅ একটু খোঁজখবর করুন: কনটেইনার এবং Docker বা Moby-এর মতো পরিষেবা সম্পর্কে পড়ুন।

আপনি Custom Vision ব্যবহার করে ছবি শ্রেণিবিন্যাসকারী ডাউনলোড করে সেগুলো কনটেইনার হিসেবে স্থাপন করতে পারেন—সরাসরি কোনো ডিভাইসে চালিয়ে অথবা IoT Edge-এর মাধ্যমে স্থাপন করে। কনটেইনারে চালু হলে, ক্লাউড সংস্করণের মতো একই REST API ব্যবহার করে সেগুলোতে প্রবেশ করা যায়, তবে এন্ডপয়েন্টটি কনটেইনার চালানো Edge ডিভাইসকে নির্দেশ করবে।

## একটি IoT Edge ডিভাইস নিবন্ধন করুন

একটি IoT Edge ডিভাইস ব্যবহার করতে হলে, সেটিকে IoT Hub-এ নিবন্ধন করতে হবে।

### কাজ - একটি IoT Edge ডিভাইস নিবন্ধন করুন

1. এখানে একটি IoT Hub তৈরি করুন `fruit-quality-detector` রিসোর্স গ্রুপ। এর জন্য একটি অনন্য নাম দিন, যা `fruit-quality-detector`.

1. নামটির ওপর ভিত্তি করে। আপনার IoT Hub-এ `fruit-quality-detector-edge` নামের একটি IoT Edge ডিভাইস নিবন্ধন করুন। এটি করার কমান্ডটি নন-এজ ডিভাইস নিবন্ধন করার কমান্ডের মতোই, তবে আপনাকে `--edge-enabled` ফ্ল্যাগটি দিতে হবে।

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    প্রতিস্থাপন করুন `<hub_name>` আপনার IoT Hub-এর নাম দিয়ে।

1. নিচের কমান্ডটি ব্যবহার করে আপনার ডিভাইসের সংযোগ স্ট্রিং সংগ্রহ করুন:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    প্রতিস্থাপন করুন `<hub_name>` আপনার IoT Hub-এর নাম দিয়ে।

    Take a copy of the connection string that is shown in the output.

## একটি IoT Edge ডিভাইস সেট আপ করুন

আপনার IoT Hub-এ এজ ডিভাইসের নিবন্ধন তৈরি করার পর, আপনি এজ ডিভাইসটি সেট আপ করতে পারেন।

### কাজ - IoT Edge Runtime ইনস্টল ও চালু করুন

**IoT Edge runtime শুধু Linux কনটেইনার চালায়.** এটি Linux-এ চালানো যায়, অথবা Linux Virtual Machine ব্যবহার করে Windows-এ চালানো যায়।

* আপনি যদি Raspberry Pi-কে IoT ডিভাইস হিসেবে ব্যবহার করেন, তাহলে এতে Linux-এর একটি সমর্থিত সংস্করণ চলে এবং এটি IoT Edge runtime চালাতে পারে। অনুসরণ করুন [Microsoft docs-এ Linux-এর জন্য Azure IoT Edge ইনস্টল করার নির্দেশিকা](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge ইনস্টল করতে এবং সংযোগ স্ট্রিং সেট করতে।

    > 💁 মনে রাখবেন, Raspberry Pi OS হলো Debian Linux-এর একটি সংস্করণ।

* আপনি যদি Raspberry Pi ব্যবহার না করেন, তবে Linux কম্পিউটার থাকে, তাহলে সেখানে IoT Edge runtime চালাতে পারেন। অনুসরণ করুন [Microsoft docs-এ Linux-এর জন্য Azure IoT Edge ইনস্টল করার নির্দেশিকা](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge ইনস্টল করতে এবং সংযোগ স্ট্রিং সেট করতে।

* আপনি Windows ব্যবহার করলে, নির্দেশনা অনুসরণ করে Linux Virtual Machine-এ IoT Edge runtime ইনস্টল করতে পারেন [Microsoft docs-এ Windows ডিভাইসে আপনার প্রথম IoT Edge module স্থাপন করার quickstart-এর IoT Edge runtime ইনস্টল ও চালু করার অংশ](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)। আপনি *একটি মডিউল স্থাপন করুন* অংশে পৌঁছালে থামতে পারেন।

* আপনি macOS ব্যবহার করলে, একটি ভার্চুয়াল মেশিন (VM) ক্লাউডে তৈরি করে IoT Edge ডিভাইস হিসেবে ব্যবহার করতে পারেন। এগুলো এমন কম্পিউটার, যা আপনি ক্লাউডে তৈরি করে ইন্টারনেটের মাধ্যমে ব্যবহার করতে পারেন। IoT Edge ইনস্টল করা আছে এমন একটি Linux VM তৈরি করতে পারেন। নির্দেশনা অনুসরণ করুন [IoT Edge চালিত ভার্চুয়াল মেশিন তৈরি করার নির্দেশিকা](vm-iotedge.md) কীভাবে এটি করতে হয়, তার নির্দেশনার জন্য।

## আপনার মডেল এক্সপোর্ট করুন

শ্রেণিবিন্যাসকারীকে এজে চালাতে হলে সেটিকে Custom Vision থেকে এক্সপোর্ট করতে হবে। Custom Vision দুই ধরনের মডেল তৈরি করতে পারে—স্ট্যান্ডার্ড মডেল এবং কমপ্যাক্ট মডেল। কমপ্যাক্ট মডেলে বিভিন্ন কৌশল ব্যবহার করে মডেলের আকার কমানো হয়, ফলে সেটি IoT ডিভাইসে ডাউনলোড ও স্থাপন করার মতো ছোট হয়।

ছবি শ্রেণিবিন্যাসকারী তৈরি করার সময় আপনি *Food* ডোমেইন ব্যবহার করেছিলেন, যা খাবারের ছবি দিয়ে প্রশিক্ষণের জন্য অপ্টিমাইজ করা মডেল। Custom Vision-এ আপনি আপনার প্রজেক্টের ডোমেইন পরিবর্তন করতে পারেন; আপনার প্রশিক্ষণ ডেটা ব্যবহার করে নতুন ডোমেইনের জন্য নতুন মডেল প্রশিক্ষণ দেওয়া হয়। Custom Vision-এ সমর্থিত সব ডোমেইনই স্ট্যান্ডার্ড এবং কমপ্যাক্ট—দুই ধরনেই পাওয়া যায়।

### কাজ - Food (কমপ্যাক্ট) ডোমেইন ব্যবহার করে আপনার মডেলকে প্রশিক্ষণ দিন

1. Custom Vision পোর্টাল খুলুন [CustomVision.ai](https://customvision.ai) এবং আগে থেকে খোলা না থাকলে সাইন ইন করুন। এরপর আপনার `fruit-quality-detector` প্রজেক্টটি খুলুন।

1. নির্বাচন করুন **Settings** বোতামটি (⚙ আইকনটি)

1. এখানে *Domains* তালিকা থেকে নির্বাচন করুন *Food (কমপ্যাক্ট)*

1. এর অধীনে *রপ্তানি সক্ষমতা*, নিশ্চিত করুন *মৌলিক প্ল্যাটফর্ম (Tensorflow, CoreML, ONNX, ...)* নির্বাচিত আছে।

1. সেটিংস পৃষ্ঠার নিচে, নির্বাচন করুন **পরিবর্তন সংরক্ষণ করুন**.

1. মডেলটি আবার প্রশিক্ষণ দিন **প্রশিক্ষণ দিন** বোতামটি ব্যবহার করে, নির্বাচন করুন *দ্রুত প্রশিক্ষণ*.

### কাজ - আপনার মডেল রপ্তানি করুন

মডেলটি প্রশিক্ষিত হয়ে গেলে, এটিকে একটি কনটেইনার হিসেবে রপ্তানি করতে হবে।

1. নির্বাচন করুন **কার্যক্ষমতা** ট্যাবটি, এবং কমপ্যাক্ট ডোমেইন ব্যবহার করে প্রশিক্ষিত আপনার সর্বশেষ পুনরাবৃত্তিটি খুঁজুন।

1. নির্বাচন করুন **রপ্তানি** উপরের বোতামটি।

1. নির্বাচন করুন **DockerFile**, তারপর আপনার এজ ডিভাইসের সঙ্গে মেলে এমন একটি সংস্করণ বেছে নিন:

    * আপনি যদি Linux কম্পিউটার, Windows কম্পিউটার বা ভার্চুয়াল মেশিনে IoT Edge চালান, তাহলে নির্বাচন করুন *Linux* সংস্করণটি।
    * আপনি যদি Raspberry Pi-তে IoT Edge চালান, তাহলে নির্বাচন করুন *ARM (Raspberry Pi 3)* সংস্করণটি।

    > 🎓 কনটেইনার পরিচালনার জন্য Docker সবচেয়ে জনপ্রিয় টুলগুলোর একটি, আর DockerFile হলো কনটেইনার সেট আপ করার নির্দেশাবলির একটি সমষ্টি।

1. নির্বাচন করুন **রপ্তানি** যাতে Custom Vision প্রাসঙ্গিক ফাইলগুলো তৈরি করে, তারপর **ডাউনলোড** সেগুলো একটি zip ফাইলে ডাউনলোড করতে।

1. ফাইলগুলো আপনার কম্পিউটারে সংরক্ষণ করুন, তারপর ফোল্ডারটি আনজিপ করুন।

## আপনার কনটেইনার স্থাপনের জন্য প্রস্তুত করুন

![কনটেইনার তৈরি করে একটি কনটেইনার রেজিস্ট্রিতে পাঠানো হয়, তারপর IoT Edge ব্যবহার করে কনটেইনার রেজিস্ট্রি থেকে এজ ডিভাইসে স্থাপন করা হয়](../../../../../translated_images/bn/container-edge-flow.c246050dd60ceefd.webp)

মডেলটি ডাউনলোড করার পর, সেটিকে একটি কনটেইনারে তৈরি করে কনটেইনার রেজিস্ট্রিতে পাঠাতে হবে—এটি একটি অনলাইন অবস্থান, যেখানে আপনি কনটেইনার সংরক্ষণ করতে পারেন। এরপর IoT Edge রেজিস্ট্রি থেকে কনটেইনারটি ডাউনলোড করে আপনার ডিভাইসে পাঠাতে পারে।

![Azure Container Registry-এর লোগো](../../../../../translated_images/bn/azure-container-registry-logo.09494206991d4b29.webp)

এই পাঠে আপনি যে কনটেইনার রেজিস্ট্রিটি ব্যবহার করবেন তা হলো Azure Container Registry। এটি বিনামূল্যের পরিষেবা নয়, তাই খরচ বাঁচাতে নিশ্চিত করুন যে আপনি [আপনার প্রজেক্ট পরিষ্কার করছেন](../../../clean-up.md) কাজ শেষ হলে।

> 💁 Azure Container Registry ব্যবহারের খরচ দেখতে পারেন [Azure Container Registry-এর মূল্য নির্ধারণ পৃষ্ঠায়](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### কাজ - Docker ইনস্টল করুন

ক্লাসিফায়ার তৈরি ও স্থাপন করতে, আপনাকে হয়তো ইনস্টল করতে হবে [Docker](https://www.docker.com/).

শুধু তখনই এটি করতে হবে, যদি আপনি IoT Edge ইনস্টল করা ডিভাইসটি ছাড়া অন্য কোনো ডিভাইস থেকে কনটেইনার তৈরি করার পরিকল্পনা করেন—IoT Edge ইনস্টল করার অংশ হিসেবেই আপনার জন্য Docker ইনস্টল করা হয়।

1. আপনি যদি IoT Edge ডিভাইস থেকে আলাদা কোনো ডিভাইসে Docker কনটেইনার তৈরি করেন, তাহলে Docker ইনস্টল করতে Docker-এর ইনস্টলেশন নির্দেশাবলি অনুসরণ করুন [Docker ইনস্টল পৃষ্ঠার](https://www.docker.com/products/docker-desktop) নির্দেশাবলি অনুসরণ করে Docker Desktop অথবা Docker engine ইনস্টল করুন। ইনস্টল করার পর নিশ্চিত করুন যে এটি চলছে।

### কাজ - একটি কনটেইনার রেজিস্ট্রি রিসোর্স তৈরি করুন

1. Azure Container Registry রিসোর্স তৈরি করতে আপনার টার্মিনাল বা কমান্ড প্রম্পট থেকে নিচের কমান্ডটি চালান:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    প্রতিস্থাপন করুন `<Container registry name>` আপনার কনটেইনার রেজিস্ট্রির জন্য একটি স্বতন্ত্র নাম দিয়ে, যাতে শুধু অক্ষর ও সংখ্যা থাকবে। নামটি ভিত্তি করুন `fruitqualitydetector`এর ওপর। এই নামটি কনটেইনার রেজিস্ট্রি অ্যাক্সেস করার URL-এর অংশ হবে, তাই এটি বিশ্বব্যাপী স্বতন্ত্র হতে হবে।

1. নিচের কমান্ডটি ব্যবহার করে Azure Container Registry-তে লগ ইন করুন:

    ```sh
    az acr login --name <Container registry name>
    ```

    প্রতিস্থাপন করুন `<Container registry name>` আপনার কনটেইনার রেজিস্ট্রির জন্য ব্যবহৃত নাম দিয়ে।

1. নিচের কমান্ডটি ব্যবহার করে কনটেইনার রেজিস্ট্রিকে অ্যাডমিন মোডে সেট করুন, যাতে আপনি একটি পাসওয়ার্ড তৈরি করতে পারেন:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    প্রতিস্থাপন করুন `<Container registry name>` আপনার কনটেইনার রেজিস্ট্রির জন্য ব্যবহৃত নাম দিয়ে।

1. নিচের কমান্ডটি ব্যবহার করে আপনার কনটেইনার রেজিস্ট্রির পাসওয়ার্ড তৈরি করুন:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    প্রতিস্থাপন করুন `<Container registry name>` আপনার কনটেইনার রেজিস্ট্রির জন্য ব্যবহৃত নাম দিয়ে।

    Take a copy of the value of `PASSWORD`, as you will need this later.

### কাজ - আপনার কনটেইনার তৈরি করুন

Custom Vision থেকে আপনি যা ডাউনলোড করেছেন তা হলো একটি DockerFile, যাতে কনটেইনারটি কীভাবে তৈরি করতে হবে তার নির্দেশাবলি রয়েছে। এর সঙ্গে আছে অ্যাপ্লিকেশন কোড, যা কনটেইনারের ভেতরে চালিত হয়ে আপনার কাস্টম ভিশন মডেলটি হোস্ট করবে এবং সেটিকে কল করার জন্য একটি REST API দেবে। Docker ব্যবহার করে DockerFile থেকে ট্যাগযুক্ত কনটেইনার তৈরি করে সেটিকে আপনার কনটেইনার রেজিস্ট্রিতে পাঠাতে পারেন।

> 🎓 কনটেইনারকে একটি ট্যাগ দেওয়া হয়, যা তার নাম ও সংস্করণ নির্ধারণ করে। কনটেইনার আপডেট করতে হলে একই ট্যাগ, তবে আরও নতুন সংস্করণ দিয়ে সেটি তৈরি করতে পারেন।

1. টার্মিনাল বা কমান্ড প্রম্পট খুলুন এবং Custom Vision থেকে ডাউনলোড করা আনজিপ করা মডেলটির ফোল্ডারে যান।

1. ইমেজটি তৈরি ও ট্যাগ করতে নিচের কমান্ডটি চালান:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    প্রতিস্থাপন করুন `<platform>` এই কনটেইনারটি যে প্ল্যাটফর্মে চলবে তা দিয়ে। আপনি যদি Raspberry Pi-তে IoT Edge চালান, তাহলে এটিকে সেট করুন `linux/armhf`, অন্যথায় এটিকে সেট করুন `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### কাজ - আপনার কনটেইনারটি কনটেইনার রেজিস্ট্রিতে পাঠান

1. আপনার কনটেইনারটি কনটেইনার রেজিস্ট্রিতে পাঠাতে নিচের কমান্ডটি ব্যবহার করুন:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    প্রতিস্থাপন করুন `<Container registry name>` আপনার কনটেইনার রেজিস্ট্রির জন্য ব্যবহৃত নাম দিয়ে।

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. পাঠানো হয়েছে কি না যাচাই করতে, নিচের কমান্ডটি ব্যবহার করে আপনার রেজিস্ট্রির কনটেইনারগুলোর তালিকা দেখতে পারেন:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    প্রতিস্থাপন করুন `<Container registry name>` আপনার কনটেইনার রেজিস্ট্রির জন্য ব্যবহৃত নাম দিয়ে।

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    আউটপুটে আপনার ক্লাসিফায়ারটি তালিকাভুক্ত দেখতে পাবেন।

## আপনার কনটেইনার স্থাপন করুন

এখন আপনার কনটেইনারটি IoT Edge ডিভাইসে স্থাপন করা যাবে। স্থাপনের জন্য আপনাকে একটি ডিপ্লয়মেন্ট ম্যানিফেস্ট নির্ধারণ করতে হবে—এটি একটি JSON ডকুমেন্ট, যাতে এজ ডিভাইসে স্থাপন করা হবে এমন মডিউলগুলোর তালিকা থাকে।

### কাজ - ডিপ্লয়মেন্ট ম্যানিফেস্ট তৈরি করুন

1. নামে একটি নতুন ফাইল তৈরি করুন `deployment.json` আপনার কম্পিউটারের কোনো একটি স্থানে।

1. এই ফাইলে নিচের বিষয়বস্তু যোগ করুন:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 এই ফাইলটি খুঁজে পাবেন [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) ফোল্ডারে।

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. আপনার ডিপ্লয়মেন্ট ম্যানিফেস্ট থাকা ফোল্ডার থেকে, নিচের কমান্ডটি চালান:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    প্রতিস্থাপন করুন `<hub_name>` আপনার IoT Hub-এর নাম দিয়ে।

    The image classifier module will be deployed to your edge device.

### কাজ - ক্লাসিফায়ার চলছে কি না যাচাই করুন

1. IoT Edge ডিভাইসে সংযোগ করুন:

    * IoT Edge চালাতে Raspberry Pi ব্যবহার করলে, টার্মিনাল থেকে ssh ব্যবহার করে অথবা VS Code-এ রিমোট SSH সেশনের মাধ্যমে সংযোগ করুন
    * Windows-এ Linux কনটেইনারে IoT Edge চালালে, অনুসরণ করুন [সফল কনফিগারেশন যাচাই করার নির্দেশিকার](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) ধাপগুলো, IoT Edge ডিভাইসে সংযোগ করতে।
    * ভার্চুয়াল মেশিনে IoT Edge চালালে, ব্যবহার করে মেশিনে SSH করতে পারেন `adminUsername` এবং `password` VM তৈরি করার সময় আপনি যা সেট করেছিলেন, সেটি ব্যবহার করে; পাশাপাশি IP ঠিকানা অথবা DNS নাম ব্যবহার করে:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        অথবা:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        অনুরোধ করা হলে আপনার পাসওয়ার্ড লিখুন

1. সংযুক্ত হয়ে গেলে, IoT Edge মডিউলগুলোর তালিকা পেতে নিচের কমান্ডটি চালান:

    ```sh
    iotedge list
    ```

    > 💁 এই কমান্ডটি চালাতে আপনাকে ব্যবহার করতে হতে পারে `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. নিচের কমান্ডটি ব্যবহার করে Image classifier মডিউলের লগ দেখুন:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 এই কমান্ডটি চালাতে আপনাকে ব্যবহার করতে হতে পারে `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### কাজ - ইমেজ ক্লাসিফায়ার পরীক্ষা করুন

1. IoT Edge এজেন্ট চালানো কম্পিউটারের IP ঠিকানা বা হোস্টনেম ব্যবহার করে ইমেজ ক্লাসিফায়ার পরীক্ষা করতে CURL ব্যবহার করতে পারেন। IP ঠিকানাটি খুঁজে বের করুন:

    * আপনি যদি IoT Edge যে মেশিনে চলছে, সেই একই মেশিনে থাকেন, তাহলে ব্যবহার করতে পারেন `localhost` হোস্টনেম হিসেবে।
    * VM ব্যবহার করলে, VM-এর IP ঠিকানা অথবা DNS নাম ব্যবহার করতে পারেন
    * অন্যথায়, IoT Edge চালানো মেশিনটির IP ঠিকানা সংগ্রহ করতে পারেন:
      * Windows 10-এ, অনুসরণ করুন [আপনার IP ঠিকানা খুঁজে বের করার নির্দেশিকা](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS-এ, অনুসরণ করুন [Mac-এ আপনার IP ঠিকানা কীভাবে খুঁজবেন সেই নির্দেশিকা](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux-এ, অনুসরণ করুন [Linux-এ আপনার IP ঠিকানা কীভাবে খুঁজবেন সেই নির্দেশিকার](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. ব্যক্তিগত IP ঠিকানা খুঁজে বের করার অংশটি

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    স্থানীয় ফাইল দিয়ে কনটেইনারটি পরীক্ষা করতে, নিচের curl কমান্ডটি চালান: `<IP address or name>` প্রতিস্থাপন করুন `<file_Name>` IoT Edge চালানো কম্পিউটারের IP ঠিকানা বা হোস্টনেম দিয়ে। প্রতিস্থাপন করুন

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > পরীক্ষার জন্য ব্যবহৃত ফাইলের নাম দিয়ে।

## 💁 এখানে prediction key দেওয়ার প্রয়োজন নেই, কারণ এটি Azure রিসোর্স ব্যবহার করছে না। এর পরিবর্তে, কোনো পাবলিক এন্ডপয়েন্ট ও API key-এর ওপর নির্ভর না করে, অভ্যন্তরীণ নিরাপত্তার চাহিদা অনুযায়ী অভ্যন্তরীণ নেটওয়ার্কে নিরাপত্তা কনফিগার করতে হবে।

আপনার IoT Edge ডিভাইস ব্যবহার করুন

### এখন আপনার Image Classifier একটি IoT Edge ডিভাইসে স্থাপন করা হয়েছে, তাই আপনি এটিকে আপনার IoT ডিভাইস থেকে ব্যবহার করতে পারবেন।

কাজ - আপনার IoT Edge ডিভাইস ব্যবহার করুন

* [প্রাসঙ্গিক নির্দেশিকাটি অনুসরণ করে IoT Edge ক্লাসিফায়ার দিয়ে ছবি শ্রেণিবদ্ধ করুন:](wio-terminal.md)
* [Arduino - Wio Terminal/একক-বোর্ড কম্পিউটার - Raspberry Pi](single-board-computer.md)

### ভার্চুয়াল IoT ডিভাইস

মডেল পুনঃপ্রশিক্ষণ **IoT Edge-এ ইমেজ ক্লাসিফায়ার চালানোর একটি অসুবিধা হলো, সেগুলো আপনার Custom Vision প্রজেক্টের সঙ্গে সংযুক্ত থাকে না। আপনি যদি Custom Vision-এর** ভবিষ্যদ্বাণী

ট্যাবটি দেখেন, তাহলে Edge-ভিত্তিক ক্লাসিফায়ার ব্যবহার করে শ্রেণিবদ্ধ করা ছবিগুলো দেখতে পাবেন না।

এটাই প্রত্যাশিত আচরণ—শ্রেণিবিন্যাসের জন্য ছবিগুলো ক্লাউডে পাঠানো হয় না, তাই সেগুলো ক্লাউডে উপলভ্য থাকবে না। IoT Edge ব্যবহারের একটি সুবিধা হলো গোপনীয়তা: ছবিগুলো আপনার নেটওয়ার্কের বাইরে যায় না। আরেকটি সুবিধা হলো অফলাইনে কাজ করতে পারা, তাই ডিভাইসে ইন্টারনেট সংযোগ না থাকলে ছবি আপলোড করার ওপর নির্ভর করতে হয় না। অসুবিধা হলো আপনার মডেল উন্নত করা—ইমেজ ক্লাসিফায়ার উন্নত ও পুনঃপ্রশিক্ষণ দিতে, ছবিগুলো এমনভাবে সংরক্ষণ করার আরেকটি পদ্ধতি আপনাকে তৈরি করতে হবে, যাতে সেগুলো ম্যানুয়ালি আবার শ্রেণিবদ্ধ করা যায়।

---

## ✅ ক্লাসিফায়ারকে পুনঃপ্রশিক্ষণ দিতে ছবিগুলো আপলোড করার উপায় নিয়ে ভাবুন।

🚀 চ্যালেঞ্জ

এজ ডিভাইসে AI মডেল চালানো ক্লাউডের তুলনায় দ্রুত হতে পারে—নেটওয়ার্কের পথ কম। তবে এটিও ধীর হতে পারে, কারণ মডেল চালানো হার্ডওয়্যার ক্লাউডের মতো শক্তিশালী নাও হতে পারে।

## কিছু সময় মেপে তুলনা করুন, আপনার এজ ডিভাইসে কল করা ক্লাউডে কল করার চেয়ে দ্রুত না ধীর। পার্থক্য থাকার বা না থাকার কারণগুলো ভাবুন। বিশেষায়িত হার্ডওয়্যার ব্যবহার করে এজে AI মডেল দ্রুত চালানোর উপায় সম্পর্কে খোঁজ করুন।

[লেকচার-পরবর্তী কুইজ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## লেকচার-পরবর্তী কুইজ

* পর্যালোচনা ও স্ব-অধ্যয়ন [কনটেইনার সম্পর্কে আরও পড়ুন](https://wikipedia.org/wiki/OS-level_virtualization)
* Wikipedia-এর OS-স্তরের ভার্চুয়ালাইজেশন পৃষ্ঠায় [এজ কম্পিউটিং সম্পর্কে আরও পড়ুন, বিশেষ করে 5G কীভাবে এজ কম্পিউটিং সম্প্রসারণে সহায়তা করতে পারে সে বিষয়ে](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* NetworkWorld-এর ‘এজ কম্পিউটিং কী এবং কেন এটি গুরুত্বপূর্ণ?’ নিবন্ধে [IoT Edge-এ AI পরিষেবা চালানো সম্পর্কে আরও জানুন](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Microsoft Channel9-এর Learn Live পর্বে, যেখানে Edge-এ আগে থেকে তৈরি AI পরিষেবায় Azure IoT Edge ব্যবহার করে ভাষা শনাক্ত করা শেখানো হয়েছে

[অ্যাসাইনমেন্ট](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->