# स्थानाचा डेटा दृश्यमान करा

![या धड्याचा स्केचनोटमधील आढावा](../../../../../translated_images/mr/lesson-13.a259db1485021be7.webp)

> स्केचनोट [Nitya Narasimhan](https://github.com/nitya). मोठ्या आवृत्तीसाठी प्रतिमेवर क्लिक करा.

या व्हिडिओमध्ये IoT सह Azure Maps चा आढावा दिला आहे. या धड्यात या सेवेबद्दल माहिती दिली जाईल.

[![Azure Maps - Microsoft Azure चे एंटरप्राइझ स्थान प्लॅटफॉर्म](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 व्हिडिओ पाहण्यासाठी वरील प्रतिमेवर क्लिक करा

## धड्यापूर्वीची प्रश्नमंजुषा

[धड्यापूर्वीची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## परिचय

मागील धड्यात तुम्ही सर्व्हरलेस कोड वापरून तुमच्या सेन्सरमधील GPS डेटा क्लाउडमध्ये स्टोरेज कंटेनरमध्ये जतन करण्याची पद्धत शिकला. आता Azure नकाशावर हे बिंदू कसे दृश्यमान करायचे ते तुम्ही जाणून घ्याल. वेब पेजवर नकाशा कसा तयार करायचा, GeoJSON डेटा फॉरमॅटबद्दल आणि तुमच्या नकाशावर टिपलेले सर्व GPS बिंदू दाखवण्यासाठी त्याचा वापर कसा करायचा हे तुम्ही शिकाल.

या धड्यात आपण पुढील गोष्टी पाहणार आहोत:

* [डेटा व्हिज्युअलायझेशन म्हणजे काय](#what-is-data-visualization)
* [नकाशा सेवा](#map-services)
* [Azure Maps संसाधन तयार करा](#create-an-azure-maps-resource)
* [वेब पेजवर नकाशा दाखवा](#show-a-map-on-a-web-page)
* [GeoJSON फॉरमॅट](#the-geojson-format)
* [GeoJSON वापरून नकाशावर GPS डेटा दाखवा](#plot-gps-data-on-a-map-using-geojson)

> 💁 या धड्यात थोड्या प्रमाणात HTML आणि JavaScript चा वापर केला जाईल. HTML आणि JavaScript वापरून वेब डेव्हलपमेंटबद्दल अधिक जाणून घ्यायचे असल्यास, येथे पहा [नवशिक्यांसाठी वेब डेव्हलपमेंट](https://github.com/microsoft/Web-Dev-For-Beginners).

## डेटा व्हिज्युअलायझेशन म्हणजे काय

नावाप्रमाणेच, डेटा व्हिज्युअलायझेशन म्हणजे मानवांना डेटा समजणे सोपे व्हावे अशा प्रकारे तो दृश्य स्वरूपात दाखवणे. हे सहसा चार्ट आणि आलेखांशी संबंधित असते; परंतु मानवांना डेटा अधिक चांगल्या प्रकारे समजण्यास आणि निर्णय घेण्यास मदत करण्यासाठी डेटाचे चित्ररूपात प्रतिनिधित्व करण्याचा कोणताही मार्ग म्हणजे डेटा व्हिज्युअलायझेशन.

एक साधे उदाहरण घेऊया—शेत प्रकल्पात तुम्ही मातीतील आर्द्रतेची मोजमापे टिपली होती. 1 जून 2021 रोजी दर तासाला टिपलेल्या मातीतील आर्द्रतेच्या डेटाचा तक्ता साधारणपणे असा दिसेल:

| तारीख             | नोंद |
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

माणूस म्हणून हा डेटा समजून घेणे कठीण असू शकते. अर्थ नसलेल्या आकड्यांची ही एक भिंत आहे. हा डेटा दृश्यमान करण्याची पहिली पायरी म्हणून, तो रेषा आलेखावर दाखवता येतो:

![वरील डेटाचा रेषा आलेख](../../../../../translated_images/mr/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

मातीतील आर्द्रतेची नोंद 450 असताना स्वयंचलित पाणी देण्याची प्रणाली कधी सुरू झाली हे दर्शवणारी रेषा जोडून हा आलेख आणखी सुधारता येतो:

![450 वर रेषा असलेला मातीतील आर्द्रतेचा रेषा आलेख](../../../../../translated_images/mr/chart-soil-moisture-relay.fbb391236d34a64d.webp)

या आलेखामुळे मातीतील आर्द्रतेची पातळी किती होती, तसेच पाणी देण्याची प्रणाली कोणत्या बिंदूंवर सुरू झाली हे पटकन दिसते.

डेटा दृश्यमान करण्यासाठी चार्ट हे एकमेव साधन नाहीत. हवामानाचा मागोवा घेणाऱ्या IoT उपकरणांसाठी वेब अॅप्स किंवा मोबाइल अॅप्स असू शकतात, जी हवामानाची स्थिती दाखवण्यासाठी चिन्हांचा वापर करतात; उदाहरणार्थ, ढगाळ दिवसांसाठी ढगाचे चिन्ह, पावसाळी दिवसांसाठी पावसाच्या ढगाचे चिन्ह इत्यादी. डेटा दृश्यमान करण्याचे अनेक मार्ग आहेत—काही गंभीर, तर काही मजेदार.

✅ तुम्ही डेटा दृश्यमान स्वरूपात दाखवलेला कसा पाहिला आहे याचा विचार करा. कोणत्या पद्धती सर्वात स्पष्ट होत्या आणि सर्वात लवकर निर्णय घेण्यास मदत झाली?

सर्वोत्तम व्हिज्युअलायझेशनमुळे मानवांना झटपट निर्णय घेता येतात. उदाहरणार्थ, औद्योगिक यंत्रसामग्रीवरील सर्व प्रकारची मोजमापे दाखवणाऱ्या गेजची रांग समजून घेणे कठीण असते; पण काहीतरी बिघडल्यावर चमकणारा लाल दिवा मानवाला निर्णय घेण्यास मदत करतो. कधीकधी चमकणारा दिवा हेच सर्वोत्तम व्हिज्युअलायझेशन असते!

GPS डेटासह काम करताना, तो नकाशावर दाखवणे हा सर्वात स्पष्ट व्हिज्युअलायझेशनचा मार्ग असू शकतो. उदाहरणार्थ, वितरण ट्रक दाखवणारा नकाशा प्रक्रिया केंद्रातील कामगारांना ट्रक कधी पोहोचतील हे पाहण्यास मदत करू शकतो. या नकाशावर ट्रक सध्या कुठे आहेत हे दाखवण्यापेक्षा अधिक माहिती—ट्रकमधील मालाची माहिती—दिली असेल, तर केंद्रातील कामगार त्यानुसार नियोजन करू शकतात. जवळ रेफ्रिजरेटेड ट्रक दिसल्यास, त्यांना रेफ्रिजरेटरमध्ये जागा तयार करावी लागेल हे कळते.

## नकाशा सेवा

नकाशांसोबत काम करणे हा एक मनोरंजक अनुभव आहे. Bing Maps, Leaflet, Open Street Maps आणि Google Maps यांसारखे अनेक पर्याय उपलब्ध आहेत. या धड्यात तुम्ही याबद्दल शिकाल [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) आणि त्याद्वारे तुमचा GPS डेटा कसा दाखवता येतो.

![Azure Maps चा लोगो](../../../../../translated_images/mr/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps ही “भौगोलिक संदर्भ देण्यासाठी अद्ययावत मॅपिंग डेटा वापरणाऱ्या भू-स्थानिक सेवा आणि SDKs ची एक मालिका” आहे. विकसकांना सुंदर, परस्परसंवादी नकाशे तयार करण्यासाठी साधने दिली जातात. या नकाशांद्वारे शिफारस केलेले वाहतूक मार्ग, वाहतुकीतील घटनांची माहिती, अंतर्गत नेव्हिगेशन, शोध क्षमता, उंचीची माहिती, हवामान सेवा आणि बरेच काही उपलब्ध करता येते.

✅ काही [मॅपिंग कोड नमुन्यांसह प्रयोग करा](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

तुम्ही नकाशे रिक्त कॅनव्हास, टाइल्स, उपग्रह प्रतिमा, रस्ते दाखवलेल्या उपग्रह प्रतिमा, विविध प्रकारचे ग्रेस्केल नकाशे, उंची दाखवण्यासाठी छायांकित भूप्रदेश असलेले नकाशे, रात्रीचे दृश्य असलेले नकाशे आणि उच्च-कॉन्ट्रास्ट नकाशे अशा प्रकारे दाखवू शकता. नकाशे यांच्याशी एकत्रित करून त्यांवर रिअल-टाइम अद्यतने मिळवता येतात [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). पिंच, ड्रॅग आणि क्लिक यांसारख्या क्रियांना नकाशा प्रतिसाद देईल अशी विविध नियंत्रणे सक्षम करून त्याचे वर्तन आणि रूप नियंत्रित करता येते. नकाशाचे स्वरूप नियंत्रित करण्यासाठी बुडबुडे, रेषा, बहुभुज, हीट मॅप आणि बरेच काही समाविष्ट असलेले स्तर जोडता येतात. तुम्ही कोणत्या प्रकारचा नकाशा तयार कराल हे तुमच्या SDK च्या निवडीवर अवलंबून असते.

तुम्ही Azure Maps API वापरू शकता; त्यासाठी [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)किंवा [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)चा वापर करा; किंवा मोबाइल अॅप तयार करत असल्यास, त्याचे [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

या धड्यात, नकाशा काढण्यासाठी आणि तुमच्या सेन्सरच्या GPS स्थानाचा मार्ग दाखवण्यासाठी तुम्ही Web SDK वापराल.

## Azure Maps संसाधन तयार करा

तुमची पहिली पायरी म्हणजे Azure Maps खाते तयार करणे.

### कार्य - Azure Maps संसाधन तयार करा

1. तुमच्या टर्मिनल किंवा कमांड प्रॉम्प्टमधून पुढील कमांड चालवून तुमच्या `gps-sensor` रिसोर्स ग्रुपमध्ये Azure Maps संसाधन तयार करा:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    यामुळे `gps-sensor`नावाचे Azure Maps संसाधन तयार होईल. वापरला जाणारा टियर `S1`असेल. हा सशुल्क टियर असून यात अनेक वैशिष्ट्ये आणि मोठ्या प्रमाणात मोफत कॉल्स समाविष्ट आहेत.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. नकाशा संसाधनासाठी तुम्हाला API की लागेल. ही की मिळवण्यासाठी पुढील कमांड वापरा:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ची प्रत जतन करा `PrimaryKey` व्हॅल्यू.

## वेब पेजवर नकाशा दाखवा

आता पुढची पायरी म्हणजे तुमचा नकाशा वेब पेजवर दाखवणे. आपण केवळ एकच वापरणार आहोत `html` तुमच्या छोट्या वेब अॅपसाठी फाइल; लक्षात ठेवा की उत्पादन किंवा टीमच्या वातावरणात तुमच्या वेब अॅपमध्ये बहुधा आणखी अनेक भाग असतील!

### कार्य - वेब पेजवर नकाशा दाखवा

1. तुमच्या स्थानिक संगणकावरील एखाद्या फोल्डरमध्ये index.html नावाची फाइल तयार करा. नकाशा ठेवण्यासाठी HTML मार्कअप जोडा:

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

    नकाशा `myMap` `div`मध्ये लोड होईल. काही शैलींमुळे तो पेजची संपूर्ण रुंदी आणि उंची व्यापेल.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. उघडणाऱ्या `<head>` टॅगखाली, नकाशाचे प्रदर्शन नियंत्रित करण्यासाठी बाह्य स्टाइल शीट आणि त्याचे वर्तन व्यवस्थापित करण्यासाठी Web SDK मधील बाह्य स्क्रिप्ट जोडा:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    या स्टाइल शीटमध्ये नकाशाचे स्वरूप कसे असेल याची सेटिंग्ज आहेत, तर स्क्रिप्ट फाइलमध्ये नकाशा लोड करण्यासाठीचा कोड आहे. हा कोड जोडणे म्हणजे C++ हेडर फाइल्स समाविष्ट करण्यास किंवा Python मॉड्यूल्स इम्पोर्ट करण्यासारखे आहे.

1. त्या स्क्रिप्टखाली, नकाशा सुरू करण्यासाठी स्क्रिप्ट ब्लॉक जोडा.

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

    बदला `<subscription_key>` तुमच्या Azure Maps खात्याच्या API कीने.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/mr/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 स्थानिक पातळीवर वेब अॅप्ससोबत काम करण्याचा आणखी चांगला मार्ग म्हणजे [http-server](https://www.npmjs.com/package/http-server)इन्स्टॉल करणे. हे साधन वापरण्यापूर्वी तुम्हाला [node.js](https://nodejs.org/) आणि [npm](https://www.npmjs.com/) इन्स्टॉल करावे लागतील. ही साधने इन्स्टॉल केल्यावर, तुम्ही तुमच्या `index.html` फाइलच्या स्थानावर जाऊन `http-server`टाइप करू शकता. वेब अॅप स्थानिक वेब सर्व्हरवर उघडेल [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON फॉरमॅट

आता तुमचे वेब अॅप तयार असून त्यात नकाशा दिसत आहे. पुढे तुम्हाला तुमच्या स्टोरेज खात्यातून GPS डेटा काढून नकाशावर मार्करच्या स्तरात दाखवायचा आहे. ते करण्यापूर्वी, Azure Maps साठी आवश्यक असलेल्या [GeoJSON](https://wikipedia.org/wiki/GeoJSON) फॉरमॅटबद्दल जाणून घेऊया.

[GeoJSON](https://geojson.org/) हे भौगोलिक डेटासाठी खास स्वरूपन असलेले खुले मानक JSON विनिर्देश आहे. नमुना डेटा तपासण्यासाठी [geojson.io](https://geojson.io)वापरून तुम्ही त्याबद्दल जाणून घेऊ शकता. GeoJSON फाइल्समधील त्रुटी शोधण्यासाठीही हे उपयुक्त साधन आहे.

नमुना GeoJSON डेटा असा दिसतो:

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

विशेष लक्ष देण्यासारखी गोष्ट म्हणजे डेटा कशा प्रकारे नेस्ट केलेला आहे—तो `Feature` म्हणून, एका `FeatureCollection`मध्ये असतो. त्या ऑब्जेक्टमध्ये `geometry` आढळते, ज्यात `coordinates` अक्षांश आणि रेखांश दर्शवलेले असतात.

✅ तुमचा geoJSON तयार करताना, `latitude` आणि `longitude` ऑब्जेक्टमधील क्रमाकडे लक्ष द्या; अन्यथा तुमचे बिंदू योग्य ठिकाणी दिसणार नाहीत! GeoJSON मध्ये बिंदूंसाठी डेटाचा क्रम `lon,lat` असा अपेक्षित असतो, असा नाही `lat,lon`.

`Geometry` चे प्रकार वेगवेगळे असू शकतात, उदाहरणार्थ एकच बिंदू किंवा बहुभुज. या उदाहरणात, रेखांश आणि अक्षांश अशा दोन निर्देशांकांसह एक बिंदू आहे.

✅ Azure Maps मानक GeoJSON सोबत काही [वर्धित वैशिष्ट्यांनाही](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) समर्थन देते, ज्यात वर्तुळे आणि इतर भूमितीय आकार काढण्याची क्षमता समाविष्ट आहे.

## GeoJSON वापरून नकाशावर GPS डेटा दाखवा

आता तुम्ही मागील धड्यात तयार केलेल्या स्टोरेजमधील डेटा वापरण्यास तयार आहात. आठवण म्हणून, तो ब्लॉब स्टोरेजमध्ये अनेक फाइल्सच्या स्वरूपात साठवलेला आहे. त्यामुळे तुम्हाला फाइल्स मिळवून त्यांचे पार्सिंग करावे लागेल, जेणेकरून Azure Maps हा डेटा वापरू शकेल.

### कार्य - वेब पेजवरून प्रवेश करता येईल अशा प्रकारे स्टोरेज कॉन्फिगर करा

डेटा मिळवण्यासाठी तुम्ही स्टोरेजला कॉल केल्यास, ब्राउझरच्या कन्सोलमध्ये त्रुटी दिसू लागल्याचे पाहून तुम्हाला आश्चर्य वाटू शकते. कारण तुम्हाला यासाठी परवानग्या सेट कराव्या लागतात [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) या स्टोरेजवर, जेणेकरून बाह्य वेब अॅप्सना त्यातील डेटा वाचता येईल.

> 🎓 CORS म्हणजे “Cross-Origin Resource Sharing” आणि सुरक्षेच्या कारणांसाठी Azure मध्ये हे सहसा स्पष्टपणे सेट करावे लागते. तुम्हाला अपेक्षित नसलेल्या साइट्सना तुमचा डेटा अॅक्सेस करण्यापासून हे रोखते.

1. CORS सक्षम करण्यासाठी पुढील कमांड चालवा:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    बदला `<storage_name>` तुमच्या स्टोरेज खात्याच्या नावाने. बदला `<key1>` तुमच्या स्टोरेज खात्याच्या अकाउंट कीने.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### कार्य - स्टोरेजमधून GPS डेटा लोड करा

1. चे संपूर्ण आशय बदला `init` फंक्शनमध्ये पुढील कोड टाका:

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

    बदला `<storage_name>` तुमच्या स्टोरेज खात्याच्या नावाने. बदला `<subscription_key>` तुमच्या Azure Maps खात्याच्या API कीने.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. जोडा `loadJSON` फंक्शन तुमच्या स्क्रिप्ट ब्लॉकमध्ये, याच्या खाली `init` फंक्शन:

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

    हे फंक्शन JSON डेटाचे विश्लेषण करून ते geoJSON मधील रेखांश आणि अक्षांश निर्देशांकांच्या स्वरूपात वाचता येईल असे करण्यासाठी fetch रूटीनद्वारे कॉल केले जाते.
    विश्लेषण केल्यानंतर, डेटा geoJSON चा भाग म्हणून सेट केला जातो `Feature`. नकाशा सुरू केला जाईल आणि तुमचा डेटा ज्या मार्गावर प्लॉट होत आहे त्याच्या भोवती लहान बुडबुडे दिसतील:

1. तुमच्या ब्राउझरमध्ये HTML पेज लोड करा. ते नकाशा लोड करेल, त्यानंतर स्टोरेजमधील सर्व GPS डेटा लोड करून नकाशावर प्लॉट करेल.

    ![सिएटलजवळील सेंट एडवर्ड स्टेट पार्कचा नकाशा, ज्यावर पार्कच्या कडेने जाणारा मार्ग वर्तुळांनी दाखवला आहे](../../../../../translated_images/mr/map-path.896832e72dc696ff.webp)

> 💁 हा कोड तुम्हाला [कोड](../../../../../3-transport/lessons/3-visualize-location-data/code) फोल्डरमध्ये मिळेल.

---

## 🚀 आव्हान

नकाशावर स्थिर डेटा मार्कर म्हणून दाखवता येणे छान आहे. टाइमस्टॅम्प असलेल्या JSON फाइल्स वापरून अॅनिमेशन जोडण्यासाठी आणि कालांतराने मार्करचा मार्ग दाखवण्यासाठी तुम्ही हे वेब अॅप सुधारू शकता का? नकाशांमध्ये अॅनिमेशन वापरण्याची [काही उदाहरणे](https://azuremapscodesamples.azurewebsites.net/) येथे दिली आहेत.

## व्याख्यानानंतरची प्रश्नमंजुषा

[व्याख्यानानंतरची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## पुनरावलोकन आणि स्व-अभ्यास

IoT डिव्हाइसेससोबत काम करण्यासाठी Azure Maps विशेषतः उपयुक्त आहे.

* याच्या काही उपयोगांबद्दल संशोधन करा: [Microsoft docs वरील Azure Maps दस्तऐवजीकरण](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* याच्या मदतीने नकाशे तयार करणे आणि वेपॉइंट्स यांबद्दलचे तुमचे ज्ञान अधिक वाढवा: [Microsoft Learn वरील Azure Maps सह तुमचे पहिले मार्ग-शोधक अॅप तयार करा हा स्वयं-अभ्यास मॉड्यूल](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## असाइनमेंट

[तुमचे अॅप डिप्लॉय करा](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->