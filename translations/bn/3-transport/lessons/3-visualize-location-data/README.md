# অবস্থানের ডেটা দৃশ্যায়ন

![এই পাঠের একটি স্কেচনোট পর্যালোচনা](../../../../../translated_images/bn/lesson-13.a259db1485021be7.webp)

> স্কেচনোট: [Nitya Narasimhan](https://github.com/nitya)। বড় সংস্করণ দেখতে ছবিতে ক্লিক করুন।

এই ভিডিওতে IoT-এর সঙ্গে Azure Maps-এর পরিচিতি দেওয়া হয়েছে—এই পাঠে এই পরিষেবাটি নিয়ে আলোচনা করা হবে।

[![Azure Maps — Microsoft Azure-এর এন্টারপ্রাইজ লোকেশন প্ল্যাটফর্ম](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ভিডিওটি দেখতে ওপরের ছবিতে ক্লিক করুন

## পাঠ-পূর্ব কুইজ

[পাঠ-পূর্ব কুইজ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## ভূমিকা

গত পাঠে আপনি শিখেছেন কীভাবে সার্ভারবিহীন কোড ব্যবহার করে আপনার সেন্সর থেকে GPS ডেটা ক্লাউডে পাঠিয়ে একটি স্টোরেজ কন্টেইনারে সংরক্ষণ করতে হয়। এখন আপনি Azure মানচিত্রে সেই বিন্দুগুলো কীভাবে দৃশ্যায়ন করতে হয় তা জানবেন। আপনি শিখবেন কীভাবে একটি ওয়েব পেজে মানচিত্র তৈরি করতে হয়, GeoJSON ডেটা ফরম্যাট সম্পর্কে জানতে পারবেন এবং আপনার মানচিত্রে ধারণ করা সব GPS বিন্দু চিহ্নিত করতে এটি ব্যবহার করবেন।

এই পাঠে আমরা আলোচনা করব:

* [ডেটা দৃশ্যায়ন কী](#what-is-data-visualization)
* [মানচিত্র পরিষেবা](#map-services)
* [একটি Azure Maps রিসোর্স তৈরি করা](#create-an-azure-maps-resource)
* [ওয়েব পেজে মানচিত্র দেখানো](#show-a-map-on-a-web-page)
* [GeoJSON ফরম্যাট](#the-geojson-format)
* [GeoJSON ব্যবহার করে মানচিত্রে GPS ডেটা চিহ্নিত করা](#plot-gps-data-on-a-map-using-geojson)

> 💁 এই পাঠে অল্প পরিমাণ HTML ও JavaScript ব্যবহার করা হবে। HTML ও JavaScript ব্যবহার করে ওয়েব ডেভেলপমেন্ট সম্পর্কে আরও জানতে চাইলে দেখুন [নতুনদের জন্য ওয়েব ডেভেলপমেন্ট](https://github.com/microsoft/Web-Dev-For-Beginners).

## ডেটা দৃশ্যায়ন কী

নাম থেকেই বোঝা যায়, ডেটা দৃশ্যায়ন হলো এমনভাবে ডেটাকে দৃশ্যমান করা, যাতে মানুষের পক্ষে তা বোঝা সহজ হয়। এটি সাধারণত চার্ট ও গ্রাফের সঙ্গে সম্পর্কিত, তবে মানুষকে ডেটা আরও ভালোভাবে বুঝতে এবং সিদ্ধান্ত নিতে সাহায্য করার জন্য ডেটাকে ছবির মাধ্যমে উপস্থাপন করার যেকোনো পদ্ধতিই এর অন্তর্ভুক্ত।

একটি সহজ উদাহরণ নেওয়া যাক—ফার্ম প্রকল্পে আপনি মাটির আর্দ্রতার পরিমাপ সংগ্রহ করেছিলেন। ১ জুন ২০২১ তারিখে প্রতি ঘণ্টায় সংগৃহীত মাটির আর্দ্রতার ডেটার একটি টেবিল দেখতে এমন হতে পারে:

| তারিখ             | পরিমাপ |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

মানুষের পক্ষে এই ডেটা বোঝা কঠিন হতে পারে। অর্থহীন সংখ্যার একটি দেয়াল যেন। ডেটাকে দৃশ্যায়িত করার প্রথম ধাপ হিসেবে এটি একটি রেখাচিত্রে দেখানো যেতে পারে:

![ওপরের ডেটার একটি রেখাচিত্র](../../../../../translated_images/bn/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

মাটির আর্দ্রতার পরিমাপ ৪৫০ হলে স্বয়ংক্রিয় পানি দেওয়ার ব্যবস্থা কখন চালু হয়েছিল তা নির্দেশ করে একটি রেখা যোগ করে এটিকে আরও উন্নত করা যায়:

![৪৫০-এ একটি রেখাসহ মাটির আর্দ্রতার রেখাচিত্র](../../../../../translated_images/bn/chart-soil-moisture-relay.fbb391236d34a64d.webp)

এই চার্টটি দ্রুতই দেখায় মাটির আর্দ্রতার মাত্রা কত ছিল এবং কোন কোন সময়ে পানি দেওয়ার ব্যবস্থা চালু হয়েছিল।

ডেটা দৃশ্যায়নের একমাত্র উপায় চার্ট নয়। আবহাওয়া পর্যবেক্ষণকারী IoT ডিভাইসে এমন ওয়েব অ্যাপ বা মোবাইল অ্যাপ থাকতে পারে, যেগুলো আবহাওয়ার অবস্থা বোঝাতে প্রতীক ব্যবহার করে—যেমন মেঘলা দিনের জন্য মেঘের প্রতীক, বৃষ্টির দিনের জন্য বৃষ্টির মেঘ ইত্যাদি। ডেটা দৃশ্যায়নের অসংখ্য উপায় রয়েছে—কিছু গুরুগম্ভীর, কিছু মজার।

✅ আপনি ডেটা কী কীভাবে দৃশ্যায়িত হতে দেখেছেন তা ভেবে দেখুন। কোন পদ্ধতিগুলো সবচেয়ে স্পষ্ট ছিল এবং দ্রুত সিদ্ধান্ত নিতে সাহায্য করেছে?

সেরা দৃশ্যায়ন মানুষকে দ্রুত সিদ্ধান্ত নিতে সাহায্য করে। উদাহরণস্বরূপ, শিল্পকারখানার যন্ত্রপাতির নানা রকম পরিমাপ দেখানো গেজের সারি বোঝা কঠিন; কিন্তু কোনো সমস্যা হলে লাল আলো ঝলকালে মানুষ সহজেই সিদ্ধান্ত নিতে পারে। কখনো কখনো সেরা দৃশ্যায়ন হলো ঝলকানো আলো!

GPS ডেটা নিয়ে কাজ করার সময়, মানচিত্রে ডেটা চিহ্নিত করাই হতে পারে সবচেয়ে স্পষ্ট দৃশ্যায়ন। উদাহরণস্বরূপ, ডেলিভারি ট্রাক দেখানো মানচিত্র প্রক্রিয়াকরণ কেন্দ্রের কর্মীদের ট্রাক কখন পৌঁছাবে তা বুঝতে সাহায্য করতে পারে। মানচিত্রে ট্রাকের বর্তমান অবস্থানের ছবি দেখানোর পাশাপাশি ট্রাকে কী আছে তার ধারণাও দেওয়া হলে, কেন্দ্রের কর্মীরা সেই অনুযায়ী পরিকল্পনা করতে পারবেন—কাছাকাছি কোনো রেফ্রিজারেটেড ট্রাক দেখলে তারা ফ্রিজে জায়গা প্রস্তুত রাখতে পারবেন।

## মানচিত্র পরিষেবা

মানচিত্র নিয়ে কাজ করা একটি আকর্ষণীয় কাজ, আর বেছে নেওয়ার মতো অনেক পরিষেবা রয়েছে—যেমন Bing Maps, Leaflet, Open Street Maps এবং Google Maps। এই পাঠে আপনি জানবেন [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) এবং এটি কীভাবে আপনার GPS ডেটা দেখাতে পারে।

![Azure Maps-এর লোগো](../../../../../translated_images/bn/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps হলো “ভৌগোলিক প্রেক্ষাপটসহ ওয়েব ও মোবাইল অ্যাপ্লিকেশন সরবরাহ করতে হালনাগাদ মানচিত্রের ডেটা ব্যবহারকারী ভূস্থানিক পরিষেবা ও SDK-এর একটি সংগ্রহ।” ডেভেলপারদের এমন সুন্দর, ইন্টারঅ্যাকটিভ মানচিত্র তৈরির সরঞ্জাম দেওয়া হয়, যা প্রস্তাবিত ট্রাফিক রুট দেখানো, যানজটের ঘটনা সম্পর্কে তথ্য দেওয়া, ভবনের ভেতরে নেভিগেশন, অনুসন্ধানের সুবিধা, উচ্চতার তথ্য, আবহাওয়া পরিষেবা এবং আরও অনেক কাজ করতে পারে।

✅ কয়েকটি [মানচিত্র কোডের নমুনা](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

আপনি মানচিত্রকে ফাঁকা ক্যানভাস, টাইল, স্যাটেলাইট ছবি, রাস্তা যুক্ত স্যাটেলাইট ছবি, বিভিন্ন ধরনের গ্রেস্কেল মানচিত্র, উচ্চতা দেখানোর জন্য ছায়াযুক্ত ত্রাণচিত্র, রাতের দৃশ্যের মানচিত্র এবং উচ্চ কনট্রাস্টের মানচিত্র হিসেবে দেখাতে পারেন। মানচিত্রকে [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)-এর সঙ্গে যুক্ত করে এতে রিয়েল-টাইম আপডেট পেতে পারেন। চিমটি দিয়ে জুম, টেনে সরানো এবং ক্লিকের মতো ইভেন্টে মানচিত্রকে সাড়া দেওয়ার জন্য বিভিন্ন নিয়ন্ত্রণ চালু করে এর আচরণ ও চেহারা নিয়ন্ত্রণ করতে পারেন। মানচিত্রের চেহারা নিয়ন্ত্রণ করতে বুদবুদ, রেখা, বহুভুজ, হিট ম্যাপ এবং আরও অনেক কিছু অন্তর্ভুক্ত করা লেয়ার যোগ করতে পারেন। কোন ধরনের মানচিত্র ব্যবহার করবেন তা আপনার SDK নির্বাচনের ওপর নির্ভর করে।

আপনি Azure Maps API ব্যবহার করতে পারেন এর [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)ব্যবহার করে, এর [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ব্যবহার করে, অথবা মোবাইল অ্যাপ তৈরি করলে এর [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

এই পাঠে আপনি ওয়েব SDK ব্যবহার করে একটি মানচিত্র আঁকবেন এবং আপনার সেন্সরের GPS অবস্থানের পথ দেখাবেন।

## একটি Azure Maps রিসোর্স তৈরি করা

আপনার প্রথম ধাপ হলো একটি Azure Maps অ্যাকাউন্ট তৈরি করা।

### কাজ — একটি Azure Maps রিসোর্স তৈরি করুন

1. আপনার `gps-sensor` রিসোর্স গ্রুপে একটি Azure Maps রিসোর্স তৈরি করতে Terminal বা Command Prompt থেকে নিচের কমান্ডটি চালান:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    এটি নামে একটি Azure Maps রিসোর্স তৈরি করবে `gps-sensor`। এখানে ব্যবহৃত টিয়ারটি হলো `S1`—এটি একটি অর্থপ্রদত্ত টিয়ার, যাতে নানা ধরনের সুবিধা রয়েছে, তবে বিনামূল্যে ব্যবহারের জন্য যথেষ্ট সংখ্যক কলও অন্তর্ভুক্ত আছে।

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. মানচিত্র রিসোর্সের জন্য আপনার একটি API কী লাগবে। এই কী পেতে নিচের কমান্ডটি ব্যবহার করুন:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    এর `PrimaryKey` মানটির একটি কপি সংরক্ষণ করুন।

## ওয়েব পেজে মানচিত্র দেখানো

এখন পরবর্তী ধাপ হলো আপনার মানচিত্রটি একটি ওয়েব পেজে দেখানো। আমরা আপনার ছোট ওয়েব অ্যাপের জন্য শুধু একটি `html` ফাইল ব্যবহার করব; মনে রাখবেন, উৎপাদন বা দলগত পরিবেশে আপনার ওয়েব অ্যাপে সম্ভবত আরও অনেক উপাদান থাকবে!

### কাজ — ওয়েব পেজে মানচিত্র দেখান

1. আপনার স্থানীয় কম্পিউটারের কোনো ফোল্ডারে index.html নামে একটি ফাইল তৈরি করুন। মানচিত্র ধারণের জন্য HTML মার্কআপ যোগ করুন:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    মানচিত্রটি লোড হবে `myMap` `div`-এ। কয়েকটি স্টাইলের সাহায্যে এটি পেজের পুরো প্রস্থ ও উচ্চতা জুড়ে থাকবে।

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. শুরুর `<head>` ট্যাগের পরে, মানচিত্রের প্রদর্শন নিয়ন্ত্রণ করতে একটি বহিঃস্থ স্টাইলশিট এবং এর আচরণ নিয়ন্ত্রণ করতে Web SDK থেকে একটি বহিঃস্থ স্ক্রিপ্ট যোগ করুন:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    এই স্টাইলশিটে মানচিত্রের চেহারা কেমন হবে তার সেটিংস রয়েছে, আর স্ক্রিপ্ট ফাইলে মানচিত্র লোড করার কোড রয়েছে। এই কোড যোগ করা C++ হেডার ফাইল অন্তর্ভুক্ত করা বা Python মডিউল ইম্পোর্ট করার মতোই।

1. সেই স্ক্রিপ্টের নিচে, মানচিত্র চালু করার জন্য একটি স্ক্রিপ্ট ব্লক যোগ করুন।

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    প্রতিস্থাপন করুন `<subscription_key>` আপনার Azure Maps অ্যাকাউন্টের API কী দিয়ে।

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/bn/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 স্থানীয়ভাবে ওয়েব অ্যাপ নিয়ে কাজ করার আরও ভালো উপায় হলো [http-server](https://www.npmjs.com/package/http-server)ইনস্টল করা। এটি ব্যবহার করার আগে আপনার [node.js](https://nodejs.org/) এবং [npm](https://www.npmjs.com/) ইনস্টল করা থাকতে হবে। এই সরঞ্জামগুলো ইনস্টল হয়ে গেলে, আপনি আপনার `index.html` ফাইলের অবস্থানে যেতে পারেন এবং টাইপ করতে পারেন `http-server`। ওয়েব অ্যাপটি একটি স্থানীয় ওয়েব সার্ভারে খুলবে [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ফরম্যাট

এখন আপনার ওয়েব অ্যাপ প্রস্তুত এবং তাতে মানচিত্র দেখা যাচ্ছে। এবার আপনাকে আপনার স্টোরেজ অ্যাকাউন্ট থেকে GPS ডেটা বের করে মানচিত্রের ওপর মার্কারের একটি লেয়ারে দেখাতে হবে। তা করার আগে, দেখে নেওয়া যাক [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ফরম্যাট, যা Azure Maps-এর জন্য প্রয়োজন।

[GeoJSON](https://geojson.org/) একটি উন্মুক্ত মান JSON স্পেসিফিকেশন, যার বিশেষ বিন্যাস ভৌগোলিক-নির্দিষ্ট ডেটা সামলানোর জন্য তৈরি করা হয়েছে। নমুনা ডেটা পরীক্ষা করে আপনি এটি সম্পর্কে জানতে পারেন [geojson.io](https://geojson.io)—GeoJSON ফাইল ডিবাগ করার জন্য এটিও একটি উপযোগী টুল।

নমুনা GeoJSON ডেটা দেখতে এমন:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

বিশেষভাবে লক্ষণীয় হলো, ডেটা যেভাবে নেস্ট করা হয়েছে `Feature` -এর ভেতরে একটি `FeatureCollection`হিসেবে। সেই অবজেক্টের ভেতরে পাওয়া যায় `geometry` এর সঙ্গে `coordinates` যা অক্ষাংশ ও দ্রাঘিমাংশ নির্দেশ করে।

✅ আপনার geoJSON তৈরি করার সময়, অবজেক্টে `latitude` এবং `longitude` -এর ক্রমের দিকে খেয়াল রাখুন, নইলে আপনার বিন্দুগুলো সঠিক স্থানে দেখাবে না! GeoJSON-এ বিন্দুর জন্য ডেটা এই ক্রমে থাকা আবশ্যক `lon,lat` এর বদলে `lat,lon`.

`Geometry` বিভিন্ন ধরনের হতে পারে, যেমন একটি একক বিন্দু বা বহুভুজ। এই উদাহরণে এটি দুটি স্থানাঙ্ক—দ্রাঘিমাংশ ও অক্ষাংশ—নির্দেশ করা একটি বিন্দু।

✅ Azure Maps স্ট্যান্ডার্ড GeoJSON-এর পাশাপাশি কিছু [উন্নত বৈশিষ্ট্য](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) সমর্থন করে, যার মধ্যে বৃত্ত ও অন্যান্য জ্যামিতিক আকৃতি আঁকার সুবিধাও রয়েছে।

## GeoJSON ব্যবহার করে মানচিত্রে GPS ডেটা চিহ্নিত করা

এখন আপনি আগের পাঠে তৈরি করা স্টোরেজ থেকে ডেটা ব্যবহার করতে প্রস্তুত। মনে করিয়ে দিই, ডেটা ব্লব স্টোরেজে একাধিক ফাইল হিসেবে সংরক্ষিত আছে, তাই ফাইলগুলো পুনরুদ্ধার করে পার্স করতে হবে, যেন Azure Maps ডেটা ব্যবহার করতে পারে।

### কাজ — ওয়েব পেজ থেকে ব্যবহারের জন্য স্টোরেজ কনফিগার করুন

আপনি যদি ডেটা আনতে আপনার স্টোরেজে অনুরোধ পাঠান, তাহলে ব্রাউজারের কনসোলে ত্রুটি দেখে অবাক হতে পারেন। এর কারণ হলো, এর জন্য আপনাকে অনুমতি সেট করতে হবে [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) এই স্টোরেজে, যাতে বাহ্যিক ওয়েব অ্যাপগুলো এর ডেটা পড়তে পারে।

> 🎓 CORS-এর পূর্ণরূপ হলো "Cross-Origin Resource Sharing"। নিরাপত্তার কারণে সাধারণত Azure-এ এটি স্পষ্টভাবে সেট করতে হয়। এটি আপনার ডেটা অ্যাক্সেস করার জন্য অনাকাঙ্ক্ষিত সাইটগুলোকে বাধা দেয়।

1. CORS সক্রিয় করতে নিচের কমান্ডটি চালান:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    প্রতিস্থাপন করুন `<storage_name>` আপনার স্টোরেজ অ্যাকাউন্টের নাম দিয়ে। প্রতিস্থাপন করুন `<key1>` আপনার স্টোরেজ অ্যাকাউন্টের অ্যাকাউন্ট কী দিয়ে।

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### কাজ - স্টোরেজ থেকে GPS ডেটা লোড করুন

1. সম্পূর্ণ বিষয়বস্তু প্রতিস্থাপন করুন `init` ফাংশনটির নিচের কোড দিয়ে:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    প্রতিস্থাপন করুন `<storage_name>` আপনার স্টোরেজ অ্যাকাউন্টের নাম দিয়ে। প্রতিস্থাপন করুন `<subscription_key>` আপনার Azure Maps অ্যাকাউন্টের API কী দিয়ে।

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. যোগ করুন `loadJSON` ফাংশনটি আপনার স্ক্রিপ্ট ব্লকে, `init` ফাংশনের নিচে:

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    এই ফাংশনটি JSON ডেটা বিশ্লেষণ করতে এবং সেটিকে geoJSON হিসেবে পঠনযোগ্য দ্রাঘিমা ও অক্ষাংশের স্থানাঙ্কে রূপান্তর করতে fetch রুটিন দ্বারা কল করা হয়।
    বিশ্লেষণ করার পর, ডেটা geoJSON-এর অংশ হিসেবে সেট করা হয় `Feature`. মানচিত্রটি চালু হবে এবং আপনার ডেটা যে পথটি দেখাচ্ছে তার চারপাশে ছোট ছোট বুদবুদ দেখা যাবে:

1. আপনার ব্রাউজারে HTML পৃষ্ঠাটি লোড করুন। এটি প্রথমে মানচিত্রটি লোড করবে, তারপর স্টোরেজ থেকে সমস্ত GPS ডেটা লোড করে মানচিত্রে দেখাবে।

    ![সিয়াটলের কাছে সেন্ট এডওয়ার্ড স্টেট পার্কের একটি মানচিত্র, যেখানে পার্কের সীমানা ঘেঁষে একটি পথ দেখানো বৃত্ত রয়েছে](../../../../../translated_images/bn/map-path.896832e72dc696ff.webp)

> 💁 এই কোডটি আপনি খুঁজে পাবেন [কোড](../../../../../3-transport/lessons/3-visualize-location-data/code) ফোল্ডারে।

---

## 🚀 চ্যালেঞ্জ

মানচিত্রে মার্কার হিসেবে স্থির ডেটা দেখাতে পারা বেশ ভালো। টাইমস্ট্যাম্পযুক্ত json ফাইল ব্যবহার করে অ্যানিমেশন যোগ করতে এবং সময়ের সঙ্গে মার্কারগুলোর পথ দেখাতে এই ওয়েব অ্যাপটি উন্নত করতে পারবেন? এখানে রয়েছে [কয়েকটি উদাহরণ](https://azuremapscodesamples.azurewebsites.net/) মানচিত্রে অ্যানিমেশন ব্যবহারের।

## লেকচার-পরবর্তী কুইজ

[লেকচার-পরবর্তী কুইজ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## পুনরালোচনা ও স্ব-অধ্যয়ন

IoT ডিভাইস নিয়ে কাজ করার ক্ষেত্রে Azure Maps বিশেষভাবে উপযোগী।

* এর কয়েকটি ব্যবহার সম্পর্কে জানুন [Microsoft docs-এ Azure Maps-এর ডকুমেন্টেশন](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* মানচিত্র তৈরি ও ওয়েপয়েন্ট সম্পর্কে আপনার জ্ঞান আরও গভীর করুন [Microsoft Learn-এ Azure Maps দিয়ে আপনার প্রথম রুট-খোঁজার অ্যাপ তৈরি করুন—স্বনির্দেশিত শেখার মডিউল](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## অ্যাসাইনমেন্ট

[আপনার অ্যাপ ডেপ্লয় করুন](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->