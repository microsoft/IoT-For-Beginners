# स्थानसम्बन्धी डेटा दृश्याङ्कन गर्नुहोस्

![यस पाठको सचित्र नोटको झलक](../../../../../translated_images/ne/lesson-13.a259db1485021be7.webp)

> सचित्र नोटका लेखक [Nitya Narasimhan](https://github.com/nitya)। ठूलो संस्करण हेर्न तस्बिरमा क्लिक गर्नुहोस्।

यो भिडियोले IoT सहितको Azure Maps को परिचय दिन्छ। यस पाठमा यही सेवाबारे छलफल गरिनेछ।

[![Azure Maps - Microsoft Azure को उद्यमस्तरीय स्थान प्लेटफर्म](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 भिडियो हेर्न माथिको तस्बिरमा क्लिक गर्नुहोस्

## पाठपूर्व प्रश्नोत्तरी

[पाठपूर्व प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## परिचय

अघिल्लो पाठमा तपाईंले सर्भरलेस कोड प्रयोग गरेर आफ्ना सेन्सरबाट GPS डेटा प्राप्त गरी क्लाउडको भण्डारण कन्टेनरमा कसरी सुरक्षित गर्ने भनेर सिक्नुभयो। अब तपाईंले Azure नक्सामा ती बिन्दुहरू कसरी दृश्याङ्कन गर्ने भनेर जान्नुहुनेछ। वेब पृष्ठमा नक्सा बनाउन, GeoJSON डेटा ढाँचाबारे जान्न र नक्सामा कैद गरिएका सबै GPS बिन्दुहरू देखाउन यसको प्रयोग गर्न सिक्नुहुनेछ।

यस पाठमा हामी यी विषयहरू समेट्नेछौँ:

* [डेटा दृश्याङ्कन भनेको के हो](#what-is-data-visualization)
* [नक्सा सेवाहरू](#map-services)
* [Azure Maps स्रोत सिर्जना गर्नुहोस्](#create-an-azure-maps-resource)
* [वेब पृष्ठमा नक्सा देखाउनुहोस्](#show-a-map-on-a-web-page)
* [GeoJSON ढाँचा](#the-geojson-format)
* [GeoJSON प्रयोग गरेर नक्सामा GPS डेटा देखाउनुहोस्](#plot-gps-data-on-a-map-using-geojson)

> 💁 यस पाठमा थोरै HTML र JavaScript प्रयोग हुनेछ। HTML र JavaScript प्रयोग गरेर वेब विकासबारे थप जान्न चाहनुहुन्छ भने, हेर्नुहोस् [सुरुआतीहरूका लागि वेब विकास](https://github.com/microsoft/Web-Dev-For-Beginners).

## डेटा दृश्याङ्कन भनेको के हो

नामले जनाएझैँ, डेटा दृश्याङ्कन भनेको मानिसहरूलाई बुझ्न सजिलो हुने तरिकाले डेटा प्रस्तुत गर्नु हो। यो प्रायः चार्ट र ग्राफसँग सम्बन्धित हुन्छ, तर मानिसहरूलाई डेटा अझ राम्रोसँग बुझ्न मात्र होइन, निर्णय लिन पनि मद्दत गर्ने गरी डेटालाई चित्रात्मक रूपमा प्रस्तुत गर्ने कुनै पनि तरिका हुन सक्छ।

एउटा सरल उदाहरण लिऔँ—खेतसम्बन्धी परियोजनामा तपाईंले माटोको चिस्यानका मापनहरू सङ्कलन गर्नुभएको थियो। २०२१ जुन १ का दिन हरेक घण्टा सङ्कलन गरिएको माटोको चिस्यानसम्बन्धी डेटाको तालिका यस्तो हुन सक्छ:

| मिति             | मापन |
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

मानिसका लागि त्यो डेटा बुझ्न गाह्रो हुन सक्छ। अर्थ नखुल्ने अङ्कहरूको थुप्रो मात्रै देखिन्छ। यो डेटा दृश्याङ्कन गर्ने पहिलो चरणका रूपमा यसलाई रेखा चार्टमा देखाउन सकिन्छ:

![माथिको डेटाको रेखा चार्ट](../../../../../translated_images/ne/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

माटोको चिस्यानको मापन ४५० हुँदा स्वचालित सिँचाइ प्रणाली सुरु भएको समय देखाउने रेखा थपेर यसलाई अझ स्पष्ट बनाउन सकिन्छ:

![४५० मा रेखा भएको माटोको चिस्यानको रेखा चार्ट](../../../../../translated_images/ne/chart-soil-moisture-relay.fbb391236d34a64d.webp)

यो चार्टले माटोको चिस्यानको स्तर कति थियो भन्ने मात्र होइन, सिँचाइ प्रणाली सुरु भएका बिन्दुहरू पनि तुरुन्तै देखाउँछ।

डेटा दृश्याङ्कन गर्ने एउटै माध्यम चार्ट मात्र होइन। मौसमको अनुगमन गर्ने IoT उपकरणहरूमा मौसमको अवस्था देखाउने वेब वा मोबाइल एपहरू हुन सक्छन्। उदाहरणका लागि, बादल लागेको दिनका लागि बादलको चिह्न, पानी परेको दिनका लागि वर्षे बादलको चिह्न आदि। डेटा दृश्याङ्कन गर्ने धेरै तरिकाहरू छन्—केही गम्भीर प्रकृतिका, केही रमाइला।

✅ तपाईंले डेटा दृश्याङ्कन भएको कहाँ-कहाँ देख्नुभएको छ, सोच्नुहोस्। कुन विधि सबैभन्दा स्पष्ट थिए र तपाईंलाई छिटो निर्णय लिन मद्दत गरे?

सबैभन्दा उपयोगी दृश्याङ्कनले मानिसहरूलाई छिटो निर्णय लिन मद्दत गर्छ। उदाहरणका लागि, औद्योगिक मेसिनरीका सबै किसिमका मापन देखाउने गेजहरूको पङ्क्ति बुझ्न गाह्रो हुन्छ; तर केही गडबड हुँदा बल्ने रातो बत्तीले मानिसलाई निर्णय लिन मद्दत गर्छ। कहिलेकाहीँ सबैभन्दा राम्रो दृश्याङ्कन भनेकै झिम्किने बत्ती हो!

GPS डेटासँग काम गर्दा त्यसलाई नक्सामा देखाउनु सबैभन्दा स्पष्ट दृश्याङ्कन हुन सक्छ। उदाहरणका लागि, डेलिभरी ट्रकहरू देखाउने नक्साले प्रशोधन केन्द्रका कामदारहरूलाई ट्रकहरू कहिले आइपुग्छन् भनेर थाहा पाउन मद्दत गर्न सक्छ। नक्साले ट्रकहरू अहिले कहाँ छन् भन्ने तस्बिर मात्र नभई तिनमा के सामान छ भन्ने पनि देखाउँछ भने केन्द्रका कामदारहरूले त्यसअनुसार योजना बनाउन सक्छन्—नजिकै फ्रिजयुक्त ट्रक देखेमा उनीहरूलाई फ्रिजमा ठाउँ तयार गर्नुपर्ने थाहा हुन्छ।

## नक्सा सेवाहरू

नक्सासँग काम गर्नु रोचक अभ्यास हो। Bing Maps, Leaflet, Open Street Maps र Google Maps जस्ता धेरै विकल्पहरू छन्। यस पाठमा तपाईंले [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) बारे जान्नुहुनेछ र यसले तपाईंको GPS डेटा कसरी देखाउन सक्छ भन्ने सिक्नुहुनेछ।

![Azure Maps को लोगो](../../../../../translated_images/ne/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps भनेको “वेब र मोबाइल अनुप्रयोगहरूलाई भौगोलिक सन्दर्भ उपलब्ध गराउन अद्यावधिक नक्सा डेटा प्रयोग गर्ने भूस्थानिक सेवाहरू र SDK हरूको सङ्ग्रह” हो। विकासकर्ताहरूलाई सुन्दर, अन्तरक्रियात्मक नक्सा बनाउनका लागि उपकरणहरू उपलब्ध गराइन्छ। यिनले सिफारिस गरिएका ट्राफिक मार्ग उपलब्ध गराउने, ट्राफिक घटनाबारे जानकारी दिने, भवनभित्रको मार्गनिर्देशन, खोज सुविधा, उचाइसम्बन्धी जानकारी, मौसम सेवाहरू लगायतका काम गर्न सक्छन्।

✅ केही [नक्सा कोडका नमुना](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

तपाईं नक्सालाई खाली क्यानभास, टाइलहरू, भूउपग्रहका तस्बिरहरू, सडकहरू देखाइएका भूउपग्रहका तस्बिरहरू, विभिन्न प्रकारका ग्रेस्केल नक्साहरू, उचाइ देखाउने छायाङ्कित भूभाग भएका नक्साहरू, रात्रीकालीन दृश्यका नक्साहरू र उच्च कन्ट्रास्ट भएका नक्साहरूका रूपमा देखाउन सक्नुहुन्छ। नक्सालाई [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)सँग एकीकृत गरेर वास्तविक समयका अद्यावधिकहरू प्राप्त गर्न सक्नुहुन्छ। पिन्च, तान्ने र क्लिक गर्ने जस्ता घटनाहरूमा नक्साले प्रतिक्रिया जनाउने गरी विभिन्न नियन्त्रणहरू सक्षम पारेर यसको व्यवहार र रूप नियन्त्रण गर्न सक्नुहुन्छ। नक्साको रूप नियन्त्रण गर्न बबल, रेखा, बहुभुज, हिट म्याप लगायतका तहहरू थप्न सक्नुहुन्छ। तपाईंले कुन शैलीको नक्सा लागू गर्नुहुन्छ भन्ने कुरा तपाईंले रोजेको SDK मा निर्भर गर्छ।

तपाईं Azure Maps API हरू प्रयोग गर्न सक्नुहुन्छ—यसको [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)को [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)वा, मोबाइल एप बनाउँदै हुनुहुन्छ भने यसको [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

यस पाठमा तपाईंले नक्सा कोर्न र सेन्सरको GPS स्थानको मार्ग देखाउन वेब SDK प्रयोग गर्नुहुनेछ।

## Azure Maps स्रोत सिर्जना गर्नुहोस्

तपाईंको पहिलो चरण Azure Maps खाता सिर्जना गर्नु हो।

### कार्य—Azure Maps स्रोत सिर्जना गर्नुहोस्

1. तपाईंको `gps-sensor` स्रोत समूहमा Azure Maps स्रोत सिर्जना गर्न टर्मिनल वा Command Prompt बाट निम्न आदेश चलाउनुहोस्:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    यसले `gps-sensor`नामको Azure Maps स्रोत सिर्जना गर्नेछ। प्रयोग गरिने तह `S1`हो, जुन सशुल्क तह हो र यसमा विभिन्न सुविधाहरू समावेश छन्, तर निःशुल्क रूपमा धेरै कलहरू गर्न पाइन्छ।

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. नक्सा स्रोतका लागि API कुञ्जी आवश्यक हुनेछ। यो कुञ्जी प्राप्त गर्न निम्न आदेश प्रयोग गर्नुहोस्:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    यसको `PrimaryKey` मानको प्रतिलिपि बनाउनुहोस्।

## वेब पृष्ठमा नक्सा देखाउनुहोस्

अब तपाईं अर्को चरणमा जान सक्नुहुन्छ, अर्थात् वेब पृष्ठमा आफ्नो नक्सा देखाउने। हामी तपाईंको सानो वेब एपका लागि एउटा मात्रै `html` फाइल प्रयोग गर्नेछौँ; उत्पादन वा टोलीको परिवेशमा तपाईंको वेब एपमा सम्भवतः अझ धेरै भागहरू हुनेछन् भन्ने कुरा याद राख्नुहोस्!

### कार्य—वेब पृष्ठमा नक्सा देखाउनुहोस्

1. आफ्नो कम्प्युटरको कुनै फोल्डरमा index.html नामको फाइल सिर्जना गर्नुहोस्। नक्सा राख्नका लागि HTML मार्कअप थप्नुहोस्:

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

    नक्सा `myMap` `div`मा लोड हुनेछ। केही शैलीहरूले यसलाई पृष्ठको चौडाइ र उचाइभरि फैलिन दिन्छन्।

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. खुल्ने `<head>` ट्यागपछि नक्साको प्रदर्शन नियन्त्रण गर्न बाह्य स्टाइलसिट र यसको व्यवहार व्यवस्थापन गर्न Web SDK बाट बाह्य स्क्रिप्ट थप्नुहोस्:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    यो स्टाइलसिटमा नक्सा कस्तो देखिने भन्ने सेटिङहरू छन्, र स्क्रिप्ट फाइलमा नक्सा लोड गर्ने कोड छ। यो कोड थप्नु भनेको C++ हेडर फाइलहरू समावेश गर्नु वा Python मोड्युलहरू आयात गर्नुसरह हो।

1. त्यस स्क्रिप्टपछि नक्सा सुरु गर्न स्क्रिप्ट ब्लक थप्नुहोस्।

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

    यसलाई `<subscription_key>` आफ्नो Azure Maps खाताको API कुञ्जीले प्रतिस्थापन गर्नुहोस्।

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ne/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 स्थानीय रूपमा वेब एपहरूसँग काम गर्ने अझ राम्रो तरिका भनेको [http-server](https://www.npmjs.com/package/http-server)स्थापना गर्नु हो। यो उपकरण प्रयोग गर्नुअघि [node.js](https://nodejs.org/) र [npm](https://www.npmjs.com/) स्थापित हुनुपर्छ। ती उपकरणहरू स्थापना भएपछि, तपाईं आफ्नो `index.html` फाइल भएको स्थानमा जानुहोस् र `http-server`टाइप गर्नुहोस्। वेब एप स्थानीय वेब सर्भरमा खुल्नेछ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ढाँचा

अब नक्सा देखिने गरी तपाईंको वेब एप तयार छ। तपाईंले आफ्नो भण्डारण खाताबाट GPS डेटा निकालेर नक्साको माथि मार्करहरूको तहमा देखाउनुपर्छ। त्यो गर्नुअघि, Azure Maps लाई आवश्यक पर्ने [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ढाँचा हेरौँ।

[GeoJSON](https://geojson.org/) भौगोलिक डेटा सम्हाल्न विशेष रूपमा ढाँचा मिलाइएको खुला मानक JSON विशिष्टता हो। नमुना डेटा परीक्षण गरेर यसबारे जान्न सक्नुहुन्छ [geojson.io](https://geojson.io)मा, जुन GeoJSON फाइलहरूमा त्रुटि पत्ता लगाउन पनि उपयोगी उपकरण हो।

नमुना GeoJSON डेटा यस्तो देखिन्छ:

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

विशेष ध्यान दिनुपर्ने कुरा भनेको डेटा `Feature` भित्र `FeatureCollection`कसरी तहगत रूपमा राखिएको छ भन्ने हो। त्यस वस्तुभित्र `geometry` भेट्टाउन सकिन्छ, जसमा `coordinates` ले अक्षांश र देशान्तर जनाउँछ।

✅ आफ्नो geoJSON बनाउँदा, `latitude` र `longitude` को क्रममा ध्यान दिनुहोस्, नत्र तपाईंका बिन्दुहरू सही ठाउँमा देखिनेछैनन्! GeoJSON मा बिन्दुहरूको डेटा यस क्रममा हुनुपर्छ `lon,lat` बिन्दुहरूका लागि, `lat,lon`.

`Geometry` का विभिन्न प्रकार हुन सक्छन्, जस्तै एउटा बिन्दु वा बहुभुज। यस उदाहरणमा दुई निर्देशाङ्क तोकिएको एउटा बिन्दु छ—देशान्तर र अक्षांश।

✅ Azure Maps ले मानक GeoJSON का साथै केही [थप सुविधाहरू](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) पनि समर्थन गर्छ, जसमा वृत्त र अन्य ज्यामितीय आकारहरू कोर्ने क्षमता समावेश छ।

## GeoJSON प्रयोग गरेर नक्सामा GPS डेटा देखाउनुहोस्

अब तपाईं अघिल्लो पाठमा बनाएको भण्डारणबाट डेटा लिन तयार हुनुहुन्छ। सम्झनुहोस्, त्यो ब्लब भण्डारणमा धेरै फाइलका रूपमा सुरक्षित छ। त्यसैले Azure Maps ले प्रयोग गर्न सक्ने गरी फाइलहरू पुनःप्राप्त गरेर पार्स गर्नुपर्नेछ।

### कार्य—वेब पृष्ठबाट पहुँच गर्न मिल्ने गरी भण्डारण कन्फिगर गर्नुहोस्

तपाईंले डेटा ल्याउन आफ्नो भण्डारणमा अनुरोध गर्दा ब्राउजरको कन्सोलमा त्रुटिहरू देखिएर अचम्म लाग्न सक्छ। किनभने तपाईंले यसका लागि अनुमतिहरू सेट गर्नुपर्छ [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) यस भण्डारणमा बाह्य वेब एपहरूलाई यसको डेटा पढ्न अनुमति दिन।

> 🎓 CORS को पूरा रूप “Cross-Origin Resource Sharing” हो। सुरक्षा कारणले गर्दा Azure मा यसलाई प्रायः स्पष्ट रूपमा सेट गर्नुपर्छ। यसले तपाईंले अपेक्षा नगरेका साइटहरूलाई तपाईंको डेटा पहुँच गर्नबाट रोक्छ।

1. CORS सक्षम गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    यसलाई बदल्नुहोस् `<storage_name>` तपाईंको भण्डारण खाताको नामले। बदल्नुहोस् `<key1>` तपाईंको भण्डारण खाताको खाता कुञ्जीले।

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### कार्य - भण्डारणबाट GPS डेटा लोड गर्नुहोस्

1. को सम्पूर्ण सामग्रीलाई निम्न कोडले बदल्नुहोस् `init` प्रकार्य:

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

    यसलाई बदल्नुहोस् `<storage_name>` तपाईंको भण्डारण खाताको नामले। बदल्नुहोस् `<subscription_key>` तपाईंको Azure Maps खाताको API कुञ्जीले।

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. थप्नुहोस् `loadJSON` प्रकार्यलाई तपाईंको स्क्रिप्ट ब्लकमा, तल `init` प्रकार्यको:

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

    यो प्रकार्यलाई JSON डेटामा पार्स गर्न र यसलाई geoJSON का रूपमा देशान्तर र अक्षांश निर्देशाङ्कमा रूपान्तरण गर्न fetch रुटिनले बोलाउँछ।
    पार्स गरिसकेपछि, डेटा geoJSON को भागका रूपमा सेट गरिन्छ `Feature`। त्यसपछि नक्सा सुरु हुन्छ र तपाईंको डेटाले देखाएको मार्गको वरिपरि साना बबलहरू देखा पर्छन्:

1. आफ्नो ब्राउजरमा HTML पृष्ठ खोल्नुहोस्। यसले नक्सा लोड गर्नेछ, त्यसपछि भण्डारणबाट सबै GPS डेटा लोड गरेर नक्सामा देखाउनेछ।

    ![सिएटलनजिकैको Saint Edward State Park को नक्सा, पार्कको किनारैकिनार देखाइएको मार्गसँगै वृत्तहरू](../../../../../translated_images/ne/map-path.896832e72dc696ff.webp)

> 💁 तपाईंले यो कोड [कोड](../../../../../3-transport/lessons/3-visualize-location-data/code) फोल्डरमा भेट्टाउन सक्नुहुन्छ।

---

## 🚀 चुनौती

नक्सामा स्थिर डेटालाई मार्करका रूपमा देखाउन सक्नु राम्रो हो। टाइमस्ट्याम्प भएका json फाइलहरू प्रयोग गरेर एनिमेसन थप्न र समयक्रममा मार्करहरूको मार्ग देखाउन यो वेब एपलाई सुधार्न सक्नुहुन्छ? नक्सामा एनिमेसन प्रयोग गर्ने [केही उदाहरणहरू](https://azuremapscodesamples.azurewebsites.net/) यहाँ छन्।

## व्याख्यानपछिको प्रश्नोत्तरी

[व्याख्यानपछिको प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## पुनरावलोकन र स्व-अध्ययन

IoT उपकरणहरूसँग काम गर्न Azure Maps विशेष रूपमा उपयोगी छ।

* यसका केही प्रयोगहरूबारे [Microsoft docs मा रहेको Azure Maps दस्तावेजमा](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* नक्सा बनाउने र वेपोइन्टहरूबारे आफ्नो ज्ञान [Microsoft Learn मा रहेको Azure Maps का साथ आफ्नो पहिलो मार्ग-खोज्ने एप बनाउनुहोस् भन्ने स्व-निर्देशित सिकाइ मोड्युलबाट अझ गहिरो बनाउनुहोस्](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## असाइनमेन्ट

[आफ्नो एप परिनियोजन गर्नुहोस्](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->