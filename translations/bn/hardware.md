# হার্ডওয়্যার

IoT-তে **T** এর অর্থ **Things** এবং এটি এমন ডিভাইসকে বোঝায়, যেগুলো আমাদের চারপাশের জগতের সঙ্গে মিথস্ক্রিয়া করে। প্রতিটি প্রকল্প শিক্ষার্থী ও শখের বশে কাজ করা ব্যক্তিদের কাছে সহজলভ্য বাস্তব হার্ডওয়্যারের ওপর ভিত্তি করে তৈরি। ব্যক্তিগত পছন্দ, প্রোগ্রামিং ভাষা সম্পর্কে জ্ঞান বা পছন্দ, শেখার লক্ষ্য এবং প্রাপ্যতার ওপর নির্ভর করে ব্যবহারের জন্য আমাদের কাছে IoT হার্ডওয়্যারের দুটি বিকল্প রয়েছে। যাঁদের হার্ডওয়্যার নেই, অথবা কেনার সিদ্ধান্ত নেওয়ার আগে আরও জানতে চান, তাঁদের জন্য আমরা একটি ‘ভার্চুয়াল হার্ডওয়্যার’ সংস্করণও দিয়েছি।

> 💁 অ্যাসাইনমেন্টগুলো সম্পন্ন করতে আপনাকে কোনো IoT হার্ডওয়্যার কিনতে হবে না। ভার্চুয়াল IoT হার্ডওয়্যার ব্যবহার করেই আপনি সবকিছু করতে পারবেন।

বাস্তব হার্ডওয়্যারের বিকল্প দুটি হলো Arduino ও Raspberry Pi। প্রতিটি প্ল্যাটফর্মের নিজস্ব সুবিধা ও অসুবিধা রয়েছে, আর প্রাথমিক পাঠগুলোর একটিতে এগুলো সবই আলোচনা করা হয়েছে। আপনি যদি এখনও কোনো হার্ডওয়্যার প্ল্যাটফর্ম বেছে না নিয়ে থাকেন, তাহলে পর্যালোচনা করতে পারেন [প্রথম প্রকল্পের দ্বিতীয় পাঠটি](./1-getting-started/lessons/2-deeper-dive/README.md) কোন হার্ডওয়্যার প্ল্যাটফর্ম সম্পর্কে শিখতে আপনি সবচেয়ে বেশি আগ্রহী, তা ঠিক করতে।

পাঠ ও অ্যাসাইনমেন্টের জটিলতা কমানোর জন্য নির্দিষ্ট হার্ডওয়্যারটি বেছে নেওয়া হয়েছে। অন্য হার্ডওয়্যারও কাজ করতে পারে, তবে অতিরিক্ত হার্ডওয়্যার ছাড়া আপনার ডিভাইসে সব অ্যাসাইনমেন্ট চলবে—এ নিশ্চয়তা আমরা দিতে পারি না। উদাহরণস্বরূপ, অনেক Arduino ডিভাইসে WiFi নেই, যা ক্লাউডে সংযোগের জন্য প্রয়োজন—Wio Terminal বেছে নেওয়া হয়েছে, কারণ এতে WiFi অন্তর্নির্মিত রয়েছে।

মাটি বা টবের গাছ এবং ফল বা সবজির মতো কয়েকটি অ-প্রযুক্তিগত জিনিসও আপনার লাগবে।

## কিট কিনুন

