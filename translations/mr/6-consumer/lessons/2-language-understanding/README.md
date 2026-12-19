# भाषा समजून घ्या

![या धड्याचा स्केच-नोटमधील आढावा](../../../../../translated_images/mr/lesson-22.6148ea28500d9e00.webp)

> स्केच-नोटचे श्रेय [नित्या नरसिम्हन](https://github.com/nitya). मोठ्या आवृत्तीसाठी प्रतिमेवर क्लिक करा.

## पूर्व-धडा प्रश्नमंजुषा

[पूर्व-धडा प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## परिचय

मागील धड्यात तुम्ही भाषणाचे मजकुरात रूपांतर केले. स्मार्ट टाइमर प्रोग्राम करण्यासाठी याचा वापर करायचा असेल, तर तुमच्या कोडला काय म्हटले गेले हे समजणे आवश्यक असेल. वापरकर्ता "Set a 3 minute timer" यांसारखे ठरावीक वाक्य बोलेल असे तुम्ही गृहीत धरून, टाइमरचा कालावधी काढण्यासाठी त्या वाक्याचे विश्लेषण करू शकता; पण हे वापरण्यास फार सोयीचे नाही. वापरकर्त्याने "Set a timer for 3 minutes" असे म्हटले, तर तुम्हाला किंवा मला त्याचा अर्थ समजेल, पण तुमच्या कोडला समजणार नाही. तो ठरावीक वाक्याची अपेक्षा करेल.

इथे भाषा समजून घेण्याची प्रक्रिया उपयोगी ठरते. मजकुराचा अर्थ लावण्यासाठी आणि आवश्यक तपशील परत देण्यासाठी AI मॉडेल्सचा वापर केला जातो. उदाहरणार्थ, "Set a 3 minute timer" आणि "Set a timer for 3 minutes" या दोन्ही वाक्यांवरून 3 मिनिटांचा टाइमर हवा आहे हे समजणे.

या धड्यात तुम्ही भाषा समजून घेणाऱ्या मॉडेल्सविषयी, ती कशी तयार करायची, प्रशिक्षित करायची आणि तुमच्या कोडमधून वापरायची हे शिकाल.

या धड्यात आपण पुढील विषय पाहू:

* [भाषा समजून घेणे](#language-understanding)
* [भाषा समजून घेणारे मॉडेल तयार करणे](#create-a-language-understanding-model)
* [इंटेंट आणि एंटिटी](#intents-and-entities)
* [भाषा समजून घेणारे मॉडेल वापरणे](#use-the-language-understanding-model)

## भाषा समजून घेणे

मानव शेकडो हजारो वर्षांपासून संवाद साधण्यासाठी भाषेचा वापर करत आहेत. आपण शब्द, आवाज किंवा कृतींद्वारे संवाद साधतो आणि बोललेले समजतो—शब्द, आवाज किंवा कृतींचा अर्थच नव्हे, तर त्यांचा संदर्भही. आपण प्रामाणिकपणा आणि उपरोध ओळखतो; त्यामुळे आवाजाच्या लकबीवरून तेच शब्द वेगवेगळे अर्थ व्यक्त करू शकतात.

✅ अलीकडे तुम्ही केलेल्या काही संभाषणांचा विचार करा. संदर्भाची गरज असल्यामुळे त्या संभाषणातील किती भाग संगणकाला समजणे कठीण जाईल?

भाषा समजून घेणे, ज्याला नैसर्गिक-भाषा आकलन असेही म्हणतात, हे नैसर्गिक-भाषा प्रक्रिया नावाच्या कृत्रिम बुद्धिमत्तेच्या क्षेत्राचा भाग आहे (किंवा NLP), आणि त्यात वाचन-आकलनाचा समावेश होतो; म्हणजे शब्द किंवा वाक्यांतील तपशील समजून घेण्याचा प्रयत्न. तुम्ही Alexa किंवा Siri यांसारखा व्हॉइस असिस्टंट वापरत असाल, तर तुम्ही भाषा समजून घेण्याच्या सेवा वापरल्या आहेत. या पडद्यामागील AI सेवा "Alexa, play the latest album by Taylor Swift" याचे रूपांतर माझ्या मुलीने दिवाणखान्यात तिच्या आवडत्या गाण्यांवर नाचण्यात करतात.

> 💁 संगणकाने कितीही प्रगती केली असली, तरी मजकूर खऱ्या अर्थाने समजून घेण्यासाठी त्यांना अजून बराच पल्ला गाठायचा आहे. संगणकांच्या संदर्भात भाषा समजून घेणे म्हटल्यावर, मानवी संवादाइतकी प्रगत गोष्ट अभिप्रेत नाही; तर काही शब्द घेऊन त्यातून महत्त्वाचे तपशील काढणे अभिप्रेत आहे.

माणूस म्हणून आपण फारसा विचार न करता भाषा समजतो. मी दुसऱ्या माणसाला "play the latest album by Taylor Swift" असे सांगितले, तर मला काय म्हणायचे आहे हे त्याला सहज समजेल. संगणकासाठी हे अधिक कठीण आहे. त्याला भाषणातून मजकुरात रूपांतरित केलेले शब्द घ्यावे लागतील आणि पुढील माहिती शोधावी लागेल:

* संगीत वाजवणे आवश्यक आहे
* हे संगीत Taylor Swift या कलाकाराचे आहे
* विशिष्ट संगीत म्हणजे क्रमाने असलेल्या अनेक ट्रॅक्सचा संपूर्ण अल्बम आहे
* Taylor Swift चे अनेक अल्बम आहेत, त्यामुळे ते कालक्रमानुसार लावावे लागतील आणि सर्वात अलीकडे प्रकाशित झालेला अल्बम हवा आहे

✅ कॉफी मागवताना किंवा कुटुंबातील एखाद्या सदस्याला एखादी वस्तू देण्यास सांगताना तुम्ही बोललेली इतर वाक्ये आठवा. वाक्य समजून घेण्यासाठी संगणकाला कोणती माहिती काढावी लागेल, याचे भाग करून पाहा.

भाषा समजून घेणारी मॉडेल्स ही भाषेतून विशिष्ट तपशील काढण्यासाठी प्रशिक्षित केलेली AI मॉडेल्स असतात. त्यानंतर ट्रान्सफर लर्निंग वापरून त्यांना विशिष्ट कामांसाठी प्रशिक्षित केले जाते—जसे तुम्ही चित्रांच्या छोट्या संचाचा वापर करून Custom Vision मॉडेल प्रशिक्षित केले होते. तुम्ही एखादे मॉडेल घेऊन, त्याला समजून घ्यायचा असलेला मजकूर वापरून प्रशिक्षित करू शकता.

## भाषा समजून घेणारे मॉडेल तयार करा

![LUIS लोगो](../../../../../translated_images/mr/luis-logo.5cb4f3e88c020ee6.webp)

तुम्ही Microsoft च्या Cognitive Services चा भाग असलेल्या LUIS या भाषा-आकलन सेवेद्वारे भाषा समजून घेणारी मॉडेल्स तयार करू शकता.

### कार्य - ऑथरिंग रिसोर्स तयार करा

LUIS वापरण्यासाठी तुम्हाला ऑथरिंग रिसोर्स तयार करावा लागेल.

1. तुमच्या `smart-timer` रिसोर्स ग्रुपमध्ये ऑथरिंग रिसोर्स तयार करण्यासाठी पुढील कमांड वापरा:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    याऐवजी `<location>` रिसोर्स ग्रुप तयार करताना तुम्ही वापरलेले स्थान द्या.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > वेगळा प्रदेश निवडा.

    This will create a free-tier LUIS authoring resource.

### कार्य - भाषा समजून घेणारे अॅप तयार करा

1. तुमच्या ब्राउझरमध्ये LUIS पोर्टल [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) येथे उघडा आणि Azure साठी आतापर्यंत वापरलेल्या त्याच खात्याने साइन इन करा.

1. संवादातील सूचनांचे पालन करून तुमची Azure सदस्यता निवडा, त्यानंतर नुकताच तयार केलेला `smart-timer-luis-authoring` रिसोर्स निवडा.

1. यादीतून *Conversation apps* निवडा आणि **New app** बटणावर क्लिक करून नवीन अॅप तयार करा. नवीन अॅपला नाव द्या `smart-timer`, आणि *Culture* तुमच्या भाषेवर सेट करा.

    > 💁 Prediction resource साठी एक फील्ड आहे. तुम्ही केवळ prediction साठी दुसरा रिसोर्स तयार करू शकता; पण मोफत ऑथरिंग रिसोर्समधून महिन्याला 1,000 predictions करता येतात, जे विकासासाठी पुरेसे असावे. त्यामुळे हे फील्ड रिकामे ठेवू शकता.

1. भाषा समजून घेणारे मॉडेल प्रशिक्षित करण्यासाठी कोणती पावले उचलावी लागतील हे समजून घेण्यासाठी, अॅप तयार केल्यानंतर दिसणारे मार्गदर्शन वाचा. झाल्यावर हे मार्गदर्शन बंद करा.

## इंटेंट आणि एंटिटी

भाषा समजून घेणे यावर आधारित आहे *इंटेंट* आणि *एंटिटी*. इंटेंट म्हणजे शब्दांचा हेतू—उदाहरणार्थ, संगीत वाजवणे, टाइमर लावणे किंवा अन्न मागवणे. एंटिटी म्हणजे इंटेंट कशाचा संदर्भ देते—उदाहरणार्थ, अल्बम, टाइमरचा कालावधी किंवा अन्नाचा प्रकार. मॉडेलने समजून घेतलेल्या प्रत्येक वाक्यात किमान एक इंटेंट आणि ऐच्छिकरीत्या एक किंवा अधिक एंटिटी असाव्यात.

काही उदाहरणे:

| वाक्य                                            | इंटेंट           | एंटिटी                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Play the latest album by Taylor Swift"             | *संगीत वाजवा*     | *Taylor Swift चा सर्वात नवीन अल्बम*         |
| "Set a 3 minute timer"                              | *टाइमर लावा*    | *3 मिनिटे*                                |
| "Cancel my timer"                                   | *टाइमर रद्द करा* | काहीही नाही                                       |
| "Order 3 large pineapple pizzas and a caesar salad" | *अन्न मागवा*     | *3 मोठे अननसाचे पिझ्झा*, *सीझर सॅलड* |

✅ तुम्ही आधी विचार केलेल्या वाक्यांमध्ये इंटेंट कोणता असेल आणि कोणत्या एंटिटी असतील?

LUIS ला प्रशिक्षित करण्यासाठी, आधी एंटिटी सेट करा. या अटींची यादी ठरावीक असू शकते किंवा मजकुरातून शिकवता येऊ शकते. उदाहरणार्थ, तुम्ही तुमच्या मेनूमधील उपलब्ध पदार्थांची ठरावीक यादी देऊ शकता आणि प्रत्येक शब्दाचे पर्याय (किंवा समानार्थी शब्द) देखील देऊ शकता; उदाहरणार्थ, *वांगी* आणि *ब्रिंजल* यांचे पर्याय म्हणून *ब्रिंजल*. LUIS मध्ये संख्या आणि स्थाने यांसारख्या आधीपासून तयार असलेल्या एंटिटीही आहेत, ज्या वापरता येतात.

टाइमर लावण्यासाठी, वेळेसाठी आधीपासून तयार असलेल्या संख्या-एंटिटी वापरणारी एक एंटिटी आणि मिनिटे व सेकंद यांसारख्या एककांसाठी दुसरी एंटिटी वापरू शकता. प्रत्येक एककासाठी एकवचनी आणि अनेकवचनी रूपे समाविष्ट करण्यासाठी अनेक पर्याय असतील—उदाहरणार्थ, minute आणि minutes.

एंटिटी निश्चित केल्यानंतर, तुम्ही इंटेंट तयार करता. तुम्ही दिलेल्या उदाहरण-वाक्यांवरून मॉडेल हे इंटेंट शिकते (ज्यांना utterances म्हणतात). उदाहरणार्थ, *टाइमर लावा* या इंटेंटसाठी तुम्ही पुढील वाक्ये देऊ शकता:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

त्यानंतर या वाक्यांतील कोणते भाग एंटिटींशी संबंधित आहेत ते LUIS ला सांगा:

![1 मिनिट आणि 12 सेकंदांसाठी टाइमर लावा या वाक्याचे एंटिटींमध्ये विभाजन](../../../../../translated_images/mr/sentence-as-intent-entities.301401696f992259.webp)

या वाक्याचा `set a timer for 1 minute and 12 seconds` इंटेंट आहे `set timer`. यात प्रत्येकी 2 मूल्ये असलेल्या 2 एंटिटीही आहेत:

|            | वेळ | एकक   |
| ---------- | ---: | ------ |
| 1 मिनिट   | 1    | मिनिट |
| 12 सेकंद | 12   | सेकंद |

चांगले मॉडेल प्रशिक्षित करण्यासाठी, एखादी व्यक्ती तीच गोष्ट विचारण्याच्या अनेक वेगवेगळ्या पद्धतींचा समावेश करणारी उदाहरण-वाक्यांची विविधता आवश्यक आहे.

> 💁 कोणत्याही AI मॉडेलप्रमाणेच, प्रशिक्षणासाठी वापरलेला डेटा जितका अधिक आणि अचूक असेल, तितके मॉडेल चांगले असेल.

✅ तीच गोष्ट विचारण्याचे कोणकोणते मार्ग तुम्ही वापरू शकता आणि ते एखाद्या माणसाला समजतील, याचा विचार करा.

### कार्य - भाषा समजून घेणाऱ्या मॉडेलमध्ये एंटिटी जोडा

टाइमरसाठी, तुम्हाला 2 एंटिटी जोडाव्या लागतील—एक वेळेच्या एककासाठी (मिनिटे किंवा सेकंद)आणि दुसरी मिनिटे किंवा सेकंद यांच्या संख्येसाठी.

LUIS पोर्टल वापरण्याच्या सूचना तुम्हाला येथे मिळतील: [Quickstart: Build your app in LUIS portal — Microsoft docs वरील दस्तऐवज](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS पोर्टलमध्ये, *Entities* टॅब निवडा आणि *number* आधीपासून तयार असलेली एंटिटी, **Add prebuilt entity** बटणावर क्लिक करून आणि नंतर यादीतून *number* निवडून जोडा.

1. वेळेच्या एककासाठी नवीन एंटिटी तयार करण्यासाठी **Create** बटण वापरा. एंटिटीला नाव द्या `time unit` आणि प्रकार *List*. असे सेट करा. यासाठी मूल्ये जोडा: `minute` आणि `second` या *Normalized values* यादीत; तसेच एकवचनी आणि अनेकवचनी रूपे *synonyms* यादीत जोडा. प्रत्येक समानार्थी शब्द जोडल्यानंतर तो यादीत समाविष्ट करण्यासाठी `return` दाबा.

    | सामान्यीकृत मूल्य | समानार्थी शब्द        |
    | ---------------- | --------------- |
    | मिनिट           | मिनिट, मिनिटे |
    | सेकंद           | सेकंद, सेकंद |

### कार्य - भाषा समजून घेणाऱ्या मॉडेलमध्ये इंटेंट जोडा

1. टॅबमधून *Intents* निवडा आणि नवीन इंटेंट तयार करण्यासाठी **Create** बटणावर क्लिक करा. या इंटेंटला नाव द्या `set timer`.

1. उदाहरणांमध्ये, मिनिटे, सेकंद आणि मिनिटे-सेकंद एकत्र वापरून टाइमर लावण्याचे वेगवेगळे मार्ग लिहा. उदाहरणे अशी असू शकतात:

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

    मॉडेलला शब्दरूपातील आणि अंकांतील संख्या हाताळायला शिकवण्यासाठी दोन्ही प्रकार आलटून-पालटून वापरा.

1. प्रत्येक उदाहरण लिहिताना, LUIS एंटिटी शोधू लागेल आणि आढळलेल्या एंटिटी अधोरेखित करून त्यांना लेबल देईल.

    ![LUIS ने संख्या आणि वेळेची एकके अधोरेखित केलेली उदाहरणे](../../../../../translated_images/mr/luis-intent-examples.25716580b2d2723c.webp)

### कार्य - मॉडेलला प्रशिक्षित करा आणि त्याची चाचणी घ्या

1. एंटिटी आणि इंटेंट कॉन्फिगर केल्यानंतर, तुम्ही मॉडेलला पुढील बटण वापरून प्रशिक्षित करू शकता: **Train** वरच्या मेनूमधील बटणावर क्लिक करा. हे बटण निवडल्यानंतर काही सेकंदांत मॉडेल प्रशिक्षित झाले पाहिजे. प्रशिक्षण सुरू असताना बटण धूसर दिसेल आणि प्रशिक्षण पूर्ण झाल्यावर पुन्हा सक्रिय होईल.

1. वरच्या मेनूमधील **Test** बटण निवडून भाषा समजून घेणाऱ्या मॉडेलची चाचणी घ्या. उदाहरणार्थ, असा मजकूर लिहा: `set a timer for 5 minutes and 4 seconds` आणि Enter दाबा. तुम्ही मजकूर लिहिलेल्या बॉक्सखाली एका बॉक्समध्ये वाक्य दिसेल. त्याखाली *सर्वाधिक गुण मिळालेला इंटेंट*, किंवा सर्वाधिक संभाव्यतेने ओळखलेला इंटेंट दिसेल. तो `set timer`असावा. इंटेंटच्या नावापुढे ओळखलेला इंटेंट बरोबर असण्याची संभाव्यता दिसेल.

1. निवडा **Inspect** परिणामांचा तपशील पाहण्यासाठी पर्याय. सर्वाधिक गुण मिळवलेला इंटेंट आणि त्याची संभाव्यता टक्केवारीत दिसेल; तसेच ओळखलेल्या एंटिटींच्या याद्याही दिसतील.

1. बंद करा *Test* चाचणी पूर्ण झाल्यावर पॅन बंद करा.

### कार्य - मॉडेल प्रकाशित करा

कोडमधून हे मॉडेल वापरण्यासाठी, ते प्रकाशित करणे आवश्यक आहे. LUIS मधून प्रकाशित करताना, चाचणीसाठी staging environment किंवा पूर्ण प्रकाशनासाठी production environment निवडता येते. या धड्यासाठी staging environment पुरेसे आहे.

1. LUIS पोर्टलमध्ये, **Publish** वरच्या मेनूमधील बटण निवडा.

1. खात्री करा की *Staging slot* निवडले आहे, नंतर **Done**. अॅप प्रकाशित झाल्यावर तुम्हाला सूचना दिसेल.

1. तुम्ही curl वापरून याची चाचणी घेऊ शकता. curl कमांड तयार करण्यासाठी तुम्हाला तीन मूल्ये लागतील—endpoint, application ID (App ID) आणि API key. ही मूल्ये वरच्या मेनूमधून निवडता येणाऱ्या **MANAGE** टॅबमध्ये मिळतील.

    1. येथील *Settings* विभागातून App ID कॉपी करा

    1. येथील *Azure Resources* विभागातून निवडा *Authoring Resource*, आणि कॉपी करा *Primary Key* आणि *Endpoint URL*

1. कमांड प्रॉम्प्ट किंवा टर्मिनलमध्ये पुढील curl कमांड चालवा:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    याऐवजी `<endpoint url>` येथील Endpoint URL वापरा *Azure Resources* विभाग.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. या कॉलचे आउटपुट एक JSON दस्तऐवज असेल, ज्यात क्वेरी, सर्वाधिक संभाव्यता असलेला इंटेंट आणि प्रकारानुसार विभागलेल्या एंटिटीजची यादी असेल.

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

    वरील JSON हे यासह क्वेरी केल्यावर मिळाले `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## भाषा समजून घेणारे मॉडेल वापरा

प्रकाशित केल्यानंतर, LUIS मॉडेलला कोडमधून कॉल करता येते. मागील धड्यांमध्ये, क्लाउड सेवांशी संवाद साधण्यासाठी, टेलिमेट्री पाठवण्यासाठी आणि कमांड ऐकण्यासाठी तुम्ही IoT Hub वापरला आहे. ही प्रक्रिया खूप असिंक्रोनस आहे — टेलिमेट्री पाठवल्यानंतर तुमचा कोड प्रतिसादाची वाट पाहत नाही आणि क्लाउड सेवा बंद असल्यास, तुम्हाला ते कळणारही नाही.

स्मार्ट टाइमरसाठी, आम्हाला लगेच प्रतिसाद हवा आहे, जेणेकरून टाइमर सेट झाला आहे हे आम्ही वापरकर्त्याला सांगू शकू किंवा क्लाउड सेवा उपलब्ध नसल्यास त्याला सूचित करू शकू. हे करण्यासाठी, IoT Hub वर अवलंबून राहण्याऐवजी आमचे IoT डिव्हाइस थेट वेब एंडपॉइंटला कॉल करेल.

IoT डिव्हाइसवरून LUIS ला कॉल करण्याऐवजी, तुम्ही वेगळ्या प्रकारच्या ट्रिगरसह सर्व्हरलेस कोड वापरू शकता — HTTP ट्रिगर. यामुळे तुमचे फंक्शन ॲप REST विनंत्या ऐकू शकते आणि त्यांना प्रतिसाद देऊ शकते. हे फंक्शन REST एंडपॉइंट असेल, ज्याला तुमचे डिव्हाइस कॉल करू शकते.

> 💁 तुम्ही तुमच्या IoT डिव्हाइसवरून थेट LUIS ला कॉल करू शकता, तरी सर्व्हरलेस कोडसारखे काहीतरी वापरणे अधिक चांगले. अशा प्रकारे, तुम्ही कॉल करत असलेले LUIS ॲप बदलायचे असल्यास — उदाहरणार्थ, अधिक चांगले मॉडेल प्रशिक्षित केल्यावर किंवा वेगळ्या भाषेतील मॉडेल प्रशिक्षित केल्यावर — तुम्हाला फक्त क्लाउडमधील कोड अपडेट करावा लागेल; संभाव्यतः हजारो किंवा लाखो IoT डिव्हाइसवर कोड पुन्हा तैनात करावा लागणार नाही.

### कार्य — सर्व्हरलेस फंक्शन्स ॲप तयार करा

1. नावाचे Azure Functions ॲप तयार करा `smart-timer-trigger`आणि ते VS Code मध्ये उघडा

1. या ॲपमध्ये नावाचा HTTP ट्रिगर जोडा `speech-trigger` VS Code टर्मिनलमध्ये खालील कमांड वापरून:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    यामुळे नावाचा HTTP ट्रिगर तयार होईल `text-to-timer`.

1. फंक्शन्स ॲप चालवून HTTP ट्रिगरची चाचणी घ्या. ते चालू झाल्यावर, आउटपुटमध्ये एंडपॉइंट दिसेल:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    हे तपासण्यासाठी, उघडा [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) तुमच्या ब्राउझरमध्ये URL.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### कार्य — भाषा समजून घेणारे मॉडेल वापरा

1. LUIS साठीचे SDK Pip पॅकेजद्वारे उपलब्ध आहे. या पॅकेजची अवलंबिता जोडण्यासाठी खालील ओळ जोडा `requirements.txt` या फाइलमध्ये:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. VS Code टर्मिनलमध्ये व्हर्च्युअल एन्व्हायर्नमेंट सक्रिय असल्याची खात्री करा आणि Pip पॅकेजेस स्थापित करण्यासाठी खालील कमांड चालवा:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 तुम्हाला त्रुटी आल्यास, खालील कमांड वापरून pip अपग्रेड करावे लागू शकते:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. यामध्ये नवीन नोंदी जोडा `local.settings.json` तुमच्या LUIS API Key, Endpoint URL आणि App ID साठीच्या फाइलमध्ये **MANAGE** LUIS पोर्टलच्या टॅबमधून:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    बदला `<endpoint url>` याने, येथील Endpoint URL वापरून *Azure Resources* विभागातील **MANAGE** टॅब. हे असे असेल `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. यामध्ये खालील imports जोडा `__init__.py` फाइलमध्ये:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    यामुळे काही सिस्टम लायब्ररी, तसेच LUIS शी संवाद साधण्यासाठीच्या लायब्ररी इम्पोर्ट होतात.

1. मधील मजकूर हटवा `main` मेथड आणि खालील कोड जोडा:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    यामुळे तुम्ही तुमच्या LUIS ॲपसाठी जोडलेली मूल्ये लोड होतात `local.settings.json` फाइलमधून, तुमची API key वापरून credentials ऑब्जेक्ट तयार होते आणि त्यानंतर तुमच्या LUIS ॲपशी संवाद साधण्यासाठी LUIS client ऑब्जेक्ट तयार होते.

1. हा HTTP ट्रिगर समजून घ्यायचा मजकूर JSON स्वरूपात देऊन कॉल केला जाईल; मजकूर नावाच्या प्रॉपर्टीमध्ये असेल `text`. खालील कोड HTTP विनंतीच्या बॉडीमधून मूल्य काढतो आणि कन्सोलमध्ये त्याची नोंद करतो. हा कोड जोडा `main` फंक्शनमध्ये:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. LUIS कडून अंदाज मागवण्यासाठी prediction request पाठवली जाते — म्हणजे अंदाज लावायचा मजकूर असलेला JSON दस्तऐवज. खालील कोड वापरून हा दस्तऐवज तयार करा:

    ```python
    prediction_request = { 'query' : text }
    ```

1. त्यानंतर ही विनंती LUIS ला पाठवता येते; त्यासाठी तुमचे ॲप ज्या staging slot मध्ये प्रकाशित केले होते तो वापरा:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. अंदाजाच्या प्रतिसादात सर्वाधिक स्कोअर असलेला सर्वाधिक संभाव्यता असलेला इंटेंट आणि त्यासोबत एंटिटीज असतात. सर्वाधिक संभाव्यता असलेला इंटेंट असल्यास `set timer`, तर टाइमरसाठी लागणारा वेळ मिळवण्यासाठी एंटिटीज वाचता येतात:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    एंटिटीज `number` या संख्यांचा अ‍ॅरे असतील. उदाहरणार्थ, तुम्ही असे म्हटल्यास *"चार मिनिटे आणि 17 सेकंदांचा टाइमर सेट करा."*, तर `number` अ‍ॅरेमध्ये 2 पूर्णांक असतील — 4 आणि 17.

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

    हा कोड टाइमरसाठीच्या एकूण वेळेची सेकंदांमधील गणनाही परिभाषित करतो. एंटिटीजमधील मूल्यांद्वारे ही गणना भरली जाईल.

1. एंटिटीज एकमेकांशी जोडलेल्या नसतात, पण आपण त्यांच्याबद्दल काही गृहीतके धरू शकतो. त्या बोलल्या गेलेल्या क्रमाने असतील, त्यामुळे अ‍ॅरेमधील स्थानावरून कोणती संख्या कोणत्या वेळेच्या एककाशी जुळते हे ठरवता येईल. उदाहरणार्थ:

    * *"30 सेकंदांचा टाइमर सेट करा"* — यात एक संख्या असेल, `30`आणि एक वेळेचे एकक असेल, `second` म्हणून एकच संख्या एकाच वेळेच्या एककाशी जुळेल.
    * *"2 मिनिटे आणि 30 सेकंदांचा टाइमर सेट करा"* — यात दोन संख्या असतील, `2` आणि `30`तसेच दोन वेळेची एकके असतील, `minute` आणि `second` म्हणून पहिली संख्या पहिल्या वेळेच्या एककासाठी असेल (2 मिनिटे), आणि दुसरी संख्या दुसऱ्या वेळेच्या एककासाठी असेल (30 सेकंद).

    खालील कोड संख्या एंटिटीजमधील घटकांची संख्या मिळवतो आणि प्रत्येक अ‍ॅरेमधून पहिला घटक, त्यानंतर दुसरा आणि असेच पुढे काढतो. हे कोड यामध्ये जोडा `if` ब्लॉकमध्ये.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    यासाठी *"चार मिनिटे आणि 17 सेकंदांचा टाइमर सेट करा."*, याची दोनदा पुनरावृत्ती होईल आणि खालील मूल्ये मिळतील:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. या लूपमध्ये, संख्या आणि वेळेचे एकक वापरून टाइमरसाठीची एकूण वेळ मोजा; प्रत्येक मिनिटासाठी 60 सेकंद आणि सेकंदांसाठी संबंधित सेकंदांची संख्या जोडा.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. एंटिटीजमधून जाणाऱ्या या लूपच्या बाहेर, टाइमरसाठीच्या एकूण वेळेची नोंद करा:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. सेकंदांची संख्या फंक्शनमधून HTTP प्रतिसाद म्हणून परत करणे आवश्यक आहे. शेवटी `if` ब्लॉकमध्ये, खालील जोडा:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    हा कोड टाइमरसाठीच्या एकूण सेकंदांची संख्या असलेला payload तयार करतो, त्याचे JSON स्ट्रिंगमध्ये रूपांतर करतो आणि 200 स्टेटस कोडसह HTTP निकाल म्हणून परत करतो; याचा अर्थ कॉल यशस्वी झाला.

1. शेवटी, `if` ब्लॉकच्या बाहेर, इंटेंट ओळखला गेला नसल्यास त्रुटी कोड परत करा:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 हा यासाठीचा स्टेटस कोड आहे *सापडले नाही*.

1. फंक्शन ॲप चालवा आणि curl वापरून त्याची चाचणी घ्या.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    बदला `<text>` तुमच्या विनंतीच्या मजकुराने, उदाहरणार्थ `set a 2 minutes 27 second timer`.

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

    curl कॉल खालील प्रतिसाद देईल:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    टाइमरसाठीच्या सेकंदांची संख्या या `"seconds"` मूल्यात आहे.

> 💁 हा कोड तुम्हाला येथे मिळेल [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) फोल्डरमध्ये.

### कार्य — तुमचे फंक्शन IoT डिव्हाइससाठी उपलब्ध करा

1. तुमच्या IoT डिव्हाइसला तुमच्या REST एंडपॉइंटला कॉल करण्यासाठी त्याचा URL माहीत असणे आवश्यक आहे. तुम्ही यापूर्वी तो वापरताना `localhost`वापरले होते; हा तुमच्या स्थानिक मशीनवरील REST एंडपॉइंटना ॲक्सेस करण्याचा शॉर्टकट आहे. तुमच्या IoT डिव्हाइसला ॲक्सेस देण्यासाठी, तुम्हाला ते क्लाउडवर प्रकाशित करावे लागेल किंवा स्थानिकरित्या ॲक्सेस करण्यासाठी तुमचा IP पत्ता मिळवावा लागेल.

    > ⚠️ तुम्ही Wio Terminal वापरत असल्यास, फंक्शन ॲप स्थानिकरित्या चालवणे सोपे आहे; कारण लायब्ररींवरील अवलंबितेमुळे तुम्ही फंक्शन ॲप पूर्वीप्रमाणे तैनात करू शकणार नाही. फंक्शन ॲप स्थानिकरित्या चालवा आणि तुमच्या संगणकाच्या IP पत्त्याद्वारे त्याला ॲक्सेस करा. तुम्हाला ते क्लाउडवर तैनात करायचे असल्यास, ते कसे करायचे याची माहिती पुढील धड्यात दिली जाईल.

    * Functions ॲप प्रकाशित करा — तुमचे फंक्शन ॲप क्लाउडवर प्रकाशित करण्यासाठी मागील धड्यांमधील सूचना पाळा. प्रकाशित झाल्यावर, URL असेल `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, जिथे `<APP_NAME>` हे तुमच्या फंक्शन ॲपचे नाव असेल. तुमची स्थानिक सेटिंग्जही प्रकाशित करण्याची खात्री करा.

      HTTP ट्रिगर वापरताना, ते डीफॉल्टनुसार फंक्शन ॲप कीने सुरक्षित केलेले असतात. ही की मिळवण्यासाठी, खालील कमांड चालवा:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      याचे मूल्य कॉपी करा `default` नोंद येथून `functionKeys` विभाग.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      ही की URL मध्ये क्वेरी पॅरामीटर म्हणून जोडावी लागेल, त्यामुळे अंतिम URL असा असेल `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, जिथे `<APP_NAME>` हे तुमच्या फंक्शन ॲपचे नाव असेल आणि  `<FUNCTION_KEY>` ही तुमची डीफॉल्ट फंक्शन की असेल.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. curl वापरून त्यात प्रवेश करून एंडपॉइंटची चाचणी घ्या.

---

## 🚀 आव्हान

टायमर सेट करण्यासारखीच विनंती करण्याचे अनेक मार्ग आहेत. हे करण्याचे वेगवेगळे मार्ग विचारात घ्या आणि त्यांची उदाहरणे तुमच्या LUIS अॅपमध्ये वापरा. तुमचे मॉडेल टायमर सेट करण्याच्या अनेक पद्धती किती चांगल्या प्रकारे हाताळते हे पाहण्यासाठी त्यांची चाचणी घ्या.

## व्याख्यानानंतरची प्रश्नमंजुषा

[व्याख्यानानंतरची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## उजळणी आणि स्व-अभ्यास

* LUIS आणि त्याच्या क्षमतांबद्दल अधिक वाचा [भाषा आकलन (LUIS) Microsoft Docs वरील दस्तऐवजीकरण पृष्ठावर](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* भाषा आकलनाबद्दल अधिक वाचा [विकिपीडियावरील नैसर्गिक-भाषा आकलन पृष्ठावर](https://wikipedia.org/wiki/Natural-language_understanding)
* HTTP ट्रिगर्सबद्दल अधिक वाचा [Microsoft Docs वरील Azure Functions HTTP ट्रिगर दस्तऐवजीकरणात](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## असाइनमेंट

[टायमर रद्द करा](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->