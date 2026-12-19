# एजमा आफ्नो फल पहिचानकर्ता चलाउनुहोस्

![यस पाठको स्केचनोट अवलोकन](../../../../../translated_images/ne/lesson-17.bc333c3c35ba8e42.webp)

> स्केचनोट [Nitya Narasimhan](https://github.com/nitya)। ठूलो संस्करण हेर्न छविमा क्लिक गर्नुहोस्।

यस भिडियोले IoT उपकरणहरूमा छवि वर्गीकरणकर्ताहरू चलाउने विषयको अवलोकन दिन्छ, जुन यस पाठमा समेटिएको छ।

[![Azure IoT Edge मा Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## पाठअघिको प्रश्नोत्तरी

[पाठअघिको प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## परिचय

अघिल्लो पाठमा तपाईंले आफ्नो छवि वर्गीकरणकर्ता प्रयोग गरेर पाकेका र नपाकेका फल वर्गीकरण गर्नुभएको थियो। यसका लागि तपाईंको IoT उपकरणको क्यामेराले खिचेको छवि इन्टरनेटमार्फत क्लाउड सेवामा पठाउनुभएको थियो। यी अनुरोधमा समय लाग्छ, पैसा खर्च हुन्छ र तपाईंले प्रयोग गर्ने छवि डेटाको प्रकारअनुसार गोपनीयतासम्बन्धी असर पर्न सक्छ।

यस पाठमा तपाईंले मेसिन लर्निङका (ML) मोडेलहरू एजमा—क्लाउडमा नभई आफ्नै नेटवर्कमा चलिरहेका IoT उपकरणहरूमा—कसरी चलाउने भन्नेबारे सिक्नुहुनेछ। एज कम्प्युटिङ र क्लाउड कम्प्युटिङका फाइदा तथा बेफाइदा, आफ्नो AI मोडेल एजमा कसरी परिनियोजन गर्ने र आफ्नो IoT उपकरणबाट त्यसलाई कसरी पहुँच गर्ने भन्ने पनि सिक्नुहुनेछ।

यस पाठमा हामी यी विषय समेट्नेछौँ:

* [एज कम्प्युटिङ](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge उपकरण दर्ता गर्नुहोस्](#register-an-iot-edge-device)
* [IoT Edge उपकरण सेटअप गर्नुहोस्](#set-up-an-iot-edge-device)
* [आफ्नो मोडेल निर्यात गर्नुहोस्](#export-your-model)
* [परिनियोजनका लागि आफ्नो कन्टेनर तयार गर्नुहोस्](#prepare-your-container-for-deployment)
* [आफ्नो कन्टेनर परिनियोजन गर्नुहोस्](#deploy-your-container)
* [आफ्नो IoT Edge उपकरण प्रयोग गर्नुहोस्](#use-your-iot-edge-device)

## एज कम्प्युटिङ

एज कम्प्युटिङमा IoT डेटालाई डेटा उत्पन्न हुने स्थानको सकेसम्म नजिकै प्रशोधन गर्ने कम्प्युटरहरू राखिन्छन्। यो प्रशोधन क्लाउडमा गर्नुको सट्टा क्लाउडको किनारमा—तपाईंको आन्तरिक नेटवर्कमा—सारिन्छ।

![क्लाउडमा रहेका इन्टरनेट सेवाहरू र स्थानीय नेटवर्कमा रहेका IoT उपकरणहरू देखाउने वास्तुकला चित्र](../../../../../translated_images/ne/cloud-without-edge.b4da641f6022c95e.webp)

अहिलेसम्मका पाठहरूमा तपाईंका उपकरणहरूले डेटा सङ्कलन गरी विश्लेषणका लागि क्लाउडमा पठाएका छन् र त्यहाँ सर्भररहित कार्यहरू वा AI मोडेलहरू चलाइएका छन्।

![स्थानीय नेटवर्कका IoT उपकरणहरू एज उपकरणहरूसँग जडान भएका र ती एज उपकरणहरू क्लाउडसँग जडान भएका देखाउने वास्तुकला चित्र](../../../../../translated_images/ne/cloud-with-edge.1e26462c62c126fe.webp)

एज कम्प्युटिङमा केही क्लाउड सेवाहरूलाई क्लाउडबाट हटाएर IoT उपकरणहरूकै नेटवर्कमा चल्ने कम्प्युटरहरूमा सारिन्छ, र आवश्यक पर्दा मात्र क्लाउडसँग सञ्चार गरिन्छ। उदाहरणका लागि, फल पाकेको छ कि छैन भनी विश्लेषण गर्न एज उपकरणहरूमा AI मोडेल चलाउन सक्नुहुन्छ र पाकेका तथा नपाकेका फलको सङ्ख्याजस्ता विश्लेषण नतिजा मात्र क्लाउडमा पठाउन सक्नुहुन्छ।

✅ अहिलेसम्म तपाईंले बनाएका IoT अनुप्रयोगबारे सोच्नुहोस्। तिनका कुन भागहरू एजमा सार्न सकिन्छ?

### फाइदाहरू

एज कम्प्युटिङका फाइदाहरू:

1. **गति** - एज कम्प्युटिङ समय-संवेदनशील डेटाका लागि उपयुक्त हुन्छ, किनकि इन्टरनेटमार्फत अनुरोध पठाउनुको सट्टा उपकरणकै नेटवर्कमा कार्यहरू गरिन्छन्। आन्तरिक नेटवर्कहरू इन्टरनेट जडानभन्दा निकै छिटो चल्न सक्ने र डेटाले धेरै छोटो दूरी तय गर्नुपर्ने भएकाले यसले उच्च गति प्रदान गर्छ।

    > 💁 इन्टरनेट जडानका लागि प्रकाशीय केबल प्रयोग हुँदा डेटा प्रकाशको गतिमा यात्रा गर्न सक्ने भए पनि, क्लाउड प्रदायकसम्म पुग्न डेटालाई संसारभर यात्रा गर्न समय लाग्न सक्छ। उदाहरणका लागि, युरोपबाट अमेरिकाका क्लाउड सेवाहरूमा डेटा पठाउँदा एटलान्टिक पार गर्न प्रकाशीय केबलमा कम्तीमा २८ मिलिसेकेन्ड लाग्छ। यो गणनामा डेटालाई ट्रान्सएटलान्टिक केबलसम्म पुर्‍याउन, विद्युतीय सङ्केतलाई प्रकाश सङ्केतमा र फेरि अर्को छेउमा प्रकाशलाई विद्युतीय सङ्केतमा बदल्न, अनि प्रकाशीय केबलबाट क्लाउड प्रदायकसम्म पुर्‍याउन लाग्ने समय समावेश छैन।

    एज कम्प्युटिङमा नेटवर्क ट्राफिक पनि कम हुन्छ, जसले इन्टरनेट जडानका लागि उपलब्ध सीमित ब्यान्डविथमा भीडभाडका कारण तपाईंको डेटा सुस्त हुने जोखिम घटाउँछ।

1. **टाढाबाट पहुँच** - जडान सीमित भएको, जडान नै नभएको वा निरन्तर जडान प्रयोग गर्न धेरै खर्च लाग्ने अवस्थामा एज कम्प्युटिङ काम लाग्छ। उदाहरणका लागि, पूर्वाधार सीमित भएका मानवीय विपद्का क्षेत्रहरूमा वा विकासशील राष्ट्रहरूमा काम गर्दा।

1. **कम लागत** - एज उपकरणमै डेटा सङ्कलन, भण्डारण, विश्लेषण र कार्यहरू सुरु गर्दा क्लाउड सेवाको प्रयोग घट्छ, जसले तपाईंको IoT अनुप्रयोगको समग्र लागत कम गर्न सक्छ। हालै एज कम्प्युटिङका लागि बनाइएका उपकरणहरूको प्रयोग बढेको छ, जस्तै NVIDIA का [Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)जस्ता AI एक्सेलेरेटर बोर्डहरू, जसले GPU-आधारित हार्डवेयर प्रयोग गरेर US$100.

1. **गोपनीयता र सुरक्षा** - एज कम्प्युटिङमा डेटा तपाईंको नेटवर्कमै रहन्छ र क्लाउडमा अपलोड हुँदैन। संवेदनशील र व्यक्तिको पहिचान खुल्ने जानकारीका लागि यो प्रायः उपयुक्त हुन्छ। विशेषगरी, विश्लेषण गरिसकेपछि डेटा भण्डारण गरिरहनु नपर्ने भएकाले डेटा चुहिने जोखिम निकै घट्छ। चिकित्सा डेटा र सुरक्षा क्यामेराको दृश्य यसका उदाहरण हुन्।

1. **असुरक्षित उपकरणहरू व्यवस्थापन** - यदि तपाईंका उपकरणहरूमा ज्ञात सुरक्षा कमजोरी छन् र तिनलाई आफ्नो नेटवर्क वा इन्टरनेटमा सिधै जडान गर्न चाहनुहुन्न भने, तिनलाई गेटवे IoT Edge उपकरण भएको छुट्टै नेटवर्कमा जडान गर्न सक्नुहुन्छ। त्यसपछि यो एज उपकरणलाई आफ्नो ठूलो नेटवर्क वा इन्टरनेटमा पनि जडान गर्न र आउने-जाने डेटा प्रवाह व्यवस्थापन गर्न सकिन्छ।

1. **असङ्गत उपकरणहरूलाई समर्थन** - यदि तपाईंका उपकरणहरू IoT Hub मा जडान हुन सक्दैनन् भने—उदाहरणका लागि, HTTP जडानबाट मात्र जडान हुने वा Bluetooth मात्र उपलब्ध भएका उपकरणहरू—सन्देशहरू IoT Hub मा पठाउने गेटवे उपकरणका रूपमा IoT Edge उपकरण प्रयोग गर्न सक्नुहुन्छ।

✅ केही अनुसन्धान गर्नुहोस्: एज कम्प्युटिङका अरू के फाइदा हुन सक्छन्?

### बेफाइदाहरू

एज कम्प्युटिङका केही बेफाइदा छन्, जसका कारण क्लाउड राम्रो विकल्प हुन सक्छ:

1. **विस्तार र लचिलोपन** - सर्भर र अन्य स्रोत थपेर वा घटाएर क्लाउड कम्प्युटिङले नेटवर्क र डेटाको आवश्यकता वास्तविक समयमा समायोजन गर्न सक्छ। थप एज कम्प्युटर थप्न भने थप उपकरणहरू हातैले जोड्नुपर्छ।

1. **विश्वसनीयता र लचिलोपन** - क्लाउड कम्प्युटिङले अनावश्यकता तथा विपद्पछिको पुनःस्थापनाका लागि प्रायः विभिन्न स्थानमा रहेका धेरै सर्भर उपलब्ध गराउँछ। एजमा त्यस्तै स्तरको अनावश्यकता कायम गर्न ठूलो लगानी र धेरै कन्फिगरेसन कार्य आवश्यक हुन्छ।

1. **मर्मतसम्भार** - क्लाउड सेवा प्रदायकहरूले प्रणालीको मर्मतसम्भार र अद्यावधिक गर्छन्।

✅ केही अनुसन्धान गर्नुहोस्: एज कम्प्युटिङका अरू के बेफाइदा हुन सक्छन्?

बेफाइदाहरू वास्तवमा क्लाउड प्रयोग गर्दाका फाइदाहरूको उल्टो पक्ष हुन्—क्लाउड प्रदायकहरूको विशेषज्ञता र ठूलो क्षमता भर पर्नुको सट्टा यी उपकरणहरू आफैँ बनाउन र व्यवस्थापन गर्नुपर्छ।

एज कम्प्युटिङको स्वभावले नै केही जोखिम कम गर्छ। उदाहरणका लागि, यदि कारखानामा मेसिनहरूबाट डेटा सङ्कलन गर्ने एज उपकरण चलिरहेको छ भने विपद्पछिको पुनःस्थापनाका केही अवस्थाबारे सोच्नुपर्दैन। कारखानाको बिजुली गएमा मेसिनहरू पनि बन्द हुने भएकाले डेटा प्रशोधन गर्ने एज उपकरणका लागि अर्को ब्याकअप उपकरण आवश्यक पर्दैन।

IoT प्रणालीहरूका लागि प्रायः क्लाउड र एज कम्प्युटिङ दुवैको मिश्रण आवश्यक हुन्छ। प्रणाली, त्यसका ग्राहक र व्यवस्थापकका आवश्यकताअनुसार हरेक सेवाको उपयोग गर्न सकिन्छ।

## Azure IoT Edge

![Azure IoT Edge को लोगो](../../../../../translated_images/ne/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge एउटा यस्तो सेवा हो, जसले तपाईंलाई कार्यभारहरू क्लाउडबाट एजमा सार्न मद्दत गर्छ। तपाईं एउटा उपकरणलाई एज उपकरणका रूपमा सेटअप गर्नुहुन्छ र क्लाउडबाट त्यस एज उपकरणमा कोड परिनियोजन गर्न सक्नुहुन्छ। यसले क्लाउड र एज दुवैका क्षमता मिसाएर प्रयोग गर्न दिन्छ।

> 🎓 *कार्यभार* भन्नाले कुनै काम गर्ने सेवालाई जनाउँछ, जस्तै AI मोडेलहरू, अनुप्रयोगहरू वा सर्भररहित कार्यहरू।

उदाहरणका लागि, तपाईं क्लाउडमा छवि वर्गीकरणकर्ता तालिम दिन सक्नुहुन्छ र त्यसपछि क्लाउडबाट एज उपकरणमा परिनियोजन गर्न सक्नुहुन्छ। त्यसपछि तपाईंको IoT उपकरणले छविहरू वर्गीकरणका लागि इन्टरनेटमार्फत पठाउनुको सट्टा एज उपकरणमा पठाउँछ। मोडेलको नयाँ संस्करण परिनियोजन गर्नुपरेमा, क्लाउडमा त्यसलाई तालिम दिएर IoT Edge प्रयोग गरी एज उपकरणको मोडेललाई नयाँ संस्करणमा अद्यावधिक गर्न सक्नुहुन्छ।

> 🎓 IoT Edge मा परिनियोजन गरिने सफ्टवेयरलाई *मोड्युल*. भनिन्छ। पूर्वनिर्धारित रूपमा IoT Edge ले IoT Hub सँग सञ्चार गर्ने मोड्युलहरू चलाउँछ, जस्तै `edgeAgent` र `edgeHub` मोड्युलहरू। छवि वर्गीकरणकर्ता परिनियोजन गर्दा, यसलाई थप मोड्युलका रूपमा परिनियोजन गरिन्छ।

IoT Edge, IoT Hub मा समावेश छ। त्यसैले IoT उपकरणहरू व्यवस्थापन गर्न प्रयोग गर्ने उही सेवा र उही स्तरको सुरक्षामार्फत एज उपकरणहरू व्यवस्थापन गर्न सक्नुहुन्छ।

IoT Edge ले कोड *कन्टेनरहरू* बाट चलाउँछ—यी आफैँमा पूर्ण अनुप्रयोग हुन्, जुन तपाईंको कम्प्युटरका अन्य अनुप्रयोगहरूबाट अलग्गै चल्छन्। कन्टेनर चलाउँदा त्यो तपाईंको कम्प्युटरभित्र चलिरहेको छुट्टै कम्प्युटरजस्तै हुन्छ, जसमा आफ्नै सफ्टवेयर, सेवाहरू र अनुप्रयोगहरू चलिरहेका हुन्छन्। फोल्डरजस्ता वस्तुहरू कन्टेनरसँग साझा गर्न तपाईंले अनुमति नदिएसम्म, कन्टेनरहरूले प्रायः तपाईंको कम्प्युटरका कुनै पनि सामग्रीमा पहुँच गर्न सक्दैनन्। त्यसपछि कन्टेनरले खुला पोर्टमार्फत सेवाहरू उपलब्ध गराउँछ, जसमा तपाईं जडान हुन वा त्यसलाई आफ्नो नेटवर्कमा उपलब्ध गराउन सक्नुहुन्छ।

![कन्टेनरमा पठाइएको वेब अनुरोध](../../../../../translated_images/ne/container-web-browser.4ee81dd4f0d8838c.webp)

उदाहरणका लागि, तपाईं पोर्ट ८०—पूर्वनिर्धारित HTTP पोर्ट—मा चलिरहेको वेबसाइट भएको कन्टेनर राख्न सक्नुहुन्छ र त्यसलाई आफ्नो कम्प्युटरको पोर्ट ८० बाट पनि उपलब्ध गराउन सक्नुहुन्छ।

✅ केही अनुसन्धान गर्नुहोस्: कन्टेनरहरू र Docker वा Moby जस्ता सेवाहरूबारे पढ्नुहोस्।

Custom Vision प्रयोग गरेर छवि वर्गीकरणकर्ताहरू डाउनलोड गरी कन्टेनरका रूपमा परिनियोजन गर्न सक्नुहुन्छ। ती सिधै उपकरणमा चलाउन वा IoT Edge मार्फत परिनियोजन गर्न सकिन्छ। कन्टेनरमा चलिसकेपछि, क्लाउड संस्करणकै REST API प्रयोग गरी पहुँच गर्न सकिन्छ, तर एन्डपोइन्ट कन्टेनर चलिरहेको Edge उपकरणतर्फ निर्देशित हुन्छ।

## IoT Edge उपकरण दर्ता गर्नुहोस्

IoT Edge उपकरण प्रयोग गर्नुअघि त्यसलाई IoT Hub मा दर्ता गर्नुपर्छ।

### कार्य - IoT Edge उपकरण दर्ता गर्नुहोस्

1. एउटा IoT Hub सिर्जना गर्नुहोस् `fruit-quality-detector` स्रोत समूह। यसको नाम अद्वितीय राख्नुहोस् र `fruit-quality-detector`.

1. भन्ने नामको IoT Edge उपकरण आफ्नो IoT Hub मा दर्ता गर्नुहोस्। `fruit-quality-detector-edge` यो काम गर्ने आदेश गैर-एज उपकरण दर्ता गर्न प्रयोग गरेको आदेशजस्तै हुन्छ, तर तपाईंले `--edge-enabled` फ्ल्याग दिनुहुन्छ।

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    यसलाई `<hub_name>` ले बदल्नुहोस्, जुन तपाईंको IoT Hub को नाम हो।

1. तलको आदेश प्रयोग गरी आफ्नो उपकरणको जडान स्ट्रिङ प्राप्त गर्नुहोस्:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    यसलाई `<hub_name>` ले बदल्नुहोस्, जुन तपाईंको IoT Hub को नाम हो।

    Take a copy of the connection string that is shown in the output.

## IoT Edge उपकरण सेटअप गर्नुहोस्

आफ्नो IoT Hub मा एज उपकरणको दर्ता सिर्जना गरेपछि, एज उपकरण सेटअप गर्न सक्नुहुन्छ।

### कार्य - IoT Edge Runtime स्थापना गरी सुरु गर्नुहोस्

**IoT Edge runtime ले Linux कन्टेनरहरू मात्र चलाउँछ.** यसलाई Linux मा वा Linux Virtual Machine प्रयोग गरेर Windows मा चलाउन सकिन्छ।

* यदि तपाईं IoT उपकरणका रूपमा Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, यसमा समर्थित Linux संस्करण चल्छ र यसले IoT Edge runtime होस्ट गर्न सक्छ। [Microsoft docs मा Linux का लागि Azure IoT Edge स्थापना गर्ने निर्देशिका](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) पालना गरी IoT Edge स्थापना गर्नुहोस् र जडान स्ट्रिङ सेट गर्नुहोस्।

    > 💁 सम्झनुहोस्, Raspberry Pi OS भनेको Debian Linux को एउटा संस्करण हो।

* यदि तपाईं Raspberry Pi प्रयोग गर्दै हुनुहुन्न तर Linux कम्प्युटर छ भने, त्यसमा IoT Edge runtime चलाउन सक्नुहुन्छ। [Microsoft docs मा Linux का लागि Azure IoT Edge स्थापना गर्ने निर्देशिका](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) पालना गरी IoT Edge स्थापना गर्नुहोस् र जडान स्ट्रिङ सेट गर्नुहोस्।

* यदि तपाईं Windows प्रयोग गर्दै हुनुहुन्छ भने, [Microsoft docs मा रहेको Windows उपकरणमा आफ्नो पहिलो IoT Edge module परिनियोजन गर्ने द्रुत सुरुवातको IoT Edge runtime स्थापना र सुरु गर्ने खण्ड](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)पालना गरेर Linux Virtual Machine मा IoT Edge runtime स्थापना गर्न सक्नुहुन्छ। *मोड्युल परिनियोजन गर्नुहोस्* खण्डमा पुगेपछि रोक्न सक्नुहुन्छ।

* यदि तपाईं macOS प्रयोग गर्दै हुनुहुन्छ भने, क्लाउडमा एउटा भर्चुअल मेसिन (VM) बनाएर IoT Edge उपकरणका रूपमा प्रयोग गर्न सक्नुहुन्छ। यी क्लाउडमा सिर्जना गर्न र इन्टरनेटमार्फत पहुँच गर्न सकिने कम्प्युटर हुन्। IoT Edge स्थापना भएको Linux VM बनाउन सक्नुहुन्छ। [IoT Edge चल्ने भर्चुअल मेसिन सिर्जना गर्ने निर्देशिका](vm-iotedge.md) पालना गरी यो कसरी गर्ने भन्ने निर्देशन लिनुहोस्।

## आफ्नो मोडेल निर्यात गर्नुहोस्

वर्गीकरणकर्तालाई एजमा चलाउन, यसलाई Custom Vision बाट निर्यात गर्नुपर्छ। Custom Vision ले दुई प्रकारका मोडेल बनाउन सक्छ—मानक र सघन मोडेल। सघन मोडेलहरूले मोडेलको आकार घटाउन विभिन्न विधि प्रयोग गर्छन्, जसले यसलाई IoT उपकरणहरूमा डाउनलोड र परिनियोजन गर्न पर्याप्त सानो बनाउँछ।

छवि वर्गीकरणकर्ता सिर्जना गर्दा, तपाईंले *Food* डोमेन प्रयोग गर्नुभएको थियो। यो खाना सम्बन्धी छविहरूमा तालिम दिन अनुकूलित गरिएको मोडेल संस्करण हो। Custom Vision मा तपाईं आफ्नो परियोजनाको डोमेन बदल्न र प्रशिक्षण डेटाबाट नयाँ डोमेनमा नयाँ मोडेल तालिम दिन सक्नुहुन्छ। Custom Vision ले समर्थन गर्ने सबै डोमेन मानक र सघन दुवै रूपमा उपलब्ध छन्।

### Food (सघन) डोमेन प्रयोग गरी आफ्नो मोडेललाई तालिम दिनुहोस्

1. Custom Vision पोर्टल खोल्नुहोस्: [CustomVision.ai](https://customvision.ai) र पहिले नै खुला छैन भने साइन इन गर्नुहोस्। त्यसपछि आफ्नो `fruit-quality-detector` परियोजना खोल्नुहोस्।

1. छान्नुहोस् **Settings** बटन (⚙ चिह्न)

1. सूचीमा *Domains* छान्नुहोस् *Food (सघन)*

1. अन्तर्गत *निर्यात क्षमताहरू*, सुनिश्चित गर्नुहोस् *आधारभूत प्लेटफर्महरू (Tensorflow, CoreML, ONNX, ...)* चयन गरिएको छ।

1. सेटिङ पृष्ठको तल, चयन गर्नुहोस् **परिवर्तनहरू सुरक्षित गर्नुहोस्**.

1. मोडेललाई फेरि तालिम दिनुहोस् र **तालिम दिनुहोस्** बटनमा *द्रुत तालिम*.

### कार्य - आफ्नो मोडेल निर्यात गर्नुहोस्

मोडेललाई तालिम दिइसकेपछि, यसलाई कन्टेनरका रूपमा निर्यात गर्नुपर्छ।

1. चयन गर्नुहोस् **कार्यसम्पादन** ट्याब, र कम्प्याक्ट डोमेन प्रयोग गरेर तालिम दिइएको आफ्नो पछिल्लो पुनरावृत्ति खोज्नुहोस्।

1. चयन गर्नुहोस् **निर्यात गर्नुहोस्** माथिको बटन।

1. चयन गर्नुहोस् **DockerFile**, त्यसपछि तपाईंको एज उपकरणसँग मिल्ने संस्करण छान्नुहोस्:

    * यदि तपाईं Linux कम्प्युटर, Windows कम्प्युटर वा Virtual Machine मा IoT Edge चलाउँदै हुनुहुन्छ भने, चयन गर्नुहोस् *Linux* संस्करण।
    * यदि तपाईं Raspberry Pi मा IoT Edge चलाउँदै हुनुहुन्छ भने, चयन गर्नुहोस् *ARM (Raspberry Pi 3)* संस्करण।

    > 🎓 कन्टेनरहरू व्यवस्थापन गर्न Docker सबैभन्दा लोकप्रिय उपकरणहरूमध्ये एक हो, र DockerFile कन्टेनर कसरी सेटअप गर्ने भन्ने निर्देशनहरूको एउटा सेट हो।

1. चयन गर्नुहोस् **निर्यात गर्नुहोस्** Custom Vision लाई सम्बन्धित फाइलहरू सिर्जना गर्न लगाउन, त्यसपछि **डाउनलोड गर्नुहोस्** तिनीहरूलाई zip फाइलमा डाउनलोड गर्न।

1. फाइलहरू आफ्नो कम्प्युटरमा सुरक्षित गर्नुहोस्, त्यसपछि फोल्डर अनजिप गर्नुहोस्।

## डिप्लोयमेन्टका लागि आफ्नो कन्टेनर तयार गर्नुहोस्

![कन्टेनरहरू निर्माण गरिन्छ र त्यसपछि कन्टेनर रजिस्ट्रीमा पठाइन्छ; IoT Edge प्रयोग गरेर कन्टेनर रजिस्ट्रीबाट एज उपकरणमा डिप्लोय गरिन्छ](../../../../../translated_images/ne/container-edge-flow.c246050dd60ceefd.webp)

तपाईंले आफ्नो मोडेल डाउनलोड गरिसकेपछि, यसलाई कन्टेनरमा निर्माण गरी कन्टेनर रजिस्ट्रीमा पठाउनुपर्छ—कन्टेनरहरू भण्डारण गर्न सकिने अनलाइन स्थान। त्यसपछि IoT Edge ले रजिस्ट्रीबाट कन्टेनर डाउनलोड गरेर तपाईंको उपकरणमा पठाउन सक्छ।

![Azure Container Registry को लोगो](../../../../../translated_images/ne/azure-container-registry-logo.09494206991d4b29.webp)

यस पाठका लागि तपाईंले Azure Container Registry प्रयोग गर्नुहुनेछ। यो निःशुल्क सेवा होइन, त्यसैले खर्च बचाउनका लागि काम सकिएपछि [आफ्नो परियोजना सफा गर्नुहोस्](../../../clean-up.md) भन्ने कुरा सुनिश्चित गर्नुहोस्।

> 💁 Azure Container Registry प्रयोग गर्दा लाग्ने खर्च तपाईंले यहाँ हेर्न सक्नुहुन्छ [Azure Container Registry को मूल्य निर्धारण पृष्ठ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### कार्य - Docker स्थापना गर्नुहोस्

क्लासिफायर निर्माण र डिप्लोय गर्न, तपाईंले स्थापना गर्नुपर्ने हुन सक्छ [Docker](https://www.docker.com/).

यदि तपाईंले IoT Edge स्थापना गरेको भन्दा फरक उपकरणबाट आफ्नो कन्टेनर निर्माण गर्ने योजना छ भने मात्र यो गर्नुपर्छ—IoT Edge स्थापना गर्दा Docker पनि स्थापना हुन्छ।

1. यदि तपाईं आफ्नो IoT Edge उपकरणभन्दा फरक उपकरणमा Docker कन्टेनर निर्माण गर्दै हुनुहुन्छ भने, Docker स्थापना गर्न [Docker स्थापना पृष्ठ](https://www.docker.com/products/docker-desktop) मा दिइएका निर्देशनहरू पालना गरी Docker Desktop वा Docker engine स्थापना गर्नुहोस्। स्थापना भएपछि यो चलिरहेको छ भनी सुनिश्चित गर्नुहोस्।

### कार्य - कन्टेनर रजिस्ट्री स्रोत सिर्जना गर्नुहोस्

1. Azure Container Registry स्रोत सिर्जना गर्न आफ्नो टर्मिनल वा कमाण्ड प्रम्प्टबाट निम्न कमाण्ड चलाउनुहोस्:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    यसलाई बदल्नुहोस् `<Container registry name>` आफ्नो कन्टेनर रजिस्ट्रीका लागि अक्षर र अङ्क मात्र प्रयोग गरेर एउटा अद्वितीय नाम राख्नुहोस्। यसलाई `fruitqualitydetector`मा आधारित राख्नुहोस्। यो नाम कन्टेनर रजिस्ट्रीमा पहुँच गर्ने URL को भाग बन्छ, त्यसैले विश्वव्यापी रूपमा अद्वितीय हुनुपर्छ।

1. निम्न कमाण्ड प्रयोग गरेर Azure Container Registry मा लग इन गर्नुहोस्:

    ```sh
    az acr login --name <Container registry name>
    ```

    यसलाई बदल्नुहोस् `<Container registry name>` आफ्नो कन्टेनर रजिस्ट्रीका लागि प्रयोग गरेको नामले।

1. निम्न कमाण्ड प्रयोग गरेर कन्टेनर रजिस्ट्रीलाई एडमिन मोडमा राख्नुहोस्, ताकि तपाईं पासवर्ड बनाउन सक्नुहोस्:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    यसलाई बदल्नुहोस् `<Container registry name>` आफ्नो कन्टेनर रजिस्ट्रीका लागि प्रयोग गरेको नामले।

1. निम्न कमाण्ड प्रयोग गरेर आफ्नो कन्टेनर रजिस्ट्रीका लागि पासवर्डहरू बनाउनुहोस्:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    यसलाई बदल्नुहोस् `<Container registry name>` आफ्नो कन्टेनर रजिस्ट्रीका लागि प्रयोग गरेको नामले।

    Take a copy of the value of `PASSWORD`, as you will need this later.

### कार्य - आफ्नो कन्टेनर निर्माण गर्नुहोस्

तपाईंले Custom Vision बाट डाउनलोड गरेको फाइल भनेको कन्टेनर कसरी निर्माण गर्ने भन्ने निर्देशनहरू भएको DockerFile हो। यसमा तपाईंको custom vision मोडेल होस्ट गर्न कन्टेनरभित्र चल्ने एप्लिकेसन कोड र त्यसलाई कल गर्ने REST API पनि हुन्छ। Docker प्रयोग गरेर DockerFile बाट ट्याग गरिएको कन्टेनर निर्माण गरी आफ्नो कन्टेनर रजिस्ट्रीमा पठाउन सक्नुहुन्छ।

> 🎓 कन्टेनरहरूलाई नाम र संस्करण तोक्ने ट्याग दिइन्छ। कन्टेनर अद्यावधिक गर्नुपर्दा, उही ट्याग तर नयाँ संस्करण प्रयोग गरेर निर्माण गर्न सक्नुहुन्छ।

1. आफ्नो टर्मिनल वा कमाण्ड प्रम्प्ट खोल्नुहोस् र Custom Vision बाट डाउनलोड गरेको अनजिप गरिएको मोडेल भएको स्थानमा जानुहोस्।

1. इमेज निर्माण गर्न र ट्याग गर्न निम्न कमाण्ड चलाउनुहोस्:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    यसलाई बदल्नुहोस् `<platform>` यो कन्टेनर चल्ने प्लेटफर्मले। यदि तपाईं Raspberry Pi मा IoT Edge चलाउँदै हुनुहुन्छ भने, यसलाई `linux/armhf`मा सेट गर्नुहोस्; अन्यथा यसलाई `linux/amd64`.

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

### कार्य - आफ्नो कन्टेनर कन्टेनर रजिस्ट्रीमा पठाउनुहोस्

1. आफ्नो कन्टेनर कन्टेनर रजिस्ट्रीमा पठाउन निम्न कमाण्ड प्रयोग गर्नुहोस्:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    यसलाई बदल्नुहोस् `<Container registry name>` आफ्नो कन्टेनर रजिस्ट्रीका लागि प्रयोग गरेको नामले।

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

1. पठाइएको पुष्टि गर्न, निम्न कमाण्ड प्रयोग गरेर आफ्नो रजिस्ट्रीमा भएका कन्टेनरहरू सूचीबद्ध गर्न सक्नुहुन्छ:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    यसलाई बदल्नुहोस् `<Container registry name>` आफ्नो कन्टेनर रजिस्ट्रीका लागि प्रयोग गरेको नामले।

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    आउटपुटमा तपाईंको क्लासिफायर सूचीबद्ध भएको देख्नुहुनेछ।

## आफ्नो कन्टेनर डिप्लोय गर्नुहोस्

अब तपाईंको कन्टेनर IoT Edge उपकरणमा डिप्लोय गर्न सकिन्छ। डिप्लोय गर्न, तपाईंले डिप्लोयमेन्ट म्यानिफेस्ट परिभाषित गर्नुपर्छ—यो एज उपकरणमा डिप्लोय गरिने मोड्युलहरूको सूची भएको JSON कागजात हो।

### कार्य - डिप्लोयमेन्ट म्यानिफेस्ट सिर्जना गर्नुहोस्

1. नयाँ फाइल सिर्जना गरी यसको नाम राख्नुहोस् `deployment.json` आफ्नो कम्प्युटरको कुनै स्थानमा।

1. यस फाइलमा निम्न सामग्री थप्नुहोस्:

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

    > 💁 यो फाइल तपाईंले यहाँ पाउन सक्नुहुन्छ [कोड-डिप्लोयमेन्ट/डिप्लोयमेन्ट](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) फोल्डरमा।

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. आफ्नो डिप्लोयमेन्ट म्यानिफेस्ट भएको फोल्डरबाट, निम्न कमाण्ड चलाउनुहोस्:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    यसलाई बदल्नुहोस् `<hub_name>` आफ्नो IoT Hub को नामले।

    The image classifier module will be deployed to your edge device.

### कार्य - क्लासिफायर चलिरहेको छ भनी पुष्टि गर्नुहोस्

1. IoT Edge उपकरणमा जडान गर्नुहोस्:

    * यदि तपाईं IoT Edge चलाउन Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, आफ्नो टर्मिनलबाट वा VS Code मा रिमोट SSH सत्रमार्फत ssh प्रयोग गरी जडान गर्नुहोस्
    * यदि तपाईं Windows मा Linux कन्टेनरभित्र IoT Edge चलाउँदै हुनुहुन्छ भने, [कन्फिगरेसन सफल भएको पुष्टि गर्ने मार्गदर्शिका](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) का चरणहरू पालना गरी IoT Edge उपकरणमा जडान गर्नुहोस्।
    * यदि तपाईं Virtual Machine मा IoT Edge चलाउँदै हुनुहुन्छ भने, उक्त मेसिनमा SSH मार्फत जडान गर्न `adminUsername` र `password` VM सिर्जना गर्दा सेट गर्नुभएको जानकारी प्रयोग गर्नुहोस्, साथै IP ठेगाना वा DNS नाम प्रयोग गर्नुहोस्:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        वा:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        सोधिएमा आफ्नो पासवर्ड प्रविष्ट गर्नुहोस्

1. जडान भएपछि, IoT Edge मोड्युलहरूको सूची प्राप्त गर्न निम्न कमाण्ड चलाउनुहोस्:

    ```sh
    iotedge list
    ```

    > 💁 यो कमाण्ड चलाउन तपाईंले `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. निम्न कमाण्ड प्रयोग गरेर Image classifier मोड्युलका लगहरू जाँच्नुहोस्:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 यो कमाण्ड चलाउन तपाईंले `sudo`.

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

### कार्य - इमेज क्लासिफायर परीक्षण गर्नुहोस्

1. IoT Edge एजेन्ट चलिरहेको कम्प्युटरको IP ठेगाना वा होस्ट नाम प्रयोग गरेर CURL मार्फत इमेज क्लासिफायर परीक्षण गर्न सक्नुहुन्छ। IP ठेगाना पत्ता लगाउनुहोस्:

    * यदि तपाईं IoT Edge चलिरहेको त्यही मेसिनमा हुनुहुन्छ भने, होस्ट नामका रूपमा `localhost` प्रयोग गर्न सक्नुहुन्छ।
    * यदि तपाईं VM प्रयोग गर्दै हुनुहुन्छ भने, VM को IP ठेगाना वा DNS नाम प्रयोग गर्न सक्नुहुन्छ
    * अन्यथा, IoT Edge चलिरहेको मेसिनको IP ठेगाना प्राप्त गर्न सक्नुहुन्छ:
      * Windows 10 मा, [आफ्नो IP ठेगाना पत्ता लगाउने मार्गदर्शिका](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * पालना गर्नुहोस्। macOS मा, [Mac मा आफ्नो IP ठेगाना कसरी पत्ता लगाउने मार्गदर्शिका](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * पालना गर्नुहोस्। Linux मा, [Linux मा आफ्नो IP ठेगाना कसरी पत्ता लगाउने मार्गदर्शिका](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. को निजी IP ठेगाना पत्ता लगाउने खण्ड हेर्नुहोस्। निम्न curl कमाण्ड चलाएर स्थानीय फाइलबाट कन्टेनर परीक्षण गर्न सक्नुहुन्छ:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    यसलाई बदल्नुहोस् `<IP address or name>` IoT Edge चलिरहेको कम्प्युटरको IP ठेगाना वा होस्ट नामले। परीक्षण गर्नुपर्ने फाइलको नामले `<file_Name>` लाई बदल्नुहोस्।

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

    > 💁 यहाँ prediction key उपलब्ध गराउनु पर्दैन, किनभने यसले Azure स्रोत प्रयोग गर्दैन। यसको सट्टा, सार्वजनिक endpoint र API key मा निर्भर हुनुको सट्टा आन्तरिक सुरक्षा आवश्यकताअनुसार आन्तरिक नेटवर्कमा सुरक्षा कन्फिगर गरिन्छ।

## आफ्नो IoT Edge उपकरण प्रयोग गर्नुहोस्

अब तपाईंको Image Classifier IoT Edge उपकरणमा डिप्लोय भइसकेको छ, त्यसैले तपाईं यसलाई आफ्नो IoT उपकरणबाट प्रयोग गर्न सक्नुहुन्छ।

### कार्य - आफ्नो IoT Edge उपकरण प्रयोग गर्नुहोस्

IoT Edge क्लासिफायर प्रयोग गरेर छविहरू वर्गीकरण गर्न सम्बन्धित मार्गदर्शिकाका चरणहरू पूरा गर्नुहोस्:

* [Arduino - Wio Terminal](wio-terminal.md)
* [एकल-बोर्ड कम्प्युटर - Raspberry Pi/भर्चुअल IoT उपकरण](single-board-computer.md)

### मोडेललाई पुनःतालिम दिनु

IoT Edge मा इमेज क्लासिफायर चलाउनुको एउटा बेफाइदा के हो भने तिनीहरू तपाईंको Custom Vision परियोजनासँग जोडिएका हुँदैनन्। Custom Vision को **पूर्वानुमानहरू** ट्याब हेर्नुभयो भने, एज-आधारित क्लासिफायरले वर्गीकरण गरेका छविहरू देख्नुहुने छैन।

यही अपेक्षित व्यवहार हो—वर्गीकरणका लागि छविहरू क्लाउडमा पठाइँदैनन्, त्यसैले ती क्लाउडमा उपलब्ध हुँदैनन्। IoT Edge प्रयोग गर्नुको एउटा फाइदा गोपनीयता हो; यसले छविहरूलाई तपाईंको नेटवर्कबाहिर जानबाट रोक्छ। अर्को फाइदा अफलाइनमा काम गर्न सक्नु हो, त्यसैले उपकरणमा इन्टरनेट जडान नहुँदा छविहरू अपलोड गर्न निर्भर हुनुपर्दैन। यसको बेफाइदा भनेको तपाईंको मोडेल सुधार्नु हो—इमेज क्लासिफायर सुधार्न र पुनःतालिम दिन हातैले फेरि वर्गीकरण गर्न सकिने गरी छविहरू भण्डारण गर्ने अर्को तरिका कार्यान्वयन गर्नुपर्ने हुन्छ।

✅ क्लासिफायरलाई पुनःतालिम दिन छविहरू अपलोड गर्ने तरिकाबारे सोच्नुहोस्।

---

## 🚀 चुनौती

एज उपकरणहरूमा AI मोडेलहरू चलाउँदा क्लाउडमा भन्दा छिटो हुन सक्छ, किनभने नेटवर्कको दूरी छोटो हुन्छ। तर मोडेल चलाउने हार्डवेयर क्लाउडको जति शक्तिशाली नहुन सक्छ, त्यसैले ढिलो पनि हुन सक्छ।

समय मापन गरी एज उपकरणमा गरिएको कल क्लाउडमा गरिएको कलभन्दा छिटो वा ढिलो छ कि तुलना गर्नुहोस्। फरक हुनु वा नहुनुको कारणबारे सोच्नुहोस्। विशेष हार्डवेयर प्रयोग गरेर एजमा AI मोडेलहरू छिटो चलाउने उपायहरू खोज्नुहोस्।

## व्याख्यानपछिको प्रश्नोत्तरी

[व्याख्यानपछिको प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## पुनरावलोकन र स्व-अध्ययन

* कन्टेनरबारे थप पढ्नुहोस् [Wikipedia को OS-स्तर भर्चुअलाइजेसन पृष्ठमा](https://wikipedia.org/wiki/OS-level_virtualization)
* एज कम्प्युटिङबारे थप पढ्नुहोस्, विशेष गरी 5G ले एज कम्प्युटिङको विस्तारमा कसरी मद्दत गर्न सक्छ भन्नेबारे [NetworkWorld मा रहेको ‘एज कम्प्युटिङ के हो र यो किन महत्त्वपूर्ण छ?’ लेखमा](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge मा AI सेवाहरू चलाउनेबारे थप जान्नुहोस् [Microsoft Channel9 को Learn Live कार्यक्रममा Edge मा पहिल्यै निर्माण गरिएको AI सेवामार्फत भाषा पहिचान गर्न Azure IoT Edge कसरी प्रयोग गर्ने भन्ने एपिसोड हेरेर](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## असाइनमेन्ट

[एजमा अन्य सेवाहरू चलाउनुहोस्](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->