![Seeed studios-এর লোগো](../../translated_images/bn/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios অত্যন্ত সদয়ভাবে সব হার্ডওয়্যার সহজে কেনার উপযোগী কিট হিসেবে উপলভ্য করেছে:

### Arduino - Wio Terminal

**[Seeed এবং Microsoft-এর সঙ্গে নতুনদের জন্য IoT - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal হার্ডওয়্যার কিট](../../translated_images/bn/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed এবং Microsoft-এর সঙ্গে নতুনদের জন্য IoT - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal হার্ডওয়্যার কিট](../../translated_images/bn/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino-এর সব ডিভাইস কোড C++-এ লেখা। সব অ্যাসাইনমেন্ট সম্পন্ন করতে আপনার যা যা লাগবে:

### Arduino হার্ডওয়্যার

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *ঐচ্ছিক* - USB-C কেবল অথবা USB-A থেকে USB-C অ্যাডাপ্টার। Wio Terminal-এ USB-C পোর্ট রয়েছে এবং এর সঙ্গে USB-C থেকে USB-A কেবল দেওয়া হয়। আপনার PC বা Mac-এ যদি শুধু USB-C পোর্ট থাকে, তাহলে আপনার একটি USB-C কেবল অথবা USB-A থেকে USB-C অ্যাডাপ্টার লাগবে।

### Arduino-নির্দিষ্ট সেন্সর ও অ্যাকচুয়েটর

এগুলো Wio Terminal Arduino ডিভাইস ব্যবহারের জন্য নির্দিষ্ট, এবং Raspberry Pi ব্যবহারের ক্ষেত্রে প্রযোজ্য নয়।

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ব্রেডবোর্ডের জাম্পার তার](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm জ্যাকযুক্ত হেডফোন বা অন্য স্পিকার, অথবা JST স্পিকার, যেমন:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB বা তার কম ধারণক্ষমতার microSD Card, এবং আপনার কম্পিউটারে বিল্ট-ইন SD কার্ড সংযোগকারী না থাকলে SD কার্ডটি কম্পিউটারে ব্যবহারের জন্য একটি সংযোগকারী। **দ্রষ্টব্য** - Wio Terminal সর্বোচ্চ 16GB-এর SD কার্ড সমর্থন করে; এর চেয়ে বেশি ধারণক্ষমতার কার্ড সমর্থন করে না।

## Raspberry Pi

Raspberry Pi-এর সব ডিভাইস কোড Python-এ লেখা। সব অ্যাসাইনমেন্ট সম্পন্ন করতে আপনার যা যা লাগবে:

### Raspberry Pi হার্ডওয়্যার

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B এবং তার পরের সংস্করণগুলো এই পাঠগুলোর অ্যাসাইনমেন্টে কাজ করার কথা। Pi-তে সরাসরি VS Code চালানোর পরিকল্পনা থাকলে, 2GB বা তার বেশি RAM-সহ Pi 4 প্রয়োজন। আপনি যদি দূর থেকে Pi ব্যবহার করেন, তাহলে Pi 2B বা তার পরের যেকোনো সংস্করণই কাজ করবে।
* microSD Card (microSD Card-সহ Raspberry Pi কিট পাওয়া যায়), এবং আপনার কম্পিউটারে বিল্ট-ইন SD কার্ড সংযোগকারী না থাকলে SD কার্ডটি কম্পিউটারে ব্যবহারের জন্য একটি সংযোগকারীও লাগবে।
* USB পাওয়ার সাপ্লাই (পাওয়ার সাপ্লাইসহ Raspberry Pi 4 কিট পাওয়া যায়)। Raspberry Pi 4 ব্যবহার করলে USB-C পাওয়ার সাপ্লাই লাগবে; আগের ডিভাইসগুলোর জন্য micro-USB পাওয়ার সাপ্লাই প্রয়োজন।

### Raspberry Pi-নির্দিষ্ট সেন্সর ও অ্যাকচুয়েটর

এগুলো Raspberry Pi ব্যবহারের জন্য নির্দিষ্ট, এবং Arduino ডিভাইস ব্যবহারের ক্ষেত্রে প্রযোজ্য নয়।

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* মাইক্রোফোন ও স্পিকার:

  নিচের যেকোনো একটি ব্যবহার করুন (অথবা সমতুল্য কিছু):
  * যেকোনো USB মাইক্রোফোনের সঙ্গে যেকোনো USB স্পিকার, অথবা 3.5mm জ্যাক কেবলযুক্ত স্পিকার; Raspberry Pi স্পিকারসহ কোনো মনিটর বা টিভির সঙ্গে সংযুক্ত থাকলে HDMI অডিও আউটপুটও ব্যবহার করতে পারেন
  * অন্তর্নির্মিত মাইক্রোফোনসহ যেকোনো USB হেডসেট
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) এর সঙ্গে
    * 3.5mm জ্যাকযুক্ত হেডফোন বা অন্য স্পিকার, অথবা JST স্পিকার, যেমন:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## সেন্সর ও অ্যাকচুয়েটর

প্রয়োজনীয় বেশিরভাগ সেন্সর ও অ্যাকচুয়েটর Arduino এবং Raspberry Pi—উভয় শেখার ধারাতেই ব্যবহৃত হয়:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove আর্দ্রতা ও তাপমাত্রা সেন্সর](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove ক্যাপাসিটিভ মাটির আর্দ্রতা সেন্সর](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove ফ্লাইট-অব-টাইম দূরত্ব সেন্সর](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## ঐচ্ছিক হার্ডওয়্যার

স্বয়ংক্রিয় জল দেওয়ার পাঠগুলো রিলে ব্যবহার করে কাজ করে। ঐচ্ছিকভাবে, নিচে তালিকাভুক্ত হার্ডওয়্যার ব্যবহার করে এই রিলের সঙ্গে USB-চালিত একটি পানির পাম্প সংযোগ করতে পারেন।

* [6V পানির পাম্প](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB টার্মিনাল](https://www.adafruit.com/product/3628)
* সিলিকন পাইপ
* লাল ও কালো তার
* ছোট সমতল-মাথার স্ক্রু ড্রাইভার

## ভার্চুয়াল হার্ডওয়্যার

ভার্চুয়াল হার্ডওয়্যার পদ্ধতিতে Python-এ বাস্তবায়িত সেন্সর ও অ্যাকচুয়েটরের সিমুলেটর দেওয়া হবে। আপনার কাছে কী হার্ডওয়্যার আছে তার ওপর নির্ভর করে, আপনি এটি আপনার স্বাভাবিক ডেভেলপমেন্ট ডিভাইসে—যেমন Mac বা PC-তে—চালাতে পারেন, অথবা Raspberry Pi-তে চালিয়ে শুধু আপনার কাছে নেই এমন হার্ডওয়্যার সিমুলেট করতে পারেন। উদাহরণস্বরূপ, আপনার কাছে Raspberry Pi ক্যামেরা থাকলেও Grove সেন্সর না থাকলে, আপনি Pi-তে ভার্চুয়াল ডিভাইস কোড চালিয়ে Grove সেন্সর সিমুলেট করতে পারবেন, আর বাস্তব ক্যামেরাটি ব্যবহার করতে পারবেন।

ভার্চুয়াল হার্ডওয়্যারে ব্যবহার করা হবে [CounterFit প্রকল্প](https://github.com/CounterFit-IoT/CounterFit).

এই পাঠগুলো সম্পন্ন করতে আপনার একটি ওয়েবক্যাম, মাইক্রোফোন এবং স্পিকার বা হেডফোনের মতো অডিও আউটপুট লাগবে। এগুলো ডিভাইসের অন্তর্নির্মিত বা বাহ্যিক হতে পারে, তবে আপনার অপারেটিং সিস্টেমের সঙ্গে কাজ করার জন্য কনফিগার করা থাকতে হবে এবং সব অ্যাপ্লিকেশন থেকে ব্যবহারের উপযোগী হতে হবে।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->