# अपने फ्रूट डिटेक्टर को एज पर चलाएँ

![इस पाठ का स्केचनोट अवलोकन](../../../../../translated_images/hi/lesson-17.bc333c3c35ba8e42.webp)

> स्केचनोट बनाया है [Nitya Narasimhan](https://github.com/nitya)। बड़े संस्करण के लिए छवि पर क्लिक करें।

यह वीडियो IoT डिवाइसों पर इमेज क्लासिफ़ायर चलाने का अवलोकन देता है—यह विषय इस पाठ में शामिल है।

[![Azure IoT Edge पर Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## पाठ-पूर्व क्विज़

[पाठ-पूर्व क्विज़](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## परिचय

पिछले पाठ में आपने अपने इमेज क्लासिफ़ायर का उपयोग करके पके और कच्चे फलों का वर्गीकरण किया था। इसके लिए आपके IoT डिवाइस के कैमरे से ली गई छवि इंटरनेट के ज़रिए क्लाउड सेवा को भेजी गई थी। इन अनुरोधों में समय लगता है, पैसे खर्च होते हैं और आपके द्वारा इस्तेमाल किए जा रहे छवि डेटा के प्रकार के आधार पर, इनसे गोपनीयता संबंधी समस्याएँ भी हो सकती हैं।

इस पाठ में आप सीखेंगे कि मशीन लर्निंग (ML) मॉडल को एज पर—यानी क्लाउड के बजाय अपने नेटवर्क पर चलने वाले IoT डिवाइसों पर—कैसे चलाया जाता है। आप एज कंप्यूटिंग और क्लाउड कंप्यूटिंग के फ़ायदे और नुकसान, अपने AI मॉडल को एज पर डिप्लॉय करने का तरीका और अपने IoT डिवाइस से उस तक पहुँचने का तरीका सीखेंगे।

इस पाठ में हम इन विषयों को कवर करेंगे:

* [एज कंप्यूटिंग](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge डिवाइस रजिस्टर करना](#register-an-iot-edge-device)
* [IoT Edge डिवाइस सेट अप करना](#set-up-an-iot-edge-device)
* [अपना मॉडल एक्सपोर्ट करना](#export-your-model)
* [डिप्लॉयमेंट के लिए अपना कंटेनर तैयार करना](#prepare-your-container-for-deployment)
* [अपना कंटेनर डिप्लॉय करना](#deploy-your-container)
* [अपने IoT Edge डिवाइस का उपयोग करना](#use-your-iot-edge-device)

## एज कंप्यूटिंग

एज कंप्यूटिंग में IoT डेटा को संसाधित करने वाले कंप्यूटरों को उस जगह के जितना संभव हो सके पास रखा जाता है जहाँ डेटा बनाया जाता है। इस प्रोसेसिंग को क्लाउड में करने के बजाय, क्लाउड के किनारे—यानी आपके आंतरिक नेटवर्क—में किया जाता है।

![एक आर्किटेक्चर आरेख जिसमें क्लाउड में इंटरनेट सेवाएँ और स्थानीय नेटवर्क पर IoT डिवाइस दिखाए गए हैं](../../../../../translated_images/hi/cloud-without-edge.b4da641f6022c95e.webp)

अब तक के पाठों में, आपके डिवाइस डेटा एकत्र करके विश्लेषण के लिए क्लाउड पर भेजते रहे हैं, जहाँ सर्वरलेस फ़ंक्शन या AI मॉडल चलाए जाते हैं।

![एक आर्किटेक्चर आरेख जिसमें स्थानीय नेटवर्क पर IoT डिवाइस एज डिवाइसों से जुड़े हैं और वे एज डिवाइस क्लाउड से जुड़े हैं](../../../../../translated_images/hi/cloud-with-edge.1e26462c62c126fe.webp)

एज कंप्यूटिंग में क्लाउड की कुछ सेवाओं को क्लाउड से हटाकर उन कंप्यूटरों पर ले जाया जाता है जो IoT डिवाइसों के समान नेटवर्क पर चलते हैं। वे केवल ज़रूरत पड़ने पर ही क्लाउड से संवाद करते हैं। उदाहरण के लिए, आप फलों के पकने का विश्लेषण करने के लिए एज डिवाइसों पर AI मॉडल चला सकते हैं और केवल विश्लेषण के परिणाम क्लाउड पर भेज सकते हैं, जैसे पके और कच्चे फलों की संख्या।

✅ अब तक बनाए गए IoT ऐप्लिकेशन के बारे में सोचें। उनके किन हिस्सों को एज पर ले जाया जा सकता है?

### फ़ायदे

एज कंप्यूटिंग के फ़ायदे हैं:

1. **गति** - एज कंप्यूटिंग समय-संवेदी डेटा के लिए आदर्श है, क्योंकि कार्रवाइयाँ इंटरनेट के पार अनुरोध करने के बजाय डिवाइस के समान नेटवर्क पर होती हैं। इससे गति बढ़ती है, क्योंकि आंतरिक नेटवर्क इंटरनेट कनेक्शन की तुलना में बहुत तेज़ गति से चल सकते हैं और डेटा को बहुत कम दूरी तय करनी पड़ती है।

    > 💁 इंटरनेट कनेक्शन के लिए ऑप्टिकल केबल का उपयोग होने से डेटा प्रकाश की गति से यात्रा कर सकता है, फिर भी क्लाउड प्रदाताओं तक पहुँचने के लिए डेटा को दुनिया भर में यात्रा करने में समय लग सकता है। उदाहरण के लिए, अगर आप यूरोप से US में मौजूद क्लाउड सेवाओं को डेटा भेज रहे हैं, तो अटलांटिक पार करने में ऑप्टिकल केबल के ज़रिए डेटा को कम-से-कम 28ms लगते हैं। इसमें डेटा को ट्रांसअटलांटिक केबल तक पहुँचने, विद्युत संकेतों को प्रकाश संकेतों में बदलने और दूसरी तरफ़ फिर से वापस बदलने, और फिर ऑप्टिकल केबल से क्लाउड प्रदाता तक पहुँचने में लगने वाला समय शामिल नहीं है।

    एज कंप्यूटिंग में नेटवर्क ट्रैफ़िक भी कम लगता है, जिससे इंटरनेट कनेक्शन की सीमित बैंडविड्थ पर भीड़ के कारण आपके डेटा की गति धीमी होने का जोखिम घटता है।

1. **दूरस्थ पहुँच** - एज कंप्यूटिंग तब काम आती है जब कनेक्टिविटी सीमित हो या बिल्कुल न हो, या कनेक्टिविटी का लगातार उपयोग करना बहुत महँगा हो। उदाहरण के लिए, जहाँ बुनियादी ढाँचा सीमित हो, ऐसे मानवीय आपदा क्षेत्रों में काम करते समय या विकासशील देशों में।

1. **कम लागत** - एज डिवाइस पर डेटा एकत्र करने, संग्रहीत करने और उसका विश्लेषण करने तथा कार्रवाइयाँ शुरू करने से क्लाउड सेवाओं का उपयोग घटता है, जिससे आपके IoT ऐप्लिकेशन की कुल लागत कम हो सकती है। हाल ही में एज कंप्यूटिंग के लिए बनाए गए डिवाइसों की संख्या बढ़ी है, जैसे AI एक्सेलरेटर बोर्ड, जैसे कि [NVIDIA का Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), जो US$100.

1. **गोपनीयता और सुरक्षा** - एज कंप्यूटिंग में डेटा आपके नेटवर्क पर ही रहता है और क्लाउड पर अपलोड नहीं होता। संवेदनशील और व्यक्तिगत पहचान योग्य जानकारी के लिए इसे अक्सर प्राथमिकता दी जाती है। खासकर इसलिए कि विश्लेषण के बाद डेटा को संग्रहीत करने की ज़रूरत नहीं होती, जिससे डेटा लीक होने का जोखिम बहुत कम हो जाता है। इसके उदाहरणों में चिकित्सा डेटा और सुरक्षा कैमरे की फ़ुटेज शामिल हैं।

1. **असुरक्षित डिवाइसों को संभालना** - अगर आपके पास ऐसे डिवाइस हैं जिनमें सुरक्षा की ज्ञात कमज़ोरियाँ हैं और जिन्हें आप सीधे अपने नेटवर्क या इंटरनेट से कनेक्ट नहीं करना चाहते, तो आप उन्हें IoT Edge गेटवे डिवाइस से जुड़े एक अलग नेटवर्क से कनेक्ट कर सकते हैं। यह एज डिवाइस आपके बड़े नेटवर्क या इंटरनेट से भी जुड़ सकता है और डेटा के आने-जाने का प्रबंधन कर सकता है।

1. **असंगत डिवाइसों के लिए सहायता** - अगर आपके पास ऐसे डिवाइस हैं जो IoT Hub से कनेक्ट नहीं हो सकते—उदाहरण के लिए, वे डिवाइस जो केवल HTTP कनेक्शन से कनेक्ट हो सकते हैं या जिनमें कनेक्शन के लिए केवल Bluetooth है—तो आप IoT Edge डिवाइस को गेटवे डिवाइस के रूप में इस्तेमाल करके संदेशों को IoT Hub तक भेज सकते हैं।

✅ थोड़ा शोध करें: एज कंप्यूटिंग के और कौन-से फ़ायदे हो सकते हैं?

### नुकसान

एज कंप्यूटिंग के कुछ नुकसान हैं, जिनके कारण क्लाउड बेहतर विकल्प हो सकता है:

1. **पैमाना और लचीलापन** - क्लाउड कंप्यूटिंग सर्वर और अन्य संसाधन बढ़ाकर या घटाकर, नेटवर्क और डेटा की ज़रूरतों के अनुसार रीयल टाइम में अपने आप को ढाल सकती है। ज़्यादा एज कंप्यूटर जोड़ने के लिए आपको मैन्युअल रूप से और डिवाइस जोड़ने पड़ते हैं।

1. **विश्वसनीयता और मज़बूती** - क्लाउड कंप्यूटिंग में अक्सर अतिरेक और आपदा से उबरने के लिए कई स्थानों पर कई सर्वर उपलब्ध होते हैं। एज पर अतिरेक का वही स्तर पाने के लिए बड़े निवेश और बहुत सारे कॉन्फ़िगरेशन कार्य की ज़रूरत होती है।

1. **रखरखाव** - क्लाउड सेवा प्रदाता सिस्टम का रखरखाव और अपडेट उपलब्ध कराते हैं।

✅ थोड़ा शोध करें: एज कंप्यूटिंग के और कौन-से नुकसान हो सकते हैं?

इसके नुकसान असल में क्लाउड के फ़ायदों के उलट हैं—क्लाउड प्रदाताओं की विशेषज्ञता और बड़े पैमाने की सेवाओं पर निर्भर रहने के बजाय, आपको ये डिवाइस खुद बनाने और प्रबंधित करने पड़ते हैं।

एज कंप्यूटिंग की प्रकृति से ही कुछ जोखिम कम हो जाते हैं। उदाहरण के लिए, अगर किसी फ़ैक्टरी में मशीनों से डेटा इकट्ठा करने वाला एज डिवाइस चल रहा है, तो आपको आपदा से उबरने के कुछ परिदृश्यों के बारे में सोचने की ज़रूरत नहीं होती। फ़ैक्टरी की बिजली चली जाए, तो आपको बैकअप एज डिवाइस की ज़रूरत नहीं होगी, क्योंकि एज डिवाइस द्वारा संसाधित किया जाने वाला डेटा बनाने वाली मशीनों की बिजली भी चली जाएगी।

IoT सिस्टम के लिए, आप अक्सर क्लाउड और एज कंप्यूटिंग का मिश्रण चाहेंगे और सिस्टम, उसके ग्राहकों तथा उसके रखरखावकर्ताओं की ज़रूरतों के आधार पर हर सेवा का लाभ उठाएँगे।

## Azure IoT Edge

![Azure IoT Edge का लोगो](../../../../../translated_images/hi/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge एक ऐसी सेवा है जो वर्कलोड को क्लाउड से एज पर ले जाने में आपकी मदद कर सकती है। आप किसी डिवाइस को एज डिवाइस के रूप में सेट अप करते हैं और क्लाउड से उस एज डिवाइस पर कोड डिप्लॉय कर सकते हैं। इससे आप क्लाउड और एज—दोनों की क्षमताओं को मिला सकते हैं।

> 🎓 *वर्कलोड* किसी भी ऐसी सेवा के लिए इस्तेमाल किया जाने वाला शब्द है जो किसी तरह का काम करती है, जैसे AI मॉडल, ऐप्लिकेशन या सर्वरलेस फ़ंक्शन।

उदाहरण के लिए, आप क्लाउड में इमेज क्लासिफ़ायर को ट्रेन कर सकते हैं और फिर क्लाउड से उसे एज डिवाइस पर डिप्लॉय कर सकते हैं। इसके बाद आपका IoT डिवाइस वर्गीकरण के लिए छवियों को इंटरनेट पर भेजने के बजाय एज डिवाइस को भेजता है। अगर आपको मॉडल का नया संस्करण डिप्लॉय करना हो, तो आप उसे क्लाउड में ट्रेन कर सकते हैं और IoT Edge का उपयोग करके एज डिवाइस पर मौजूद मॉडल को नए संस्करण से अपडेट कर सकते हैं।

> 🎓 IoT Edge पर डिप्लॉय किए गए सॉफ़्टवेयर को *मॉड्यूल*. कहा जाता है। डिफ़ॉल्ट रूप से IoT Edge ऐसे मॉड्यूल चलाता है जो IoT Hub से संवाद करते हैं, जैसे `edgeAgent` और `edgeHub` मॉड्यूल। जब आप कोई इमेज क्लासिफ़ायर डिप्लॉय करते हैं, तो उसे एक अतिरिक्त मॉड्यूल के रूप में डिप्लॉय किया जाता है।

IoT Edge, IoT Hub में ही बना है, इसलिए आप IoT डिवाइसों को प्रबंधित करने के लिए इस्तेमाल की जाने वाली उसी सेवा से एज डिवाइसों को भी, उसी स्तर की सुरक्षा के साथ, प्रबंधित कर सकते हैं।

IoT Edge कोड चलाता है, जो *कंटेनर* में होता है—ये स्व-निहित ऐप्लिकेशन हैं जो आपके कंप्यूटर के बाकी ऐप्लिकेशन से अलगाव में चलते हैं। कंटेनर चलाने पर वह ऐसा काम करता है मानो आपके कंप्यूटर के अंदर एक अलग कंप्यूटर चल रहा हो, जिसमें उसका अपना सॉफ़्टवेयर, सेवाएँ और ऐप्लिकेशन चलते हैं। आम तौर पर, कंटेनर आपके कंप्यूटर की किसी भी चीज़ तक पहुँच नहीं सकते, जब तक कि आप फ़ोल्डर जैसी चीज़ें कंटेनर के साथ साझा न करें। इसके बाद कंटेनर किसी खुले पोर्ट के ज़रिए सेवाएँ उपलब्ध कराता है, जिससे आप कनेक्ट कर सकते हैं या उसे अपने नेटवर्क के लिए खोल सकते हैं।

![कंटेनर पर रीडायरेक्ट किया गया वेब अनुरोध](../../../../../translated_images/hi/container-web-browser.4ee81dd4f0d8838c.webp)

उदाहरण के लिए, आपके पास पोर्ट 80 पर चलने वाली वेबसाइट वाला कंटेनर हो सकता है। पोर्ट 80 डिफ़ॉल्ट HTTP पोर्ट है। इसके बाद आप इसे अपने कंप्यूटर से भी पोर्ट 80 पर उपलब्ध करा सकते हैं।

✅ थोड़ा शोध करें: कंटेनर और Docker या Moby जैसी सेवाओं के बारे में पढ़ें।

आप Custom Vision का उपयोग करके इमेज क्लासिफ़ायर डाउनलोड कर सकते हैं और उन्हें कंटेनर के रूप में डिप्लॉय कर सकते हैं—या तो सीधे किसी डिवाइस पर चलाकर या IoT Edge के ज़रिए डिप्लॉय करके। कंटेनर में चलने के बाद, उन्हें क्लाउड संस्करण वाले उसी REST API से ऐक्सेस किया जा सकता है, लेकिन एंडपॉइंट कंटेनर चलाने वाले Edge डिवाइस की ओर इंगित करेगा।

## IoT Edge डिवाइस रजिस्टर करना

IoT Edge डिवाइस का उपयोग करने के लिए, उसे IoT Hub में रजिस्टर करना ज़रूरी है।

### कार्य - IoT Edge डिवाइस रजिस्टर करें

1. इसमें IoT Hub बनाएँ `fruit-quality-detector` संसाधन समूह। इसका नाम ऐसा रखें जो इस पर आधारित हो `fruit-quality-detector`.

1. अपने IoT Hub में `fruit-quality-detector-edge` नाम का IoT Edge डिवाइस रजिस्टर करें। इसके लिए कमांड, नॉन-एज डिवाइस को रजिस्टर करने वाली कमांड जैसी है, बस इसमें आपको `--edge-enabled` फ़्लैग देना होगा।

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    इसे बदलें `<hub_name>` अपने IoT Hub के नाम से।

1. इस कमांड का उपयोग करके अपने डिवाइस की कनेक्शन स्ट्रिंग प्राप्त करें:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    इसे बदलें `<hub_name>` अपने IoT Hub के नाम से।

    Take a copy of the connection string that is shown in the output.

## IoT Edge डिवाइस सेट अप करना

अपने IoT Hub में एज डिवाइस का रजिस्ट्रेशन बनाने के बाद, आप एज डिवाइस सेट अप कर सकते हैं।

### कार्य - IoT Edge Runtime इंस्टॉल करें और शुरू करें

**IoT Edge runtime केवल Linux कंटेनर चलाता है.** इसे Linux पर चलाया जा सकता है या Linux Virtual Machines का उपयोग करके Windows पर चलाया जा सकता है।

* अगर आप अपने IoT डिवाइस के रूप में Raspberry Pi का उपयोग कर रहे हैं, तो यह Linux का समर्थित संस्करण चलाता है और IoT Edge runtime होस्ट कर सकता है। इस गाइड का पालन करें: [Microsoft डॉक्स में Linux के लिए Azure IoT Edge इंस्टॉल करने की गाइड](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge इंस्टॉल करने और कनेक्शन स्ट्रिंग सेट करने के लिए।

    > 💁 याद रखें, Raspberry Pi OS, Debian Linux का एक संस्करण है।

* अगर आप Raspberry Pi का उपयोग नहीं कर रहे हैं, लेकिन आपके पास Linux कंप्यूटर है, तो आप IoT Edge runtime चला सकते हैं। इस गाइड का पालन करें: [Microsoft डॉक्स में Linux के लिए Azure IoT Edge इंस्टॉल करने की गाइड](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge इंस्टॉल करने और कनेक्शन स्ट्रिंग सेट करने के लिए।

* अगर आप Windows का उपयोग कर रहे हैं, तो आप इस गाइड का पालन करके Linux Virtual Machine में IoT Edge runtime इंस्टॉल कर सकते हैं: [Microsoft डॉक्स में Windows डिवाइस पर अपना पहला IoT Edge मॉड्यूल डिप्लॉय करने की क्विकस्टार्ट का IoT Edge runtime इंस्टॉल करें और शुरू करें वाला अनुभाग](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)। जब आप यहाँ पहुँचें, तो रुक सकते हैं: *मॉड्यूल डिप्लॉय करें* अनुभाग।

* अगर आप macOS का उपयोग कर रहे हैं, तो आप एक वर्चुअल मशीन बना सकते हैं (VM) क्लाउड में, जिसका उपयोग आप अपने IoT Edge डिवाइस के लिए कर सकते हैं। ये ऐसे कंप्यूटर हैं जिन्हें आप क्लाउड में बना सकते हैं और इंटरनेट पर ऐक्सेस कर सकते हैं। आप IoT Edge इंस्टॉल वाली Linux VM बना सकते हैं। इस गाइड का पालन करें: [IoT Edge चलाने वाली वर्चुअल मशीन बनाने की गाइड](vm-iotedge.md) इसे करने के निर्देशों के लिए।

## अपना मॉडल एक्सपोर्ट करना

क्लासिफ़ायर को एज पर चलाने के लिए, उसे Custom Vision से एक्सपोर्ट करना होगा। Custom Vision दो प्रकार के मॉडल बना सकता है—मानक मॉडल और कॉम्पैक्ट मॉडल। कॉम्पैक्ट मॉडल का आकार घटाने के लिए कई तकनीकों का उपयोग करते हैं, ताकि वे इतने छोटे हो जाएँ कि IoT डिवाइसों पर डाउनलोड और डिप्लॉय किए जा सकें।

इमेज क्लासिफ़ायर बनाते समय, आपने *Food* डोमेन का उपयोग किया था। यह मॉडल का ऐसा संस्करण है जिसे खाद्य पदार्थों की छवियों पर ट्रेनिंग के लिए अनुकूलित किया गया है। Custom Vision में, आप अपने प्रोजेक्ट का डोमेन बदलकर अपने ट्रेनिंग डेटा का उपयोग करके नए डोमेन के साथ नया मॉडल ट्रेन कर सकते हैं। Custom Vision के सभी समर्थित डोमेन मानक और कॉम्पैक्ट—दोनों रूपों में उपलब्ध हैं।

### कार्य - अपने मॉडल को Food (कॉम्पैक्ट) डोमेन का उपयोग करके ट्रेन करें

1. Custom Vision पोर्टल यहाँ खोलें: [CustomVision.ai](https://customvision.ai) और अगर आपने पहले से साइन इन नहीं किया है, तो साइन इन करें। फिर अपना `fruit-quality-detector` प्रोजेक्ट खोलें।

1. चुनें **सेटिंग्स** बटन (⚙ आइकन)

1. में *डोमेन* सूची, चुनें *Food (कॉम्पैक्ट)*

1. के अंतर्गत *क्षमताएँ निर्यात करें*, सुनिश्चित करें कि *बुनियादी प्लेटफ़ॉर्म (Tensorflow, CoreML, ONNX, ...)* चुना हुआ है।

1. सेटिंग्स पृष्ठ के सबसे नीचे **बदलाव सहेजें**.

1. मॉडल को फिर से प्रशिक्षित करें और **प्रशिक्षित करें** बटन पर क्लिक करके *त्वरित प्रशिक्षण*.

### कार्य - अपना मॉडल निर्यात करें

मॉडल को प्रशिक्षित करने के बाद, उसे कंटेनर के रूप में निर्यात करना होगा।

1. टैब **प्रदर्शन** चुनें और अपना सबसे नया पुनरावृत्ति संस्करण खोजें, जिसे compact domain का उपयोग करके प्रशिक्षित किया गया था।

1. ऊपर दिया गया **निर्यात करें** बटन चुनें।

1. चुनें **DockerFile**, और फिर अपने edge device से मेल खाने वाला संस्करण चुनें:

    * अगर आप Linux कंप्यूटर, Windows कंप्यूटर या Virtual Machine पर IoT Edge चला रहे हैं, तो *Linux* संस्करण चुनें।
    * अगर आप Raspberry Pi पर IoT Edge चला रहे हैं, तो *ARM (Raspberry Pi 3)* संस्करण चुनें।

    > 🎓 Docker कंटेनरों को प्रबंधित करने के सबसे लोकप्रिय टूल में से एक है, और DockerFile कंटेनर सेट अप करने के निर्देशों का एक समूह है।

1. चुनें **निर्यात करें** ताकि Custom Vision संबंधित फ़ाइलें बना सके, फिर **डाउनलोड करें** उन्हें zip फ़ाइल में डाउनलोड करने के लिए।

1. फ़ाइलों को अपने कंप्यूटर पर सहेजें, फिर फ़ोल्डर को अनज़िप करें।

## अपने कंटेनर को परिनियोजन के लिए तैयार करें

![कंटेनर बनाए जाते हैं, फिर कंटेनर रजिस्ट्री में भेजे जाते हैं और IoT Edge का उपयोग करके कंटेनर रजिस्ट्री से edge device पर परिनियोजित किए जाते हैं](../../../../../translated_images/hi/container-edge-flow.c246050dd60ceefd.webp)

मॉडल डाउनलोड करने के बाद, उसे कंटेनर में बनाया जाना होगा और फिर कंटेनर रजिस्ट्री में भेजना होगा—यह एक ऑनलाइन स्थान है जहाँ आप कंटेनर संग्रहीत कर सकते हैं। इसके बाद IoT Edge रजिस्ट्री से कंटेनर डाउनलोड करके आपके डिवाइस पर भेज सकता है।

![Azure Container Registry का लोगो](../../../../../translated_images/hi/azure-container-registry-logo.09494206991d4b29.webp)

इस पाठ में आप जिस कंटेनर रजिस्ट्री का उपयोग करेंगे, वह Azure Container Registry है। यह मुफ़्त सेवा नहीं है, इसलिए पैसे बचाने के लिए सुनिश्चित करें कि आप [अपने प्रोजेक्ट को साफ़ करें](../../../clean-up.md) काम पूरा होने पर।

> 🎓 Azure Container Registry के उपयोग की लागत आप यहाँ देख सकते हैं: [Azure Container Registry की मूल्य निर्धारण जानकारी](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### कार्य - Docker इंस्टॉल करें

क्लासिफ़ायर बनाने और परिनियोजित करने के लिए, आपको [Docker](https://www.docker.com/).

इसे केवल तभी करना होगा जब आप अपना कंटेनर उस डिवाइस से अलग किसी डिवाइस पर बनाने की योजना बना रहे हों जिस पर आपने IoT Edge इंस्टॉल किया है—IoT Edge इंस्टॉल करते समय आपके लिए Docker इंस्टॉल हो जाता है।

1. अगर आप Docker कंटेनर को अपने IoT Edge डिवाइस से अलग किसी डिवाइस पर बना रहे हैं, तो Docker इंस्टॉल करने के निर्देशों के लिए [Docker इंस्टॉल पृष्ठ](https://www.docker.com/products/docker-desktop) पर जाएँ और Docker Desktop या Docker engine इंस्टॉल करें। इंस्टॉल करने के बाद सुनिश्चित करें कि यह चल रहा है।

### कार्य - कंटेनर रजिस्ट्री संसाधन बनाएँ

1. Azure Container Registry संसाधन बनाने के लिए अपने Terminal या कमांड प्रॉम्प्ट से निम्न कमांड चलाएँ:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    इसे `<Container registry name>` अपने कंटेनर रजिस्ट्री के लिए एक अद्वितीय नाम से बदलें, जिसमें केवल अक्षर और अंक हों। इसे `fruitqualitydetector`के आधार पर रखें। यह नाम कंटेनर रजिस्ट्री तक पहुँचने वाले URL का हिस्सा बनता है, इसलिए इसे विश्व स्तर पर अद्वितीय होना चाहिए।

1. निम्न कमांड से Azure Container Registry में लॉग इन करें:

    ```sh
    az acr login --name <Container registry name>
    ```

    इसे `<Container registry name>` अपने कंटेनर रजिस्ट्री के लिए इस्तेमाल किए गए नाम से बदलें।

1. निम्न कमांड से कंटेनर रजिस्ट्री को एडमिन मोड में सेट करें, ताकि आप पासवर्ड बना सकें:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    इसे `<Container registry name>` अपने कंटेनर रजिस्ट्री के लिए इस्तेमाल किए गए नाम से बदलें।

1. निम्न कमांड से अपनी कंटेनर रजिस्ट्री के लिए पासवर्ड बनाएँ:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    इसे `<Container registry name>` अपने कंटेनर रजिस्ट्री के लिए इस्तेमाल किए गए नाम से बदलें।

    Take a copy of the value of `PASSWORD`, as you will need this later.

### कार्य - अपना कंटेनर बनाएँ

आपने Custom Vision से जो डाउनलोड किया था, वह एक DockerFile थी जिसमें कंटेनर बनाने के निर्देश थे। इसमें वह एप्लिकेशन कोड भी था जो कंटेनर के भीतर आपके custom vision मॉडल को होस्ट करने और उसे कॉल करने के लिए REST API उपलब्ध कराने हेतु चलेगा। आप DockerFile से टैग किया हुआ कंटेनर बनाने के लिए Docker का उपयोग कर सकते हैं, फिर उसे अपनी कंटेनर रजिस्ट्री में भेज सकते हैं।

> 🎓 कंटेनरों को एक टैग दिया जाता है, जो उनका नाम और संस्करण निर्धारित करता है। जब आपको किसी कंटेनर को अपडेट करना हो, तो आप उसे उसी टैग के साथ, लेकिन नए संस्करण से बना सकते हैं।

1. अपना टर्मिनल या कमांड प्रॉम्प्ट खोलें और Custom Vision से डाउनलोड किए गए अनज़िप किए गए मॉडल वाले फ़ोल्डर पर जाएँ।

1. इमेज बनाने और टैग करने के लिए निम्न कमांड चलाएँ:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    इसे `<platform>` उस प्लेटफ़ॉर्म से बदलें जिस पर यह कंटेनर चलेगा। अगर आप Raspberry Pi पर IoT Edge चला रहे हैं, तो इसे `linux/armhf`पर सेट करें, अन्यथा इसे `linux/amd64`.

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

### कार्य - अपना कंटेनर कंटेनर रजिस्ट्री में भेजें

1. अपना कंटेनर कंटेनर रजिस्ट्री में भेजने के लिए निम्न कमांड का उपयोग करें:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    इसे `<Container registry name>` अपने कंटेनर रजिस्ट्री के लिए इस्तेमाल किए गए नाम से बदलें।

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

1. भेजे जाने की पुष्टि करने के लिए, निम्न कमांड से आप अपनी रजिस्ट्री में कंटेनरों की सूची देख सकते हैं:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    इसे `<Container registry name>` अपने कंटेनर रजिस्ट्री के लिए इस्तेमाल किए गए नाम से बदलें।

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    आउटपुट में आपको अपना क्लासिफ़ायर सूचीबद्ध दिखाई देगा।

## अपना कंटेनर परिनियोजित करें

अब आपका कंटेनर आपके IoT Edge डिवाइस पर परिनियोजित किया जा सकता है। परिनियोजन के लिए आपको एक परिनियोजन मेनिफ़ेस्ट परिभाषित करना होगा—एक JSON दस्तावेज़ जिसमें उन मॉड्यूल की सूची होती है जिन्हें edge device पर परिनियोजित किया जाएगा।

### कार्य - परिनियोजन मेनिफ़ेस्ट बनाएँ

1. नाम की एक नई फ़ाइल बनाएँ `deployment.json` अपने कंप्यूटर पर कहीं भी।

1. इस फ़ाइल में निम्नलिखित जोड़ें:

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

    > 💁 यह फ़ाइल आपको [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) फ़ोल्डर में मिल सकती है।

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. अपना परिनियोजन मेनिफ़ेस्ट रखने वाले फ़ोल्डर से निम्न कमांड चलाएँ:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    इसे `<hub_name>` अपने IoT Hub के नाम से बदलें।

    The image classifier module will be deployed to your edge device.

### कार्य - पुष्टि करें कि क्लासिफ़ायर चल रहा है

1. IoT Edge डिवाइस से कनेक्ट करें:

    * अगर आप IoT Edge चलाने के लिए Raspberry Pi का उपयोग कर रहे हैं, तो अपने टर्मिनल से या VS Code में रिमोट SSH सत्र के ज़रिए ssh का उपयोग करके कनेक्ट करें
    * अगर आप Windows पर Linux कंटेनर में IoT Edge चला रहे हैं, तो [सफल कॉन्फ़िगरेशन की पुष्टि करने वाली गाइड](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) में दिए गए चरणों का पालन करके IoT Edge डिवाइस से कनेक्ट करें।
    * अगर आप किसी वर्चुअल मशीन पर IoT Edge चला रहे हैं, तो आप मशीन में SSH कर सकते हैं। इसके लिए `adminUsername` और `password` का उपयोग करें, जिन्हें आपने VM बनाते समय सेट किया था, और IP address या DNS name का उपयोग करें:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        या:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        संकेत मिलने पर अपना पासवर्ड दर्ज करें

1. कनेक्ट होने के बाद, IoT Edge मॉड्यूल की सूची पाने के लिए निम्न कमांड चलाएँ:

    ```sh
    iotedge list
    ```

    > 💁 आपको यह कमांड चलाने के लिए `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. निम्न कमांड से Image classifier मॉड्यूल के लॉग देखें:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 आपको यह कमांड चलाने के लिए `sudo`.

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

### कार्य - इमेज क्लासिफ़ायर का परीक्षण करें

1. IoT Edge एजेंट चलाने वाले कंप्यूटर के IP address या host name का उपयोग करके इमेज क्लासिफ़ायर का परीक्षण करने के लिए CURL का उपयोग कर सकते हैं। IP address खोजें:

    * अगर आप उसी मशीन पर हैं जिस पर IoT Edge चल रहा है, तो आप `localhost` को host name के रूप में उपयोग कर सकते हैं।
    * अगर आप VM का उपयोग कर रहे हैं, तो आप VM का IP address या DNS name इस्तेमाल कर सकते हैं
    * अन्यथा आप IoT Edge चलाने वाली मशीन का IP address प्राप्त कर सकते हैं:
      * Windows 10 पर, यह गाइड देखें: [अपना IP address ढूँढ़ें](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS पर, यह गाइड देखें: [Mac पर अपना IP address कैसे खोजें](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux पर, इस गाइड में अपना निजी IP address खोजने वाला अनुभाग देखें: [Linux में अपना IP address कैसे खोजें](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. निम्न curl कमांड चलाकर किसी स्थानीय फ़ाइल के साथ कंटेनर का परीक्षण कर सकते हैं:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    इसे `<IP address or name>` IoT Edge चलाने वाले कंप्यूटर के IP address या host name से बदलें। इसे `<file_Name>` परीक्षण के लिए फ़ाइल के नाम से बदलें।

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

    > 💁 यहाँ prediction key देने की ज़रूरत नहीं है, क्योंकि इसमें Azure संसाधन का उपयोग नहीं हो रहा है। इसके बजाय, सार्वजनिक endpoint और API key पर निर्भर रहने के बजाय, आंतरिक सुरक्षा आवश्यकताओं के आधार पर आंतरिक नेटवर्क पर सुरक्षा कॉन्फ़िगर की जाएगी।

## अपने IoT Edge डिवाइस का उपयोग करें

अब जबकि आपका Image Classifier IoT Edge डिवाइस पर परिनियोजित हो चुका है, आप इसे अपने IoT डिवाइस से इस्तेमाल कर सकते हैं।

### कार्य - अपने IoT Edge डिवाइस का उपयोग करें

IoT Edge क्लासिफ़ायर का उपयोग करके छवियों का वर्गीकरण करने के लिए संबंधित गाइड के निर्देशों का पालन करें:

* [Arduino - Wio Terminal](wio-terminal.md)
* [सिंगल-बोर्ड कंप्यूटर - Raspberry Pi/वर्चुअल IoT डिवाइस](single-board-computer.md)

### मॉडल को फिर से प्रशिक्षित करना

IoT Edge पर इमेज क्लासिफ़ायर चलाने की एक कमी यह है कि वे आपके Custom Vision प्रोजेक्ट से जुड़े नहीं होते। अगर आप Custom Vision में **भविष्यवाणियाँ** टैब देखें, तो आपको Edge-आधारित क्लासिफ़ायर से वर्गीकृत की गई छवियाँ दिखाई नहीं देंगी।

यह अपेक्षित व्यवहार है—वर्गीकरण के लिए छवियाँ क्लाउड पर नहीं भेजी जातीं, इसलिए वे क्लाउड में उपलब्ध नहीं होंगी। IoT Edge का उपयोग करने का एक फ़ायदा गोपनीयता है, जिससे यह सुनिश्चित होता है कि छवियाँ आपके नेटवर्क से बाहर न जाएँ। दूसरा फ़ायदा ऑफ़लाइन काम कर पाना है, इसलिए जब डिवाइस का इंटरनेट कनेक्शन न हो तो छवियाँ अपलोड करने पर निर्भर नहीं रहना पड़ता। इसका नुकसान यह है कि अपने मॉडल को बेहतर बनाना कठिन है—इमेज क्लासिफ़ायर को बेहतर बनाने और फिर से प्रशिक्षित करने के लिए आपको छवियों को संग्रहीत करने का कोई दूसरा तरीका लागू करना होगा, ताकि उन्हें मैन्युअल रूप से फिर से वर्गीकृत किया जा सके।

✅ क्लासिफ़ायर को फिर से प्रशिक्षित करने के लिए छवियाँ अपलोड करने के तरीकों के बारे में सोचें।

---

## 🚀 चुनौती

Edge डिवाइस पर AI मॉडल चलाना क्लाउड की तुलना में तेज़ हो सकता है—नेटवर्क का रास्ता छोटा होता है। यह धीमा भी हो सकता है, क्योंकि मॉडल चलाने वाला हार्डवेयर क्लाउड जितना शक्तिशाली नहीं हो सकता।

समय मापें और तुलना करें कि आपके edge device को कॉल करना क्लाउड को कॉल करने से तेज़ है या धीमा। अंतर या अंतर न होने के कारणों पर विचार करें। विशेष हार्डवेयर का उपयोग करके Edge पर AI मॉडल तेज़ी से चलाने के तरीकों पर शोध करें।

## व्याख्यान के बाद की प्रश्नोत्तरी

[व्याख्यान के बाद की प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## समीक्षा और स्व-अध्ययन

* कंटेनरों के बारे में अधिक पढ़ें: [Wikipedia पर OS-स्तरीय वर्चुअलाइज़ेशन पृष्ठ](https://wikipedia.org/wiki/OS-level_virtualization)
* Edge computing के बारे में और पढ़ें, विशेष रूप से इस बात पर कि 5G Edge computing के विस्तार में कैसे मदद कर सकता है: [NetworkWorld का लेख: Edge computing क्या है और यह क्यों महत्वपूर्ण है?](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* वीडियो देखकर IoT Edge में AI सेवाएँ चलाने के बारे में और जानें: [Microsoft Channel9 पर Learn Live का एपिसोड: Edge पर पहले से निर्मित AI सेवा में भाषा पहचान के लिए Azure IoT Edge का उपयोग करना सीखें](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## असाइनमेंट

[Edge पर अन्य सेवाएँ चलाएँ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->