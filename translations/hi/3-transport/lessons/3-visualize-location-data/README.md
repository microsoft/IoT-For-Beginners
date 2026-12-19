# स्थान डेटा को दृश्य रूप में दिखाएँ

![इस पाठ का स्केच-नोट अवलोकन](../../../../../translated_images/hi/lesson-13.a259db1485021be7.webp)

> स्केच-नोट द्वारा [Nitya Narasimhan](https://github.com/nitya)। बड़े संस्करण के लिए छवि पर क्लिक करें।

यह वीडियो Azure Maps with IoT का अवलोकन देता है—यह एक ऐसी सेवा है जिसके बारे में इस पाठ में बताया जाएगा।

[![Azure Maps - Microsoft Azure का एंटरप्राइज़ लोकेशन प्लेटफ़ॉर्म](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 वीडियो देखने के लिए ऊपर दी गई छवि पर क्लिक करें

## पाठ-पूर्व प्रश्नोत्तरी

[पाठ-पूर्व प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## परिचय

पिछले पाठ में आपने सीखा था कि अपने सेंसर से GPS डेटा लेकर उसे सर्वरलेस कोड की मदद से क्लाउड के स्टोरेज कंटेनर में कैसे सहेजना है। अब आप जानेंगे कि Azure मानचित्र पर उन बिंदुओं को दृश्य रूप में कैसे दिखाया जाता है। आप वेब पेज पर मानचित्र बनाना, GeoJSON डेटा फ़ॉर्मैट के बारे में और अपने मानचित्र पर रिकॉर्ड किए गए सभी GPS बिंदुओं को प्लॉट करने के लिए इसका उपयोग करना सीखेंगे।

इस पाठ में हम इन विषयों को शामिल करेंगे:

* [डेटा विज़ुअलाइज़ेशन क्या है](#what-is-data-visualization)
* [मानचित्र सेवाएँ](#map-services)
* [Azure Maps संसाधन बनाएँ](#create-an-azure-maps-resource)
* [वेब पेज पर मानचित्र दिखाएँ](#show-a-map-on-a-web-page)
* [GeoJSON फ़ॉर्मैट](#the-geojson-format)
* [GeoJSON का उपयोग करके मानचित्र पर GPS डेटा प्लॉट करें](#plot-gps-data-on-a-map-using-geojson)

> 💁 इस पाठ में थोड़ी-सी HTML और JavaScript शामिल होगी। यदि आप HTML और JavaScript का उपयोग करके वेब डेवलपमेंट के बारे में और जानना चाहते हैं, तो देखें [शुरुआती लोगों के लिए वेब डेवलपमेंट](https://github.com/microsoft/Web-Dev-For-Beginners).

## डेटा विज़ुअलाइज़ेशन क्या है

नाम से स्पष्ट है कि डेटा विज़ुअलाइज़ेशन का अर्थ डेटा को इस तरह दृश्य रूप में दिखाना है कि लोगों के लिए उसे समझना आसान हो जाए। आमतौर पर इसका संबंध चार्ट और ग्राफ़ से होता है, लेकिन डेटा को चित्रात्मक रूप से प्रस्तुत करने का कोई भी तरीका इसमें आता है, जो लोगों को डेटा बेहतर ढंग से समझने और निर्णय लेने में मदद करे।

एक सरल उदाहरण लें—फ़ार्म प्रोजेक्ट में आपने मिट्टी की नमी के माप रिकॉर्ड किए थे। 1 जून 2021 को हर घंटे रिकॉर्ड किए गए मिट्टी की नमी के डेटा की तालिका कुछ इस तरह दिख सकती है:

| दिनांक             | रीडिंग |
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

एक इंसान के लिए इस डेटा को समझना कठिन हो सकता है। यह बिना किसी अर्थ के संख्याओं की एक लंबी सूची है। इस डेटा को दृश्य रूप में दिखाने का पहला कदम यह है कि इसे एक रेखा-चार्ट पर प्लॉट किया जाए:

![ऊपर दिए गए डेटा का रेखा-चार्ट](../../../../../translated_images/hi/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

इसे और बेहतर बनाने के लिए एक रेखा जोड़कर यह दिखाया जा सकता है कि मिट्टी की नमी की रीडिंग 450 होने पर स्वचालित सिंचाई प्रणाली कब चालू हुई:

![मिट्टी की नमी का रेखा-चार्ट, जिसमें 450 पर एक रेखा है](../../../../../translated_images/hi/chart-soil-moisture-relay.fbb391236d34a64d.webp)

यह चार्ट तुरंत दिखाता है कि मिट्टी की नमी का स्तर क्या था और किन बिंदुओं पर सिंचाई प्रणाली चालू हुई।

डेटा को दृश्य रूप में दिखाने का एकमात्र साधन चार्ट नहीं हैं। मौसम पर नज़र रखने वाले IoT उपकरणों के वेब ऐप या मोबाइल ऐप मौसम की स्थितियों को प्रतीकों से दिखा सकते हैं, जैसे बादल वाले दिनों के लिए बादल का चिह्न, बारिश वाले दिनों के लिए वर्षा-बादल और इसी तरह अन्य स्थितियों के लिए। डेटा को दृश्य रूप में दिखाने के बहुत-से तरीके हैं—कुछ गंभीर, तो कुछ मनोरंजक।

✅ सोचें कि आपने डेटा को किन तरीकों से दृश्य रूप में देखा है। कौन-से तरीके सबसे स्पष्ट थे और उनसे आप सबसे तेज़ी से निर्णय ले पाए?

सबसे अच्छे विज़ुअलाइज़ेशन लोगों को तेज़ी से निर्णय लेने में मदद करते हैं। उदाहरण के लिए, औद्योगिक मशीनरी की हर तरह की रीडिंग दिखाने वाले गेजों की पूरी दीवार को समझना कठिन है, लेकिन कुछ गड़बड़ होने पर चमकती लाल बत्ती किसी व्यक्ति को निर्णय लेने में मदद करती है। कभी-कभी सबसे अच्छा विज़ुअलाइज़ेशन एक चमकती बत्ती होता है!

GPS डेटा के साथ काम करते समय, डेटा को मानचित्र पर प्लॉट करना सबसे स्पष्ट विज़ुअलाइज़ेशन हो सकता है। उदाहरण के लिए, डिलीवरी ट्रकों को दिखाने वाला मानचित्र किसी प्रसंस्करण संयंत्र के कर्मचारियों को यह देखने में मदद कर सकता है कि ट्रक कब पहुँचेंगे। यदि इस मानचित्र में ट्रकों की मौजूदा जगह पर केवल उनकी तस्वीरें ही नहीं, बल्कि ट्रक में रखी चीज़ों का भी संकेत हो, तो संयंत्र के कर्मचारी उसी के अनुसार योजना बना सकते हैं—यदि उन्हें पास में कोई रेफ़्रिजरेटेड ट्रक दिखे, तो वे फ़्रिज में जगह तैयार करना जान जाएँगे।

## मानचित्र सेवाएँ

मानचित्रों के साथ काम करना दिलचस्प है, और चुनने के लिए कई विकल्प हैं, जैसे Bing Maps, Leaflet, Open Street Maps और Google Maps। इस पाठ में आप जानेंगे [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) और यह कि वे आपका GPS डेटा कैसे दिखा सकते हैं।

![Azure Maps का लोगो](../../../../../translated_images/hi/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps “भू-स्थानिक सेवाओं और SDK का एक संग्रह है, जो वेब और मोबाइल ऐप्लिकेशन को भौगोलिक संदर्भ देने के लिए नवीनतम मैपिंग डेटा का उपयोग करता है।” डेवलपर को सुंदर, इंटरैक्टिव मानचित्र बनाने के लिए टूल दिए जाते हैं, जो सुझाए गए ट्रैफ़िक मार्ग दिखाने, ट्रैफ़िक घटनाओं की जानकारी देने, इनडोर नेविगेशन, खोज सुविधाएँ, ऊँचाई की जानकारी, मौसम सेवाएँ और अन्य काम कर सकते हैं।

✅ इनमें से कुछ आज़माएँ [मैपिंग कोड के नमूने](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

आप मानचित्रों को खाली कैनवस, टाइलों, उपग्रह चित्रों, सड़कों की परत वाले उपग्रह चित्रों, विभिन्न प्रकार के ग्रेस्केल मानचित्रों, ऊँचाई दिखाने वाले छायांकित भू-आकृति मानचित्रों, रात्रि-दृश्य मानचित्रों और उच्च-कंट्रास्ट मानचित्र के रूप में दिखा सकते हैं। आप मानचित्रों को इनके साथ एकीकृत करके उन पर रीयल-टाइम अपडेट प्राप्त कर सकते हैं [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)। आप मानचित्र को पिंच, ड्रैग और क्लिक जैसी घटनाओं पर प्रतिक्रिया देने के लिए विभिन्न नियंत्रण सक्षम करके उसके व्यवहार और रूप को नियंत्रित कर सकते हैं। मानचित्र का रूप नियंत्रित करने के लिए आप बबल, रेखाएँ, बहुभुज, हीट मैप और अन्य चीज़ों वाली परतें जोड़ सकते हैं। आप किस प्रकार का मानचित्र लागू करते हैं, यह आपके SDK के चुनाव पर निर्भर करता है।

आप Azure Maps API का उपयोग इसकी [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)से, इसके [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)से, या यदि आप मोबाइल ऐप बना रहे हैं, तो इसके [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

से कर सकते हैं।

## Azure Maps संसाधन बनाएँ

आपका पहला कदम Azure Maps खाता बनाना है।

### कार्य — Azure Maps संसाधन बनाएँ

1. अपने टर्मिनल या कमांड प्रॉम्प्ट से निम्न कमांड चलाकर अपने `gps-sensor` संसाधन समूह में Azure Maps संसाधन बनाएँ:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    इससे Azure Maps का एक संसाधन बनेगा, जिसका नाम होगा `gps-sensor`। इसमें इस्तेमाल किया गया टियर `S1`है, जो एक सशुल्क टियर है। इसमें कई सुविधाएँ शामिल हैं और पर्याप्त संख्या में कॉल मुफ़्त मिलती हैं।

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. आपको मानचित्र संसाधन के लिए API कुंजी की आवश्यकता होगी। यह कुंजी पाने के लिए निम्न कमांड का उपयोग करें:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    इसकी `PrimaryKey` वैल्यू की एक प्रति सहेजें।

## वेब पेज पर मानचित्र दिखाएँ

अब अगला कदम वेब पेज पर अपना मानचित्र दिखाना है। हम आपके छोटे वेब ऐप के लिए केवल एक `html` फ़ाइल का उपयोग करेंगे; ध्यान रखें कि प्रोडक्शन या टीम परिवेश में आपके वेब ऐप के कई अन्य हिस्से भी हो सकते हैं!

### कार्य — वेब पेज पर मानचित्र दिखाएँ

1. अपने स्थानीय कंप्यूटर पर किसी फ़ोल्डर में index.html नाम की फ़ाइल बनाएँ। मानचित्र रखने के लिए HTML मार्कअप जोड़ें:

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

    मानचित्र इसमें लोड होगा `myMap` `div`। कुछ शैलियाँ इसे पेज की पूरी चौड़ाई और ऊँचाई में फैलने देती हैं।

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. शुरुआती `<head>` टैग के नीचे, मानचित्र के प्रदर्शन को नियंत्रित करने के लिए एक बाहरी स्टाइल शीट और उसके व्यवहार को प्रबंधित करने के लिए Web SDK की एक बाहरी स्क्रिप्ट जोड़ें:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    इस स्टाइल शीट में मानचित्र के रूप की सेटिंग होती हैं, और स्क्रिप्ट फ़ाइल में मानचित्र लोड करने का कोड होता है। यह कोड जोड़ना C++ हेडर फ़ाइलें शामिल करने या Python मॉड्यूल आयात करने जैसा है।

1. उस स्क्रिप्ट के नीचे, मानचित्र शुरू करने के लिए एक स्क्रिप्ट ब्लॉक जोड़ें।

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

    इसे बदलें `<subscription_key>` अपने Azure Maps खाते की API कुंजी से।

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/hi/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 वेब ऐप के साथ स्थानीय रूप से काम करने का एक बेहतर तरीका है इसे इंस्टॉल करना [http-server](https://www.npmjs.com/package/http-server)। इसके लिए आपको [node.js](https://nodejs.org/) और [npm](https://www.npmjs.com/) यह टूल इस्तेमाल करने से पहले इंस्टॉल करने होंगे। ये टूल इंस्टॉल हो जाने पर, आप उस स्थान पर जा सकते हैं जहाँ आपकी `index.html` फ़ाइल है और टाइप कर सकते हैं `http-server`। वेब ऐप एक स्थानीय वेब सर्वर पर खुलेगा [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON फ़ॉर्मैट

अब जब आपका वेब ऐप तैयार है और उसमें मानचित्र दिख रहा है, तो आपको अपने स्टोरेज खाते से GPS डेटा निकालकर मानचित्र के ऊपर मार्करों की एक परत में दिखाना होगा। ऐसा करने से पहले, आइए देखें [GeoJSON](https://wikipedia.org/wiki/GeoJSON) फ़ॉर्मैट, जिसकी Azure Maps को आवश्यकता होती है।

[GeoJSON](https://geojson.org/) एक खुला मानक JSON विनिर्देश है, जिसका विशेष फ़ॉर्मैट भौगोलिक डेटा को संभालने के लिए बनाया गया है। आप नमूना डेटा को आज़माकर इसके बारे में जान सकते हैं [geojson.io](https://geojson.io)पर, जो GeoJSON फ़ाइलों की डीबगिंग के लिए भी एक उपयोगी टूल है।

नमूना GeoJSON डेटा कुछ इस तरह दिखता है:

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

विशेष रूप से ध्यान देने योग्य बात यह है कि डेटा किस तरह एक `Feature` के अंदर नेस्ट किया गया है। `FeatureCollection`उस ऑब्जेक्ट के अंदर पाया जा सकता है `geometry` जिसमें `coordinates` अक्षांश और देशांतर दर्शाता है।

✅ अपना geoJSON बनाते समय, इनके क्रम पर ध्यान दें `latitude` और `longitude` ऑब्जेक्ट में, वरना आपके बिंदु सही जगह पर नहीं दिखेंगे! GeoJSON में बिंदुओं के लिए निर्देशांक इस क्रम में होने चाहिए `lon,lat` न कि इस क्रम में `lat,lon`.

`Geometry` के अलग-अलग प्रकार हो सकते हैं, जैसे एक अकेला बिंदु या बहुभुज। इस उदाहरण में दो निर्देशांक निर्दिष्ट करने वाला एक बिंदु है—देशांतर और अक्षांश।

✅ Azure Maps मानक GeoJSON के साथ-साथ कुछ [बेहतर सुविधाओं](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) का भी समर्थन करता है, जिनमें वृत्त और अन्य ज्यामितीय आकृतियाँ बनाने की क्षमता शामिल है।

## GeoJSON का उपयोग करके मानचित्र पर GPS डेटा प्लॉट करें

अब आप पिछले पाठ में बनाए गए स्टोरेज से डेटा प्राप्त करने के लिए तैयार हैं। याद दिला दें कि यह ब्लॉब स्टोरेज में कई फ़ाइलों के रूप में रखा गया है, इसलिए आपको फ़ाइलें प्राप्त करके उनका विश्लेषण करना होगा, ताकि Azure Maps उस डेटा का उपयोग कर सके।

### कार्य — वेब पेज से पहुँच के लिए स्टोरेज कॉन्फ़िगर करें

यदि आप डेटा प्राप्त करने के लिए अपने स्टोरेज को कॉल करते हैं, तो आपको अपने ब्राउज़र के कंसोल में त्रुटियाँ देखकर हैरानी हो सकती है। ऐसा इसलिए है क्योंकि आपको इसके लिए अनुमतियाँ सेट करनी होंगी [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) इस स्टोरेज पर, ताकि बाहरी वेब ऐप्स इसका डेटा पढ़ सकें।

> 🎓 CORS का अर्थ "Cross-Origin Resource Sharing" है और सुरक्षा कारणों से इसे आमतौर पर Azure में स्पष्ट रूप से सेट करना पड़ता है। यह उन साइटों को आपके डेटा तक पहुँचने से रोकता है जिनकी आपको अपेक्षा नहीं है।

1. CORS सक्षम करने के लिए निम्न कमांड चलाएँ:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    इसे इससे बदलें `<storage_name>` अपने स्टोरेज खाते के नाम से बदलें। इसे `<key1>` अपने स्टोरेज खाते की कुंजी से बदलें।

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### कार्य - स्टोरेज से GPS डेटा लोड करें

1. की पूरी सामग्री को इससे बदलें `init` फ़ंक्शन:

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

    इसे इससे बदलें `<storage_name>` अपने स्टोरेज खाते के नाम से बदलें। इसे `<subscription_key>` अपने Azure Maps खाते की API कुंजी से बदलें।

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. जोड़ें `loadJSON` फ़ंक्शन को अपने स्क्रिप्ट ब्लॉक में, इसके नीचे `init` फ़ंक्शन:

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

    इस फ़ंक्शन को fetch रूटीन JSON डेटा को पार्स करने और उसे GeoJSON के रूप में देशांतर और अक्षांश निर्देशांकों में पढ़े जाने योग्य बनाने के लिए कॉल करता है।
    पार्स करने के बाद, डेटा को GeoJSON के भाग के रूप में सेट किया जाता है `Feature`। मैप प्रारंभ होगा और उस पथ के आसपास छोटे बुलबुले दिखाई देंगे जिसे आपका डेटा प्लॉट कर रहा है:

1. HTML पेज को अपने ब्राउज़र में लोड करें। यह मैप लोड करेगा, फिर स्टोरेज से सारा GPS डेटा लोड करके उसे मैप पर प्लॉट करेगा।

    ![सिएटल के पास सेंट एडवर्ड स्टेट पार्क का मैप, जिसमें पार्क के किनारे के आसपास का पथ दिखाते वृत्त हैं](../../../../../translated_images/hi/map-path.896832e72dc696ff.webp)

> 💁 यह कोड आपको [कोड](../../../../../3-transport/lessons/3-visualize-location-data/code) फ़ोल्डर में मिल सकता है।

---

## 🚀 चुनौती

मैप पर स्थिर डेटा को मार्कर के रूप में दिखाना अच्छा है। क्या आप टाइमस्टैम्प वाली json फ़ाइलों का उपयोग करके, इस वेब ऐप को बेहतर बना सकते हैं ताकि इसमें एनिमेशन जोड़ा जा सके और समय के साथ मार्करों का पथ दिखाया जा सके? यहाँ [कुछ उदाहरण](https://azuremapscodesamples.azurewebsites.net/) मैप के भीतर एनिमेशन का उपयोग करने के दिए गए हैं।

## व्याख्यान के बाद की प्रश्नोत्तरी

[व्याख्यान के बाद की प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## समीक्षा और स्व-अध्ययन

Azure Maps विशेष रूप से IoT डिवाइसों के साथ काम करने के लिए उपयोगी है।

* इसके कुछ उपयोगों के बारे में शोध करें: [Microsoft docs पर Azure Maps दस्तावेज़](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* मैप बनाने और वेपॉइंट के बारे में अपना ज्ञान बढ़ाएँ: [Microsoft Learn पर Azure Maps के साथ अपना पहला रूट-खोज ऐप बनाएँ—स्व-निर्देशित शिक्षण मॉड्यूल](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## असाइनमेंट

[अपना ऐप डिप्लॉय करें](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->