# भाषा को समझना

![इस पाठ का स्केचनोट अवलोकन](../../../../../translated_images/hi/lesson-22.6148ea28500d9e00.webp)

> स्केचनोट: [नित्या नरसिम्हन](https://github.com/nitya). बड़े संस्करण के लिए छवि पर क्लिक करें।

## पाठ-पूर्व प्रश्नोत्तरी

[पाठ-पूर्व प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## परिचय

पिछले पाठ में आपने वाणी को टेक्स्ट में बदला था। इसे स्मार्ट टाइमर प्रोग्राम करने के लिए इस्तेमाल करने हेतु, आपके कोड को यह समझना होगा कि क्या कहा गया था। आप यह मान सकते हैं कि उपयोगकर्ता एक तय वाक्यांश बोलेगा, जैसे "3 मिनट का टाइमर सेट करें", और टाइमर की अवधि जानने के लिए उस अभिव्यक्ति को पार्स कर सकते हैं, लेकिन यह उपयोगकर्ता के लिए बहुत सुविधाजनक नहीं होगा। अगर कोई उपयोगकर्ता कहे, "3 मिनट के लिए टाइमर सेट करें", तो आप या मैं समझ जाएंगे कि उनका क्या मतलब है, लेकिन आपका कोड नहीं समझेगा; वह एक निश्चित वाक्यांश की अपेक्षा करेगा।

यहीं भाषा को समझने की प्रक्रिया काम आती है। इसमें टेक्स्ट का अर्थ निकालने और ज़रूरी विवरण लौटाने के लिए AI मॉडल इस्तेमाल किए जाते हैं। उदाहरण के लिए, "3 मिनट का टाइमर सेट करें" और "3 मिनट के लिए टाइमर सेट करें"—दोनों को समझकर यह पहचानना कि 3 मिनट का टाइमर चाहिए।

इस पाठ में आप भाषा-समझ मॉडल के बारे में जानेंगे, उन्हें बनाना और प्रशिक्षित करना सीखेंगे, और अपने कोड से उनका उपयोग करेंगे।

इस पाठ में हम इन विषयों को शामिल करेंगे:

* [भाषा को समझना](#language-understanding)
* [भाषा-समझ मॉडल बनाना](#create-a-language-understanding-model)
* [इरादे और एंटिटी](#intents-and-entities)
* [भाषा-समझ मॉडल का उपयोग करना](#use-the-language-understanding-model)

## भाषा को समझना

मनुष्य सैकड़ों हज़ार वर्षों से संवाद करने के लिए भाषा का उपयोग करते आए हैं। हम शब्दों, ध्वनियों या क्रियाओं से संवाद करते हैं और कही गई बात को समझते हैं—शब्दों, ध्वनियों या क्रियाओं का अर्थ भी और उनका संदर्भ भी। हम ईमानदारी और व्यंग्य को समझते हैं, जिससे हमारी आवाज़ के लहजे के आधार पर एक ही शब्दों के अलग-अलग अर्थ हो सकते हैं।

✅ हाल ही में हुई कुछ बातचीत के बारे में सोचें। बातचीत का कितना हिस्सा संदर्भ की ज़रूरत के कारण कंप्यूटर के लिए समझना कठिन होगा?

भाषा की समझ, जिसे प्राकृतिक-भाषा समझ भी कहा जाता है, कृत्रिम बुद्धिमत्ता के उस क्षेत्र का हिस्सा है जिसे प्राकृतिक-भाषा प्रसंस्करण (या NLP)कहा जाता है। यह पढ़कर समझने और शब्दों या वाक्यों के विवरण को समझने का प्रयास करता है। अगर आप Alexa या Siri जैसे वॉइस असिस्टेंट का उपयोग करते हैं, तो आपने भाषा-समझ सेवाओं का उपयोग किया है। पर्दे के पीछे काम करने वाली ये AI सेवाएँ "Alexa, Taylor Swift का नवीनतम एल्बम चलाओ" को मेरे घर के बैठक-कक्ष में मेरी बेटी के अपने पसंदीदा गानों पर नाचने में बदल देती हैं।

> 💁 तमाम प्रगति के बावजूद, कंप्यूटरों को टेक्स्ट को सही मायने में समझने के लिए अभी लंबा रास्ता तय करना है। जब हम कंप्यूटरों में भाषा-समझ की बात करते हैं, तो हमारा मतलब मानव संवाद जैसी उन्नत समझ से नहीं होता। हमारा मतलब कुछ शब्द लेकर उनमें से मुख्य विवरण निकालने से है।

मनुष्य भाषा को बिना ज़्यादा सोचे-समझे समझ लेते हैं। अगर मैं किसी दूसरे व्यक्ति से "Taylor Swift का नवीनतम एल्बम चलाने" को कहूँ, तो वह सहज रूप से समझ जाएगा कि मेरा क्या मतलब है। कंप्यूटर के लिए यह अधिक कठिन है। उसे वाणी से टेक्स्ट में बदले गए शब्दों से निम्नलिखित जानकारी निकालनी होगी:

* संगीत चलाना है
* संगीत कलाकार Taylor Swift का है
* विशिष्ट संगीत कई ट्रैक वाला एक पूरा एल्बम है, जिनका क्रम भी तय है
* Taylor Swift के कई एल्बम हैं, इसलिए उन्हें कालक्रम के अनुसार व्यवस्थित करना होगा और सबसे हाल ही में प्रकाशित एल्बम चाहिए

✅ कुछ ऐसे दूसरे वाक्यों के बारे में सोचें जो आपने अनुरोध करते समय बोले हों, जैसे कॉफ़ी मँगवाना या परिवार के किसी सदस्य से कोई चीज़ देने को कहना। उन्हें उस जानकारी के हिस्सों में बाँटने की कोशिश करें जिन्हें वाक्य समझने के लिए कंप्यूटर को निकालना होगा।

भाषा-समझ मॉडल ऐसे AI मॉडल हैं जिन्हें भाषा से कुछ खास विवरण निकालने के लिए प्रशिक्षित किया जाता है। फिर ट्रांसफ़र लर्निंग का उपयोग करके उन्हें खास कामों के लिए प्रशिक्षित किया जाता है—ठीक उसी तरह जैसे आपने थोड़ी-सी छवियों से Custom Vision मॉडल को प्रशिक्षित किया था। आप कोई मॉडल लेकर उसे उस टेक्स्ट का उपयोग करके प्रशिक्षित कर सकते हैं जिसे आप उससे समझवाना चाहते हैं।

## भाषा-समझ मॉडल बनाना

![LUIS का लोगो](../../../../../translated_images/hi/luis-logo.5cb4f3e88c020ee6.webp)

आप Microsoft की भाषा-समझ सेवा LUIS का उपयोग करके भाषा-समझ मॉडल बना सकते हैं। यह Cognitive Services का हिस्सा है।

### कार्य - एक ऑथरिंग संसाधन बनाएँ

LUIS का उपयोग करने के लिए, आपको एक ऑथरिंग संसाधन बनाना होगा।

1. अपने में ऑथरिंग संसाधन बनाने के लिए निम्नलिखित कमांड का उपयोग करें `smart-timer` रिसोर्स ग्रुप:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Replace `<location>` को उस स्थान से बदलें जिसका उपयोग आपने Resource Group बनाते समय किया था।

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > कोई दूसरा क्षेत्र चुनें।

    This will create a free-tier LUIS authoring resource.

### कार्य - भाषा-समझ ऐप बनाएँ

1. अपने ब्राउज़र में LUIS पोर्टल खोलें [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) और उसी खाते से साइन इन करें जिसका उपयोग आप Azure के लिए करते आ रहे हैं।

1. डायलॉग में दिए गए निर्देशों का पालन करके अपनी Azure सदस्यता चुनें, फिर अभी-अभी बनाया गया `smart-timer-luis-authoring` संसाधन चुनें।

1. सूची में से *Conversation apps* चुनें, फिर नया ऐप बनाने के लिए **New app** बटन चुनें। नए ऐप का नाम `smart-timer`रखें और *Culture* को अपनी भाषा पर सेट करें।

    > 💁 यहाँ पूर्वानुमान संसाधन के लिए एक फ़ील्ड है। आप केवल पूर्वानुमान के लिए दूसरा संसाधन बना सकते हैं, लेकिन मुफ़्त ऑथरिंग संसाधन हर महीने 1,000 पूर्वानुमानों की अनुमति देता है, जो विकास के लिए पर्याप्त होना चाहिए। इसलिए आप इसे खाली छोड़ सकते हैं।

1. ऐप बनाने के बाद दिखाई देने वाली गाइड पढ़ें, ताकि भाषा-समझ मॉडल को प्रशिक्षित करने के लिए आपको उठाए जाने वाले चरणों की जानकारी हो जाए। पढ़ने के बाद इस गाइड को बंद कर दें।

## इरादे और एंटिटी

भाषा की समझ मुख्य रूप से *इरादों* और *एंटिटी*. पर आधारित होती है। इरादे बताते हैं कि शब्दों से क्या काम करना है—उदाहरण के लिए, संगीत चलाना, टाइमर सेट करना या खाना मँगवाना। एंटिटी बताती हैं कि इरादा किस चीज़ से संबंधित है—जैसे एल्बम, टाइमर की अवधि या भोजन का प्रकार। मॉडल द्वारा समझे जाने वाले हर वाक्य में कम-से-कम एक इरादा होना चाहिए और वैकल्पिक रूप से एक या अधिक एंटिटी हो सकती हैं।

कुछ उदाहरण:

| वाक्य                                            | इरादा           | एंटिटी                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Taylor Swift का नवीनतम एल्बम चलाओ"             | *संगीत चलाना*     | *Taylor Swift का नवीनतम एल्बम*         |
| "3 मिनट का टाइमर सेट करें"                              | *टाइमर सेट करना*    | *3 मिनट*                                |
| "मेरा टाइमर रद्द करें"                                   | *टाइमर रद्द करना* | कोई नहीं                                       |
| "3 बड़े पाइनएप्पल पिज़्ज़ा और एक सीज़र सलाद मँगवाएँ" | *खाना मँगवाना*     | *3 बड़े पाइनएप्पल पिज़्ज़ा*, *सीज़र सलाद* |

✅ पहले सोचे गए वाक्यों में इरादा क्या होगा और उसमें कौन-सी एंटिटी होंगी?

LUIS को प्रशिक्षित करने के लिए, पहले आप एंटिटी सेट करते हैं। ये शब्दों की एक निश्चित सूची हो सकती हैं या टेक्स्ट से सीखी जा सकती हैं। उदाहरण के लिए, आप अपने मेनू में उपलब्ध खाद्य पदार्थों की एक निश्चित सूची दे सकते हैं, जिसमें हर शब्द के (या पर्यायवाची) रूप शामिल हों, जैसे *बैंगन* और *एगप्लांट* के वैकल्पिक रूप में *बैंगन*. LUIS में पहले से बनी एंटिटी भी हैं जिनका उपयोग किया जा सकता है, जैसे संख्याएँ और स्थान।

टाइमर सेट करने के लिए, समय के लिए पहले से बनी संख्या एंटिटी का उपयोग करके एक एंटिटी और इकाइयों के लिए दूसरी एंटिटी बनाई जा सकती है, जैसे मिनट और सेकंड। हर इकाई के कई रूप हो सकते हैं ताकि एकवचन और बहुवचन दोनों शामिल हों—जैसे मिनट और मिनटों।

एंटिटी तय करने के बाद, आप इरादे बनाते हैं। ये आपके दिए गए उदाहरण वाक्यों के आधार पर मॉडल द्वारा सीखे जाते हैं (जिन्हें utterances कहा जाता है). उदाहरण के लिए, *टाइमर सेट करें* इरादे के लिए आप ये वाक्य दे सकते हैं:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

इसके बाद आप LUIS को बताते हैं कि इन वाक्यों के कौन-से हिस्से एंटिटी से मेल खाते हैं:

![वाक्य "1 मिनट और 12 सेकंड के लिए टाइमर सेट करें" को एंटिटी में बाँटा गया है](../../../../../translated_images/hi/sentence-as-intent-entities.301401696f992259.webp)

वाक्य `set a timer for 1 minute and 12 seconds` का इरादा है `set timer`. इसमें 2 एंटिटी भी हैं, जिनमें से हर एक के 2 मान हैं:

|            | समय | इकाई   |
| ---------- | ---: | ------ |
| 1 मिनट   | 1    | मिनट |
| 12 सेकंड | 12   | सेकंड |

एक अच्छा मॉडल प्रशिक्षित करने के लिए, आपको कई अलग-अलग उदाहरण वाक्यों की ज़रूरत होगी, ताकि किसी एक ही चीज़ के लिए अनुरोध करने के अनेक तरीकों को शामिल किया जा सके।

> 💁 किसी भी AI मॉडल की तरह, प्रशिक्षण के लिए आप जितना अधिक और जितना सटीक डेटा इस्तेमाल करेंगे, मॉडल उतना ही बेहतर होगा।

✅ सोचें कि आप एक ही बात पूछने के कितने अलग-अलग तरीके अपना सकते हैं और उम्मीद कर सकते हैं कि कोई व्यक्ति समझ जाएगा।

### कार्य - भाषा-समझ मॉडल में एंटिटी जोड़ें

टाइमर के लिए, आपको 2 एंटिटी जोड़नी होंगी—एक समय की इकाई के लिए (मिनट या सेकंड)और दूसरी मिनटों या सेकंडों की संख्या के लिए।

आपको LUIS पोर्टल का उपयोग करने के निर्देश यहाँ मिलेंगे: [Microsoft docs पर LUIS पोर्टल में अपना ऐप बनाएँ - त्वरित प्रारंभ दस्तावेज़](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS पोर्टल में, *Entities* टैब चुनें और पहले से बनी *number* एंटिटी को जोड़ने के लिए **Add prebuilt entity** बटन चुनें, फिर सूची में से *number* चुनें।

1. समय की इकाई के लिए एक नई एंटिटी बनाएँ। इसके लिए **Create** बटन चुनें। एंटिटी का नाम `time unit` रखें और प्रकार को *List*. पर सेट करें। `minute` के लिए मान जोड़ें `second` और *को* सूची में शामिल करें। एकवचन और बहुवचन रूपों को *synonyms* सूची में जोड़ें। हर पर्यायवाची जोड़ने के बाद उसे सूची में शामिल करने के लिए `return` दबाएँ।

    | सामान्यीकृत मान | पर्यायवाची        |
    | ---------------- | --------------- |
    | मिनट           | मिनट, मिनटों |
    | सेकंड           | सेकंड, सेकंडों |

### कार्य - भाषा-समझ मॉडल में इरादे जोड़ें

1. टैब में से *Intents* चुनें और नया इरादा बनाने के लिए **Create** बटन चुनें। इस इरादे का नाम रखें `set timer`.

1. उदाहरणों में मिनटों, सेकंडों और मिनट-सेकंड के संयुक्त उपयोग से टाइमर सेट करने के अलग-अलग तरीके दर्ज करें। उदाहरण:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    संख्याओं को शब्दों और अंकों, दोनों रूपों में लिखें, ताकि मॉडल दोनों तरीकों को संभालना सीख सके।

1. हर उदाहरण दर्ज करते समय, LUIS एंटिटी पहचानना शुरू करेगा और जो एंटिटी उसे मिलेंगी, उन्हें रेखांकित करके लेबल करेगा।

    ![LUIS द्वारा संख्याओं और समय की इकाइयों को रेखांकित किए गए उदाहरण](../../../../../translated_images/hi/luis-intent-examples.25716580b2d2723c.webp)

### कार्य - मॉडल को प्रशिक्षित करें और उसका परीक्षण करें

1. एंटिटी और इरादे कॉन्फ़िगर हो जाने के बाद, आप मॉडल को प्रशिक्षित करने के लिए ऊपर के मेनू में मौजूद **Train** बटन का उपयोग कर सकते हैं। इस बटन को चुनें और मॉडल कुछ सेकंड में प्रशिक्षित हो जाना चाहिए। प्रशिक्षण के दौरान बटन धूसर हो जाएगा और पूरा होने पर फिर से सक्रिय हो जाएगा।

1. ऊपर के मेनू में **Test** बटन चुनकर भाषा-समझ मॉडल का परीक्षण करें। उदाहरण के लिए, ऐसा टेक्स्ट दर्ज करें: `set a timer for 5 minutes and 4 seconds` और Return दबाएँ। वाक्य उस टेक्स्ट बॉक्स के नीचे एक बॉक्स में दिखाई देगा जिसमें आपने इसे टाइप किया था, और उसके नीचे *शीर्ष इरादा*, या सबसे अधिक संभावना वाला पहचाना गया इरादा दिखाई देगा। यह `set timer`होना चाहिए। इरादे के नाम के बाद यह संभावना दी जाएगी कि पहचाना गया इरादा सही है।

1. चुनें **Inspect** विकल्प चुनकर परिणामों का विवरण देखें। आपको सबसे अधिक स्कोर वाला इरादा, उसकी प्रतिशत संभावना और पहचानी गई एंटिटी की सूचियाँ दिखाई देंगी।

1. बंद करें *Test* परीक्षण पूरा होने पर पैनल बंद कर दें।

### कार्य - मॉडल प्रकाशित करें

कोड से इस मॉडल का उपयोग करने के लिए, आपको इसे प्रकाशित करना होगा। LUIS से प्रकाशित करते समय, आप परीक्षण के लिए स्टेजिंग परिवेश या पूरी रिलीज़ के लिए प्रोडक्शन परिवेश चुन सकते हैं। इस पाठ के लिए स्टेजिंग परिवेश पर्याप्त है।

1. LUIS पोर्टल में, ऊपर के मेनू से **Publish** बटन चुनें।

1. सुनिश्चित करें कि *Staging slot* चुना गया है, फिर **Done**. चुनें। ऐप प्रकाशित होने पर आपको एक सूचना दिखाई देगी।

1. आप curl का उपयोग करके इसका परीक्षण कर सकते हैं। curl कमांड बनाने के लिए आपको तीन मान चाहिए—एंडपॉइंट, एप्लिकेशन ID (App ID) और API कुंजी। इन्हें ऊपर के मेनू से चुने जा सकने वाले **MANAGE** टैब से प्राप्त किया जा सकता है।

    1. अनुभाग में *Settings* से App ID कॉपी करें।

    1. अनुभाग में *Azure Resources* चुनें *Authoring Resource*, और *Primary Key* तथा *Endpoint URL*

1. अपने कमांड प्रॉम्प्ट या टर्मिनल में निम्नलिखित curl कमांड चलाएँ:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Replace `<endpoint url>` को *Azure Resources* अनुभाग से मिले Endpoint URL से बदलें।

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. इस कॉल का आउटपुट एक JSON दस्तावेज़ होगा, जिसमें क्वेरी, शीर्ष इंटेंट और प्रकार के अनुसार विभाजित एंटिटी की सूची का विवरण होगा।

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    ऊपर दिया गया JSON, `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## भाषा समझने वाले मॉडल का उपयोग करें

प्रकाशित होने के बाद, LUIS मॉडल को कोड से कॉल किया जा सकता है। पिछले पाठों में, आपने क्लाउड सेवाओं के साथ संचार संभालने के लिए IoT Hub का उपयोग किया है—टेलीमेट्री भेजने और कमांड सुनने के लिए। यह प्रक्रिया बहुत एसिंक्रोनस है: टेलीमेट्री भेजने के बाद आपका कोड जवाब का इंतज़ार नहीं करता, और अगर क्लाउड सेवा बंद हो, तो आपको इसका पता भी नहीं चलेगा।

स्मार्ट टाइमर के लिए, हमें तुरंत जवाब चाहिए, ताकि हम उपयोगकर्ता को बता सकें कि टाइमर सेट हो गया है या उन्हें सूचित कर सकें कि क्लाउड सेवाएँ उपलब्ध नहीं हैं। ऐसा करने के लिए, हमारा IoT डिवाइस IoT Hub पर निर्भर रहने के बजाय सीधे किसी वेब एंडपॉइंट को कॉल करेगा।

IoT डिवाइस से LUIS को कॉल करने के बजाय, आप एक अलग प्रकार के ट्रिगर—HTTP ट्रिगर—के साथ सर्वरलेस कोड का उपयोग कर सकते हैं। इससे आपका फ़ंक्शन ऐप REST अनुरोधों को सुन सकता है और उनका जवाब दे सकता है। यह फ़ंक्शन एक REST एंडपॉइंट होगा, जिसे आपका डिवाइस कॉल कर सकता है।

> 💁 हालाँकि आप अपने IoT डिवाइस से सीधे LUIS को कॉल कर सकते हैं, लेकिन सर्वरलेस कोड जैसी किसी चीज़ का उपयोग करना बेहतर है। इस तरह, जब आप कॉल किए जाने वाले LUIS ऐप को बदलना चाहें—उदाहरण के लिए, बेहतर मॉडल को प्रशिक्षित करने या किसी दूसरी भाषा में मॉडल को प्रशिक्षित करने पर—तो आपको केवल अपना क्लाउड कोड अपडेट करना होगा, संभावित रूप से हज़ारों या लाखों IoT डिवाइस पर कोड फिर से डिप्लॉय नहीं करना पड़ेगा।

### कार्य - सर्वरलेस फ़ंक्शन ऐप बनाएँ

1. नाम से Azure Functions ऐप बनाएँ `smart-timer-trigger`, और इसे VS Code में खोलें

1. इस ऐप में नाम का HTTP ट्रिगर जोड़ें `speech-trigger` VS Code टर्मिनल के भीतर से निम्न कमांड का उपयोग करके:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    इससे नाम का HTTP ट्रिगर बनेगा `text-to-timer`.

1. फ़ंक्शन ऐप चलाकर HTTP ट्रिगर की जाँच करें। इसके चलने पर, आउटपुट में एंडपॉइंट सूचीबद्ध दिखाई देगा:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    इसे जाँचने के लिए, [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL को अपने ब्राउज़र में खोलें।

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### कार्य - भाषा समझने वाले मॉडल का उपयोग करें

1. LUIS के लिए SDK, Pip पैकेज के माध्यम से उपलब्ध है। इस पैकेज की निर्भरता जोड़ने के लिए, `requirements.txt` फ़ाइल में निम्न पंक्ति जोड़ें:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. सुनिश्चित करें कि VS Code टर्मिनल में वर्चुअल एनवायरनमेंट सक्रिय हो, और Pip पैकेज इंस्टॉल करने के लिए निम्न कमांड चलाएँ:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 अगर आपको त्रुटियाँ मिलती हैं, तो आपको निम्न कमांड से pip अपग्रेड करना पड़ सकता है:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. में नई प्रविष्टियाँ जोड़ें `local.settings.json` फ़ाइल में, LUIS पोर्टल के **MANAGE** टैब के

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    को इससे बदलें `<endpoint url>` जो *Azure Resources* अनुभाग से है, **MANAGE** टैब में। यह होगा `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. निम्न इम्पोर्ट को `__init__.py` फ़ाइल में जोड़ें:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    इससे LUIS के साथ इंटरैक्ट करने वाली लाइब्रेरी के साथ-साथ कुछ सिस्टम लाइब्रेरी भी इम्पोर्ट होती हैं।

1. की सामग्री हटाएँ `main` मेथड से, और निम्न कोड जोड़ें:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    यह आपके द्वारा `local.settings.json` फ़ाइल में अपने LUIS ऐप के लिए जोड़े गए मान लोड करता है, आपकी API कुंजी से क्रेडेंशियल ऑब्जेक्ट बनाता है, फिर आपके LUIS ऐप के साथ इंटरैक्ट करने के लिए LUIS क्लाइंट ऑब्जेक्ट बनाता है।

1. इस HTTP ट्रिगर को कॉल करते समय समझे जाने वाला टेक्स्ट JSON के रूप में पास किया जाएगा, जिसमें टेक्स्ट नाम की प्रॉपर्टी में होगा `text`. निम्न कोड HTTP अनुरोध के बॉडी से मान निकालता है और उसे कंसोल में लॉग करता है। यह कोड `main` फ़ंक्शन में जोड़ें:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. LUIS से प्रेडिक्शन का अनुरोध, प्रेडिक्शन अनुरोध भेजकर किया जाता है—यह एक JSON दस्तावेज़ है जिसमें प्रेडिक्ट किए जाने वाला टेक्स्ट होता है। इसे निम्न कोड से बनाएँ:

    ```python
    prediction_request = { 'query' : text }
    ```

1. इसके बाद यह अनुरोध LUIS को भेजा जा सकता है, उस स्टेजिंग स्लॉट का उपयोग करके जिसमें आपका ऐप प्रकाशित किया गया था:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. प्रेडिक्शन रिस्पॉन्स में शीर्ष इंटेंट—यानी सबसे अधिक प्रेडिक्शन स्कोर वाला इंटेंट—और एंटिटी शामिल होती हैं। यदि शीर्ष इंटेंट `set timer`है, तो टाइमर के लिए आवश्यक समय निकालने हेतु एंटिटी पढ़ी जा सकती हैं:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    में `number` एंटिटी संख्याओं की एक ऐरे होंगी। उदाहरण के लिए, अगर आपने कहा *"चार मिनट 17 सेकंड का टाइमर सेट करें."*, तो `number` ऐरे में 2 पूर्णांक होंगे - 4 और 17।

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    यह कोड सेकंड में टाइमर के कुल समय के लिए काउंट भी तय करता है। इसे एंटिटी के मानों से भरा जाएगा।

1. एंटिटी आपस में लिंक नहीं होतीं, लेकिन हम उनके बारे में कुछ अनुमान लगा सकते हैं। वे बोले जाने के क्रम में होंगी, इसलिए ऐरे में उनकी स्थिति से यह निर्धारित किया जा सकता है कि कौन-सी संख्या किस समय इकाई से मेल खाती है। उदाहरण के लिए:

    * *"30 सेकंड का टाइमर सेट करें"* - इसमें एक संख्या होगी, `30`और एक समय इकाई होगी, `second` इसलिए एकमात्र संख्या, एकमात्र समय इकाई से मेल खाएगी।
    * *"2 मिनट और 30 सेकंड का टाइमर सेट करें"* - इसमें दो संख्याएँ होंगी, `2` और `30`, और दो समय इकाइयाँ होंगी, `minute` और `second` इसलिए पहली संख्या पहली समय इकाई के लिए होगी (2 मिनट), और दूसरी संख्या दूसरी समय इकाई के लिए होगी (30 सेकंड).

    निम्न कोड संख्या वाली एंटिटी में आइटम की संख्या प्राप्त करता है और उसका उपयोग हर ऐरे से पहला आइटम, फिर दूसरा और इसी तरह आगे निकालने के लिए करता है। इसे `if` ब्लॉक के भीतर जोड़ें।

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    के लिए *"चार मिनट 17 सेकंड का टाइमर सेट करें."*, यह दो बार लूप करेगा, जिससे निम्न मान मिलेंगे:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. इस लूप के भीतर, संख्या और समय इकाई का उपयोग करके टाइमर का कुल समय गणना करें—हर मिनट के लिए 60 सेकंड और सेकंड के लिए दी गई संख्या जोड़ें।

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. एंटिटी के इस लूप के बाहर, टाइमर का कुल समय लॉग करें:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. फ़ंक्शन से सेकंड की संख्या HTTP रिस्पॉन्स के रूप में लौटानी होगी। `if` ब्लॉक के अंत में, निम्न जोड़ें:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    यह कोड टाइमर के कुल सेकंड वाला पेलोड बनाता है, उसे JSON स्ट्रिंग में बदलता है और 200 स्टेटस कोड वाले HTTP परिणाम के रूप में लौटाता है, जिसका अर्थ है कि कॉल सफल रही।

1. अंत में, `if` ब्लॉक के बाहर, अगर इंटेंट की पहचान नहीं हुई हो, तो एरर कोड लौटाएँ:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404, *नहीं मिला*.

1. फ़ंक्शन ऐप चलाएँ और curl का उपयोग करके उसका परीक्षण करें।

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    को इससे बदलें `<text>` अपने अनुरोध के टेक्स्ट से, उदाहरण के लिए `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    curl को कॉल करने पर निम्न आउटपुट मिलेगा:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    टाइमर के सेकंड की संख्या `"seconds"` मान में है।

> 💁 यह कोड आप [कोड/फ़ंक्शन्स](../../../../../6-consumer/lessons/2-language-understanding/code/functions) फ़ोल्डर में पा सकते हैं।

### कार्य - अपने IoT डिवाइस के लिए फ़ंक्शन उपलब्ध कराएँ

1. आपके IoT डिवाइस को आपका REST एंडपॉइंट कॉल करने के लिए उसका URL जानना होगा। पहले इसे एक्सेस करते समय, आपने `localhost`का उपयोग किया था, जो आपकी स्थानीय मशीन पर REST एंडपॉइंट एक्सेस करने का एक शॉर्टकट है। अपने IoT डिवाइस को एक्सेस देने के लिए, आपको या तो क्लाउड पर प्रकाशित करना होगा या स्थानीय रूप से एक्सेस करने के लिए अपना IP पता प्राप्त करना होगा।

    > ⚠️ अगर आप Wio Terminal का उपयोग कर रहे हैं, तो फ़ंक्शन ऐप को स्थानीय रूप से चलाना आसान है, क्योंकि इसमें कुछ लाइब्रेरी पर निर्भरता होगी, जिसके कारण आप फ़ंक्शन ऐप को पहले की तरह डिप्लॉय नहीं कर पाएँगे। फ़ंक्शन ऐप को स्थानीय रूप से चलाएँ और अपने कंप्यूटर के IP पते के ज़रिए उसे एक्सेस करें। अगर आप क्लाउड पर डिप्लॉय करना चाहते हैं, तो ऐसा करने का तरीका बाद के पाठ में बताया जाएगा।

    * Functions ऐप प्रकाशित करें - अपने Functions ऐप को क्लाउड पर प्रकाशित करने के लिए पिछले पाठों के निर्देशों का पालन करें। प्रकाशित होने के बाद, URL यह होगा `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, जहाँ `<APP_NAME>` आपके Functions ऐप का नाम होगा। अपनी स्थानीय सेटिंग्स भी प्रकाशित करना सुनिश्चित करें।

      HTTP ट्रिगर, डिफ़ॉल्ट रूप से फ़ंक्शन ऐप कुंजी से सुरक्षित होते हैं। यह कुंजी पाने के लिए, निम्न कमांड चलाएँ:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      का मान कॉपी करें `default` प्रविष्टि को `functionKeys` अनुभाग से।

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      इस कुंजी को URL में क्वेरी पैरामीटर के रूप में जोड़ना होगा, इसलिए अंतिम URL यह होगा `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, जहाँ `<APP_NAME>` आपके Functions ऐप का नाम होगा, और  `<FUNCTION_KEY>` आपकी डिफ़ॉल्ट फ़ंक्शन कुंजी होगी।

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. curl का उपयोग करके endpoint तक पहुँचकर उसका परीक्षण करें।

---

## 🚀 चुनौती

एक ही चीज़ का अनुरोध करने के कई तरीके हो सकते हैं, जैसे टाइमर सेट करना। ऐसा करने के अलग-अलग तरीकों के बारे में सोचें और उन्हें अपने LUIS ऐप में उदाहरणों के रूप में इस्तेमाल करें। इन्हें आज़माकर देखें कि आपका मॉडल टाइमर सेट करने के अलग-अलग अनुरोधों को कितनी अच्छी तरह संभाल सकता है।

## व्याख्यान के बाद की प्रश्नोत्तरी

[व्याख्यान के बाद की प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## समीक्षा और स्व-अध्ययन

* पर LUIS और इसकी क्षमताओं के बारे में और पढ़ें [भाषा समझ (LUIS) Microsoft Docs पर दस्तावेज़ पृष्ठ](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* पर भाषा समझ के बारे में और पढ़ें [विकिपीडिया का प्राकृतिक-भाषा समझ पृष्ठ](https://wikipedia.org/wiki/Natural-language_understanding)
* में HTTP ट्रिगर्स के बारे में और पढ़ें [Microsoft Docs पर Azure Functions HTTP ट्रिगर दस्तावेज़](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## असाइनमेंट

[टाइमर रद्द करें](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->