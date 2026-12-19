# एजवर तुमचा फळांचा डिटेक्टर चालवा

![या धड्याचा स्केच-नोट आढावा](../../../../../translated_images/mr/lesson-17.bc333c3c35ba8e42.webp)

> स्केच-नोटचे चित्रकार [Nitya Narasimhan](https://github.com/nitya). मोठ्या आवृत्तीसाठी चित्रावर क्लिक करा.

या व्हिडिओमध्ये IoT उपकरणांवर इमेज क्लासिफायर चालवण्याचा आढावा दिला आहे. हा विषय या धड्यात समाविष्ट केला आहे.

[![Azure IoT Edge वर Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## धड्यापूर्वीची प्रश्नमंजुषा

[धड्यापूर्वीची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## परिचय

मागील धड्यात तुम्ही तुमच्या इमेज क्लासिफायरचा वापर करून पिकलेली आणि न पिकलेली फळे ओळखली. यासाठी तुमच्या IoT उपकरणाच्या कॅमेऱ्याने टिपलेले चित्र इंटरनेटवरून क्लाउड सेवेकडे पाठवले. या विनंत्यांना वेळ लागतो, त्यासाठी पैसे खर्च होतात आणि तुम्ही वापरत असलेल्या चित्रांच्या डेटाच्या प्रकारानुसार गोपनीयतेवरही परिणाम होऊ शकतो.

या धड्यात तुम्ही मशीन लर्निंग (ML) मॉडेल्स एजवर कशी चालवायची हे शिकाल—क्लाउडऐवजी तुमच्या स्वतःच्या नेटवर्कवर चालणाऱ्या IoT उपकरणांवर. एज कंप्युटिंग आणि क्लाउड कंप्युटिंगचे फायदे व तोटे, तुमचे AI मॉडेल एजवर कसे तैनात करायचे आणि तुमच्या IoT उपकरणावरून त्याचा वापर कसा करायचा हे तुम्ही शिकाल.

या धड्यात आपण पुढील गोष्टी पाहणार आहोत:

* [एज कंप्युटिंग](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge उपकरणाची नोंदणी करा](#register-an-iot-edge-device)
* [IoT Edge उपकरण सेट अप करा](#set-up-an-iot-edge-device)
* [तुमचे मॉडेल निर्यात करा](#export-your-model)
* [तुमचा कंटेनर तैनातीसाठी तयार करा](#prepare-your-container-for-deployment)
* [तुमचा कंटेनर तैनात करा](#deploy-your-container)
* [तुमचे IoT Edge उपकरण वापरा](#use-your-iot-edge-device)

## एज कंप्युटिंग

एज कंप्युटिंगमध्ये IoT डेटावर प्रक्रिया करणारे संगणक, डेटा जिथे निर्माण होतो त्याच्या शक्य तितके जवळ ठेवले जातात. ही प्रक्रिया क्लाउडमध्ये करण्याऐवजी ती क्लाउडच्या काठावर—म्हणजे तुमच्या अंतर्गत नेटवर्कमध्ये—हलवली जाते.

![क्लाउडमधील इंटरनेट सेवा आणि स्थानिक नेटवर्कवरील IoT उपकरणे दाखवणारा आर्किटेक्चर आकृतीबंध](../../../../../translated_images/mr/cloud-without-edge.b4da641f6022c95e.webp)

आत्तापर्यंतच्या धड्यांमध्ये, तुम्ही उपकरणांद्वारे डेटा गोळा करून विश्लेषणासाठी क्लाउडवर पाठवला. क्लाउडमध्ये सर्व्हरलेस फंक्शन्स किंवा AI मॉडेल्स चालवली.

![स्थानिक नेटवर्कवरील IoT उपकरणे एज उपकरणांशी जोडलेली आणि ती एज उपकरणे क्लाउडशी जोडलेली दाखवणारा आर्किटेक्चर आकृतीबंध](../../../../../translated_images/mr/cloud-with-edge.1e26462c62c126fe.webp)

एज कंप्युटिंगमध्ये काही क्लाउड सेवा क्लाउडमधून काढून IoT उपकरणांसोबत त्याच नेटवर्कवर चालणाऱ्या संगणकांवर हलवल्या जातात; गरज असेल तेव्हाच क्लाउडशी संवाद साधला जातो. उदाहरणार्थ, फळे पिकली आहेत का हे तपासण्यासाठी तुम्ही एज उपकरणांवर AI मॉडेल्स चालवू शकता आणि फक्त विश्लेषणाचा डेटा क्लाउडवर पाठवू शकता, जसे की पिकलेल्या आणि न पिकलेल्या फळांची संख्या.

✅ तुम्ही आतापर्यंत तयार केलेल्या IoT अनुप्रयोगांचा विचार करा. त्यांपैकी कोणते भाग एजवर हलवता येतील?

### फायदे

एज कंप्युटिंगचे फायदे पुढीलप्रमाणे आहेत:

1. **वेग** - वेळेच्या दृष्टीने संवेदनशील डेटासाठी एज कंप्युटिंग आदर्श आहे, कारण इंटरनेटवरून विनंत्या करण्याऐवजी उपकरणाच्या नेटवर्कवरच कृती केल्या जातात. अंतर्गत नेटवर्कचा वेग इंटरनेट कनेक्शनपेक्षा बराच जास्त असू शकतो आणि डेटा खूपच कमी अंतरावरून प्रवास करतो, त्यामुळे अधिक वेग मिळतो.

    > 💁 इंटरनेट कनेक्शनसाठी ऑप्टिकल केबल्स वापरल्यामुळे डेटा प्रकाशाच्या वेगाने प्रवास करू शकतो; तरीही क्लाउड सेवा पुरवठादारांपर्यंत जगभर प्रवास करताना डेटाला वेळ लागू शकतो. उदाहरणार्थ, तुम्ही युरोपमधून अमेरिकेतील क्लाउड सेवांकडे डेटा पाठवत असल्यास, अटलांटिक महासागर ओलांडून ऑप्टिकल केबलमधून जाण्यास डेटाला किमान 28ms लागतात. अटलांटिकपार केबलपर्यंत डेटा पोहोचवण्याचा, विद्युत संकेतांचे प्रकाश संकेतांत आणि पलीकडच्या बाजूला पुन्हा विद्युत संकेतांत रूपांतर करण्याचा, तसेच ऑप्टिकल केबलमधून क्लाउड सेवा पुरवठादारापर्यंत जाण्याचा वेळ यात धरलेला नाही.

    एज कंप्युटिंगमुळे नेटवर्कवरील वाहतूकही कमी होते. त्यामुळे इंटरनेट कनेक्शनसाठी उपलब्ध असलेल्या मर्यादित बँडविड्थवरील गर्दीमुळे तुमच्या डेटाचा वेग मंदावण्याचा धोका कमी होतो.

1. **दूरस्थ ठिकाणी उपलब्धता** - कनेक्टिव्हिटी मर्यादित असताना, अजिबात नसताना किंवा सतत कनेक्टिव्हिटी वापरणे खूप महाग असताना एज कंप्युटिंग काम करते. उदाहरणार्थ, पायाभूत सुविधा मर्यादित असलेल्या मानवतावादी आपत्तीग्रस्त भागांत किंवा विकसनशील देशांत काम करताना.

1. **कमी खर्च** - एज उपकरणावर डेटा गोळा करणे, साठवणे, विश्लेषित करणे आणि कृती सुरू करणे यामुळे क्लाउड सेवांचा वापर कमी होतो आणि तुमच्या IoT अनुप्रयोगाचा एकूण खर्च कमी होऊ शकतो. अलीकडे एज कंप्युटिंगसाठी डिझाइन केलेल्या उपकरणांची संख्या वाढली आहे; उदाहरणार्थ, AI प्रवेगक बोर्ड [NVIDIA चे Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), जे GPU-आधारित हार्डवेअर वापरून AI वर्कलोड्स चालवू शकते आणि ज्यांची किंमत US$100.

1. **गोपनीयता आणि सुरक्षा** - एज कंप्युटिंगमध्ये डेटा तुमच्या नेटवर्कवरच राहतो आणि क्लाउडवर अपलोड होत नाही. संवेदनशील आणि वैयक्तिक ओळख पटवणाऱ्या माहितीसाठी हे अनेकदा पसंत केले जाते. विशेषतः, विश्लेषण झाल्यानंतर डेटा साठवण्याची गरज नसल्याने डेटा लीक होण्याचा धोका खूप कमी होतो. वैद्यकीय डेटा आणि सुरक्षा कॅमेऱ्यांचे चित्रण ही याची उदाहरणे आहेत.

1. **असुरक्षित उपकरणांचे व्यवस्थापन** - ज्ञात सुरक्षा त्रुटी असलेली उपकरणे थेट तुमच्या नेटवर्कला किंवा इंटरनेटला जोडायची नसतील, तर त्यांना स्वतंत्र नेटवर्कवर असलेल्या IoT Edge गेटवे उपकरणाशी जोडू शकता. हे एज उपकरण नंतर तुमच्या व्यापक नेटवर्कशी किंवा इंटरनेटशीही जोडले जाऊ शकते आणि ये-जा करणाऱ्या डेटाचा प्रवाह व्यवस्थापित करू शकते.

1. **विसंगत उपकरणांसाठी समर्थन** - IoT Hub शी जोडता न येणारी उपकरणे तुमच्याकडे असल्यास—उदाहरणार्थ, फक्त HTTP कनेक्शन वापरून जोडता येणारी किंवा जोडणीसाठी फक्त Bluetooth असलेली उपकरणे—तुम्ही IoT Edge उपकरणाचा गेटवे म्हणून वापर करून संदेश IoT Hub कडे पाठवू शकता.

✅ थोडे संशोधन करा: एज कंप्युटिंगचे आणखी कोणते फायदे असू शकतात?

### तोटे

एज कंप्युटिंगचे काही तोटे आहेत; अशा वेळी क्लाउड हा अधिक योग्य पर्याय असू शकतो:

1. **विस्तारक्षमता आणि लवचिकता** - सर्व्हर आणि इतर संसाधने वाढवून किंवा कमी करून क्लाउड कंप्युटिंग नेटवर्क आणि डेटाच्या गरजांनुसार रिअल टाइममध्ये बदलू शकते. अधिक एज संगणक जोडण्यासाठी मात्र हाताने अधिक उपकरणे जोडावी लागतात.

1. **विश्वसनीयता आणि लवचिकता** - क्लाउड कंप्युटिंगमध्ये अतिरिक्त सुरक्षितता आणि आपत्ती पुनर्प्राप्तीसाठी अनेकदा अनेक ठिकाणी अनेक सर्व्हर असतात. एजवर तितक्याच पातळीची अतिरिक्त सुरक्षितता मिळवण्यासाठी मोठी गुंतवणूक आणि बरेच कॉन्फिगरेशन करावे लागते.

1. **देखभाल** - क्लाउड सेवा पुरवठादार प्रणालीची देखभाल आणि अद्यतने पुरवतात.

✅ थोडे संशोधन करा: एज कंप्युटिंगचे आणखी कोणते तोटे असू शकतात?

एज कंप्युटिंगचे तोटे हे मुळात क्लाउड वापरण्याच्या फायद्यांच्या उलट आहेत—क्लाउड सेवा पुरवठादारांच्या कौशल्यावर आणि मोठ्या प्रमाणावरील संसाधनांवर अवलंबून राहण्याऐवजी तुम्हाला ही उपकरणे स्वतः तयार करून व्यवस्थापित करावी लागतात.

एज कंप्युटिंगच्या स्वरूपामुळे काही धोके कमी होतात. उदाहरणार्थ, कारखान्यातील यंत्रसामग्रीचा डेटा गोळा करणारे एज उपकरण असल्यास, आपत्ती पुनर्प्राप्तीच्या काही परिस्थितींचा विचार करण्याची गरज नसते. कारखान्याचा वीजपुरवठा खंडित झाल्यास, अतिरिक्त एज उपकरणाची गरज नसते; कारण एज उपकरण प्रक्रिया करत असलेला डेटा निर्माण करणारी यंत्रेही वीजेविना असतील.

IoT प्रणालींसाठी, तुम्हाला अनेकदा क्लाउड आणि एज कंप्युटिंग यांचे मिश्रण हवे असते. प्रणालीच्या, तिच्या ग्राहकांच्या आणि देखभाल करणाऱ्यांच्या गरजांनुसार प्रत्येक सेवेचा उपयोग करता येतो.

## Azure IoT Edge

![Azure IoT Edge लोगो](../../../../../translated_images/mr/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ही अशी सेवा आहे जी वर्कलोड्स क्लाउडमधून एजवर हलवण्यास मदत करते. तुम्ही एखादे उपकरण एज उपकरण म्हणून सेट अप करता आणि क्लाउडवरून त्या एज उपकरणावर कोड तैनात करू शकता. यामुळे क्लाउड आणि एज या दोन्हींच्या क्षमता एकत्र वापरता येतात.

> 🎓 *वर्कलोड्स* हा शब्द AI मॉडेल्स, अनुप्रयोग किंवा सर्व्हरलेस फंक्शन्स यांसारखे काही प्रकारचे काम करणाऱ्या कोणत्याही सेवेसाठी वापरला जातो.

उदाहरणार्थ, तुम्ही क्लाउडमध्ये इमेज क्लासिफायरला प्रशिक्षण देऊ शकता आणि नंतर क्लाउडवरून ते एज उपकरणावर तैनात करू शकता. त्यानंतर तुमचे IoT उपकरण चित्रे इंटरनेटवरून पाठवण्याऐवजी वर्गीकरणासाठी एज उपकरणाकडे पाठवते. मॉडेलची नवीन आवृत्ती तैनात करायची असल्यास, तुम्ही क्लाउडमध्ये त्याला प्रशिक्षण देऊ शकता आणि IoT Edge वापरून एज उपकरणावरील मॉडेल नवीन आवृत्तीने अद्ययावत करू शकता.

> 🎓 IoT Edge वर तैनात केलेल्या सॉफ्टवेअरला *मॉड्यूल्स*. असे म्हणतात. डीफॉल्टनुसार IoT Edge, IoT Hub शी संवाद साधणारी मॉड्यूल्स चालवते; उदाहरणार्थ, `edgeAgent` आणि `edgeHub` मॉड्यूल्स. तुम्ही इमेज क्लासिफायर तैनात करता, तेव्हा ते अतिरिक्त मॉड्यूल म्हणून तैनात केले जाते.

IoT Edge हे IoT Hub मध्येच समाविष्ट आहे. त्यामुळे IoT उपकरणांचे व्यवस्थापन करण्यासाठी वापरत असलेल्या त्याच सेवेद्वारे, त्याच पातळीच्या सुरक्षिततेसह, एज उपकरणांचे व्यवस्थापन करता येते.

IoT Edge कोड चालवते *कंटेनर्समधून* - ही स्वतंत्र अनुप्रयोग असतात, जी तुमच्या संगणकावरील इतर अनुप्रयोगांपासून वेगळी चालतात. कंटेनर चालवल्यावर तो तुमच्या संगणकाच्या आत चालणाऱ्या स्वतंत्र संगणकासारखा वागतो; त्यात स्वतःचे सॉफ्टवेअर, सेवा आणि अनुप्रयोग चालतात. कंटेनरला एखादा फोल्डर शेअर करण्यासारख्या गोष्टींची परवानगी दिल्याशिवाय, बहुतेक वेळा त्याला तुमच्या संगणकावरील कोणत्याही गोष्टीचा वापर करता येत नाही. त्यानंतर कंटेनर खुल्या पोर्टद्वारे सेवा उपलब्ध करून देतो; त्या पोर्टशी तुम्ही जोडले जाऊ शकता किंवा तो तुमच्या नेटवर्कसाठी खुला करू शकता.

![कंटेनरकडे पुनर्निर्देशित केलेली वेब विनंती](../../../../../translated_images/mr/container-web-browser.4ee81dd4f0d8838c.webp)

उदाहरणार्थ, पोर्ट 80 या डीफॉल्ट HTTP पोर्टवर वेबसाइट चालवणारा कंटेनर तुमच्याकडे असू शकतो. त्यानंतर ती वेबसाइट तुमच्या संगणकावरही पोर्ट 80 वर उपलब्ध करून देता येते.

✅ थोडे संशोधन करा: कंटेनर्स आणि Docker किंवा Moby सारख्या सेवांबद्दल अधिक वाचा.

इमेज क्लासिफायर डाउनलोड करून ते कंटेनर म्हणून तैनात करण्यासाठी तुम्ही Custom Vision वापरू शकता. हे क्लासिफायर थेट उपकरणावर चालवता येतात किंवा IoT Edge द्वारे तैनात करता येतात. कंटेनरमध्ये चालू झाल्यावर, क्लाउड आवृत्तीप्रमाणेच REST API वापरून त्यांच्याशी संवाद साधता येतो; मात्र एंडपॉइंट हा कंटेनर चालवणाऱ्या Edge उपकरणाकडे निर्देशित असतो.

## IoT Edge उपकरणाची नोंदणी करा

IoT Edge उपकरण वापरण्यासाठी त्याची IoT Hub मध्ये नोंदणी करणे आवश्यक आहे.

### कार्य - IoT Edge उपकरणाची नोंदणी करा

1. येथे IoT Hub तयार करा `fruit-quality-detector` संसाधन गट. त्याला यावर आधारित एक अद्वितीय नाव द्या `fruit-quality-detector`.

1. तुमच्या IoT Hub मध्ये `fruit-quality-detector-edge` नावाचे IoT Edge उपकरण नोंदवा. हे करण्याची कमांड, एज नसलेले उपकरण नोंदवण्यासाठी वापरल्या जाणाऱ्या कमांडसारखीच आहे; मात्र तुम्ही `--edge-enabled` फ्लॅग द्याल.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    याच्या जागी `<hub_name>` तुमच्या IoT Hub चे नाव द्या.

1. पुढील कमांड वापरून तुमच्या उपकरणाची कनेक्शन स्ट्रिंग मिळवा:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    याच्या जागी `<hub_name>` तुमच्या IoT Hub चे नाव द्या.

    Take a copy of the connection string that is shown in the output.

## IoT Edge उपकरण सेट अप करा

तुमच्या IoT Hub मध्ये एज उपकरणाची नोंदणी तयार केल्यानंतर, तुम्ही एज उपकरण सेट अप करू शकता.

### कार्य - IoT Edge Runtime इन्स्टॉल करून सुरू करा

**IoT Edge runtime फक्त Linux कंटेनर्स चालवते.** ते Linux वर किंवा Linux Virtual Machines वापरून Windows वर चालवता येते.

* तुम्ही Raspberry Pi हे IoT उपकरण म्हणून वापरत असल्यास, त्यावर Linux ची समर्थित आवृत्ती चालते आणि ते IoT Edge runtime होस्ट करू शकते. पुढील मार्गदर्शकाचे अनुसरण करा [Microsoft docs वरील Linux साठी Azure IoT Edge इन्स्टॉल करण्याचे मार्गदर्शक](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge इन्स्टॉल करण्यासाठी आणि कनेक्शन स्ट्रिंग सेट करण्यासाठी.

    > 💁 लक्षात ठेवा, Raspberry Pi OS ही Debian Linux ची एक आवृत्ती आहे.

* तुम्ही Raspberry Pi वापरत नसाल, पण तुमच्याकडे Linux संगणक असेल, तर तुम्ही IoT Edge runtime चालवू शकता. पुढील मार्गदर्शकाचे अनुसरण करा [Microsoft docs वरील Linux साठी Azure IoT Edge इन्स्टॉल करण्याचे मार्गदर्शक](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge इन्स्टॉल करण्यासाठी आणि कनेक्शन स्ट्रिंग सेट करण्यासाठी.

* तुम्ही Windows वापरत असल्यास, पुढील मार्गदर्शकाचे अनुसरण करून Linux Virtual Machine मध्ये IoT Edge runtime इन्स्टॉल करू शकता [Microsoft docs वरील Windows उपकरणावर तुमचे पहिले IoT Edge मॉड्यूल तैनात करा या द्रुत प्रारंभ मार्गदर्शकातील IoT Edge runtime इन्स्टॉल करा आणि सुरू करा हा विभाग](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). तुम्ही *मॉड्यूल तैनात करा* या विभागापर्यंत पोहोचल्यावर थांबू शकता.

* तुम्ही macOS वापरत असल्यास, तुम्ही क्लाउडमध्ये एक आभासी मशीन (VM) तयार करून ते IoT Edge उपकरण म्हणून वापरू शकता. हे क्लाउडमध्ये तयार करून इंटरनेटवरून वापरता येणारे संगणक असतात. IoT Edge इन्स्टॉल केलेली Linux VM तुम्ही तयार करू शकता. पुढील मार्गदर्शकाचे अनुसरण करा [IoT Edge चालवणारी आभासी मशीन तयार करण्याचे मार्गदर्शक](vm-iotedge.md) हे कसे करायचे याच्या सूचनांसाठी.

## तुमचे मॉडेल निर्यात करा

क्लासिफायर एजवर चालवण्यासाठी ते Custom Vision मधून निर्यात करावे लागते. Custom Vision दोन प्रकारची मॉडेल्स तयार करू शकते—मानक मॉडेल्स आणि कॉम्पॅक्ट मॉडेल्स. कॉम्पॅक्ट मॉडेल्सचा आकार कमी करण्यासाठी विविध तंत्रे वापरली जातात, ज्यामुळे ती IoT उपकरणांवर डाउनलोड आणि तैनात करण्याइतकी लहान होतात.

इमेज क्लासिफायर तयार करताना, तुम्ही *Food* डोमेन वापरले; हे मॉडेलचे असे संस्करण आहे जे खाद्यपदार्थांच्या चित्रांवर प्रशिक्षण देण्यासाठी अनुकूलित केलेले आहे. Custom Vision मध्ये, तुमच्या प्रशिक्षण डेटाचा वापर करून नवीन डोमेनसह नवीन मॉडेलला प्रशिक्षण देण्यासाठी तुम्ही तुमच्या प्रकल्पाचे डोमेन बदलता. Custom Vision द्वारे समर्थित सर्व डोमेन्स मानक आणि कॉम्पॅक्ट अशा दोन्ही प्रकारांत उपलब्ध आहेत.

### तुमच्या मॉडेलला Food (कॉम्पॅक्ट) डोमेन वापरून प्रशिक्षण देण्याचे कार्य

1. येथे Custom Vision पोर्टल उघडा [CustomVision.ai](https://customvision.ai) आणि ते आधीच उघडे नसेल, तर साइन इन करा. त्यानंतर तुमचा `fruit-quality-detector` प्रकल्प उघडा.

1. निवडा **Settings** बटण (⚙ चिन्ह)

1. मधील *Domains* यादीतून निवडा *Food (कॉम्पॅक्ट)*

1. अंतर्गत *निर्यात क्षमता*, याची खात्री करा की *मूलभूत प्लॅटफॉर्म (Tensorflow, CoreML, ONNX, ...)* निवडलेले आहे.

1. सेटिंग्ज पृष्ठाच्या तळाशी, निवडा **बदल जतन करा**.

1. मॉडेलचे पुन्हा प्रशिक्षण करा आणि **प्रशिक्षित करा** बटण निवडून *जलद प्रशिक्षण*.

### कार्य - तुमचे मॉडेल निर्यात करा

मॉडेलचे प्रशिक्षण पूर्ण झाल्यावर, ते कंटेनर म्हणून निर्यात करणे आवश्यक आहे.

1. निवडा **कार्यक्षमता** टॅब उघडा आणि कॉम्पॅक्ट डोमेन वापरून प्रशिक्षित केलेली तुमची सर्वात अलीकडील पुनरावृत्ती शोधा.

1. निवडा **निर्यात** वरचे बटण.

1. निवडा **DockerFile**, आणि नंतर तुमच्या एज डिव्हाइसशी जुळणारी आवृत्ती निवडा:

    * तुम्ही Linux संगणकावर, Windows संगणकावर किंवा व्हर्च्युअल मशीनवर IoT Edge चालवत असल्यास, निवडा *Linux* आवृत्ती.
    * तुम्ही Raspberry Pi वर IoT Edge चालवत असल्यास, निवडा *ARM (Raspberry Pi 3)* आवृत्ती.

    > 🎓 कंटेनर व्यवस्थापित करण्यासाठी Docker हे सर्वाधिक लोकप्रिय साधनांपैकी एक आहे. DockerFile म्हणजे कंटेनर कसा सेट करायचा याच्या सूचनांचा संच.

1. निवडा **निर्यात** Custom Vision कडून संबंधित फाइल्स तयार करून घेण्यासाठी, नंतर **डाउनलोड करा** त्या ZIP फाइलमध्ये डाउनलोड करण्यासाठी.

1. फाइल्स तुमच्या संगणकावर जतन करा, त्यानंतर फोल्डर अनझिप करा.

## तुमचा कंटेनर तैनातीसाठी तयार करा

![कंटेनर तयार केले जातात आणि नंतर कंटेनर रजिस्ट्रीमध्ये पुश केले जातात; त्यानंतर IoT Edge वापरून कंटेनर रजिस्ट्रीमधून एज डिव्हाइसवर तैनात केले जातात](../../../../../translated_images/mr/container-edge-flow.c246050dd60ceefd.webp)

तुम्ही तुमचे मॉडेल डाउनलोड केल्यानंतर, ते कंटेनरमध्ये तयार करून कंटेनर रजिस्ट्रीमध्ये पुश करावे लागेल. कंटेनर साठवण्यासाठी वापरले जाणारे हे ऑनलाइन ठिकाण आहे. त्यानंतर IoT Edge रजिस्ट्रीमधून कंटेनर डाउनलोड करून तुमच्या डिव्हाइसवर पाठवू शकते.

![Azure Container Registry लोगो](../../../../../translated_images/mr/azure-container-registry-logo.09494206991d4b29.webp)

या धड्यासाठी तुम्ही Azure Container Registry वापरणार आहात. ही विनामूल्य सेवा नाही, त्यामुळे पैसे वाचवण्यासाठी तुम्ही [तुमचा प्रकल्प साफ करा](../../../clean-up.md) काम पूर्ण झाल्यावर.

> 🎓 Azure Container Registry वापरण्याचा खर्च तुम्ही येथे पाहू शकता: [Azure Container Registry ची किंमतविषयक माहिती](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### कार्य - Docker स्थापित करा

क्लासिफायर तयार आणि तैनात करण्यासाठी, तुम्हाला स्थापित करावे लागू शकते [Docker](https://www.docker.com/).

तुम्ही IoT Edge स्थापित केलेल्या डिव्हाइसपेक्षा वेगळ्या डिव्हाइसवर कंटेनर तयार करण्याची योजना आखत असाल, तरच हे करावे लागेल. IoT Edge स्थापित करताना Docker तुमच्यासाठी स्थापित केले जाते.

1. तुम्ही IoT Edge डिव्हाइसपेक्षा वेगळ्या डिव्हाइसवर Docker कंटेनर तयार करत असल्यास, Docker स्थापित करण्यासाठी येथील सूचनांचे अनुसरण करा: [Docker स्थापना पृष्ठ](https://www.docker.com/products/docker-desktop) Docker Desktop किंवा Docker engine स्थापित करा. स्थापना झाल्यानंतर ते चालू असल्याची खात्री करा.

### कार्य - कंटेनर रजिस्ट्री संसाधन तयार करा

1. Azure Container Registry संसाधन तयार करण्यासाठी टर्मिनल किंवा कमांड प्रॉम्प्टमध्ये पुढील कमांड चालवा:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    बदला `<Container registry name>` तुमच्या कंटेनर रजिस्ट्रीसाठी फक्त अक्षरे आणि अंक वापरून एक अद्वितीय नाव द्या. हे नाव यावर आधारित ठेवा `fruitqualitydetector`. कंटेनर रजिस्ट्रीला ॲक्सेस करण्यासाठीच्या URL मध्ये हे नाव समाविष्ट होते, त्यामुळे ते जागतिक स्तरावर अद्वितीय असणे आवश्यक आहे.

1. पुढील कमांड वापरून Azure Container Registry मध्ये लॉग इन करा:

    ```sh
    az acr login --name <Container registry name>
    ```

    बदला `<Container registry name>` तुम्ही तुमच्या कंटेनर रजिस्ट्रीसाठी वापरलेल्या नावाने.

1. पुढील कमांड वापरून कंटेनर रजिस्ट्रीला अॅडमिन मोडमध्ये सेट करा, जेणेकरून तुम्ही पासवर्ड तयार करू शकाल:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    बदला `<Container registry name>` तुम्ही तुमच्या कंटेनर रजिस्ट्रीसाठी वापरलेल्या नावाने.

1. पुढील कमांड वापरून तुमच्या कंटेनर रजिस्ट्रीसाठी पासवर्ड तयार करा:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    बदला `<Container registry name>` तुम्ही तुमच्या कंटेनर रजिस्ट्रीसाठी वापरलेल्या नावाने.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### कार्य - तुमचा कंटेनर तयार करा

तुम्ही Custom Vision वरून जे डाउनलोड केले ते म्हणजे कंटेनर कसा तयार करायचा याच्या सूचना असलेली DockerFile आणि कंटेनरमध्ये चालणारा ॲप्लिकेशन कोड. हा कोड तुमचे Custom Vision मॉडेल होस्ट करतो आणि त्याला कॉल करण्यासाठी REST API देतो. Docker वापरून तुम्ही DockerFile मधून टॅग केलेला कंटेनर तयार करू शकता आणि नंतर तो तुमच्या कंटेनर रजिस्ट्रीमध्ये पुश करू शकता.

> 🎓 कंटेनरला त्याचे नाव आणि आवृत्ती दर्शवणारा टॅग दिला जातो. कंटेनर अद्ययावत करायचा असल्यास, तोच टॅग वापरून पण अधिक नवीन आवृत्तीने तो तयार करू शकता.

1. तुमचे टर्मिनल किंवा कमांड प्रॉम्प्ट उघडा आणि Custom Vision वरून डाउनलोड केलेल्या अनझिप केलेल्या मॉडेलच्या फोल्डरमध्ये जा.

1. इमेज तयार करून तिला टॅग देण्यासाठी पुढील कमांड चालवा:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    बदला `<platform>` हा कंटेनर ज्या प्लॅटफॉर्मवर चालेल त्याने. तुम्ही Raspberry Pi वर IoT Edge चालवत असल्यास, हे यावर सेट करा `linux/armhf`, अन्यथा हे यावर सेट करा `linux/amd64`.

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

### कार्य - तुमचा कंटेनर कंटेनर रजिस्ट्रीमध्ये पुश करा

1. तुमचा कंटेनर कंटेनर रजिस्ट्रीमध्ये पुश करण्यासाठी पुढील कमांड वापरा:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    बदला `<Container registry name>` तुम्ही तुमच्या कंटेनर रजिस्ट्रीसाठी वापरलेल्या नावाने.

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

1. पुश यशस्वी झाले आहे याची खात्री करण्यासाठी, पुढील कमांड वापरून तुमच्या रजिस्ट्रीमधील कंटेनरची यादी पाहू शकता:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    बदला `<Container registry name>` तुम्ही तुमच्या कंटेनर रजिस्ट्रीसाठी वापरलेल्या नावाने.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    आउटपुटमध्ये तुमचा क्लासिफायर दिसेल.

## तुमचा कंटेनर तैनात करा

आता तुमचा कंटेनर IoT Edge डिव्हाइसवर तैनात करता येईल. तैनातीसाठी तुम्हाला तैनाती मॅनिफेस्ट परिभाषित करावा लागेल - एज डिव्हाइसवर तैनात करायच्या मॉड्यूल्सची यादी असलेला JSON दस्तऐवज.

### कार्य - तैनाती मॅनिफेस्ट तयार करा

1. नावाची नवीन फाइल तयार करा `deployment.json` तुमच्या संगणकावर कुठेतरी.

1. या फाइलमध्ये पुढील मजकूर जोडा:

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

    > 🎓 ही फाइल तुम्हाला येथे मिळेल: [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) फोल्डर.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. तुमचा तैनाती मॅनिफेस्ट असलेल्या फोल्डरमधून पुढील कमांड चालवा:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    बदला `<hub_name>` तुमच्या IoT Hub च्या नावाने.

    The image classifier module will be deployed to your edge device.

### कार्य - क्लासिफायर चालू आहे याची खात्री करा

1. IoT Edge डिव्हाइसशी कनेक्ट करा:

    * IoT Edge चालवण्यासाठी तुम्ही Raspberry Pi वापरत असल्यास, तुमच्या टर्मिनलमधून SSH वापरून किंवा VS Code मधील रिमोट SSH सत्राद्वारे कनेक्ट करा
    * तुम्ही Windows वर Linux कंटेनरमध्ये IoT Edge चालवत असल्यास, येथील पायऱ्या अनुसरा: [कॉन्फिगरेशन यशस्वी झाल्याची पडताळणी करण्याचे मार्गदर्शक](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) IoT Edge डिव्हाइसशी कनेक्ट होण्यासाठी.
    * तुम्ही व्हर्च्युअल मशीनवर IoT Edge चालवत असल्यास, मशीनमध्ये SSH द्वारे प्रवेश करण्यासाठी वापरा `adminUsername` आणि `password` VM तयार करताना तुम्ही सेट केलेला तपशील; तसेच IP पत्ता किंवा DNS नाव वापरा:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        किंवा:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        सूचना मिळाल्यावर तुमचा पासवर्ड टाका

1. कनेक्ट झाल्यावर, IoT Edge मॉड्यूल्सची यादी मिळवण्यासाठी पुढील कमांड चालवा:

    ```sh
    iotedge list
    ```

    > 💁 तुम्हाला ही कमांड यासह चालवावी लागू शकते `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. पुढील कमांड वापरून Image classifier मॉड्यूलचे लॉग तपासा:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 तुम्हाला ही कमांड यासह चालवावी लागू शकते `sudo`.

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

### कार्य - इमेज क्लासिफायरची चाचणी करा

1. IoT Edge एजंट चालवणाऱ्या संगणकाचा IP पत्ता किंवा होस्टनाव वापरून इमेज क्लासिफायरची चाचणी घेण्यासाठी CURL वापरू शकता. IP पत्ता शोधा:

    * तुम्ही IoT Edge चालणाऱ्या त्याच मशीनवर असल्यास, होस्टनाव म्हणून वापरू शकता `localhost` .
    * तुम्ही VM वापरत असल्यास, VM चा IP पत्ता किंवा DNS नाव वापरू शकता
    * अन्यथा, IoT Edge चालवणाऱ्या मशीनचा IP पत्ता मिळवू शकता:
      * Windows 10 वर, हे मार्गदर्शक अनुसरा: [तुमचा IP पत्ता शोधा](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS वर, हे मार्गदर्शक अनुसरा: [Mac वर तुमचा IP पत्ता कसा शोधायचा](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux वर, येथील खासगी IP पत्ता शोधण्याचा विभाग पाहा: [Linux मध्ये तुमचा IP पत्ता कसा शोधायचा](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. पुढील curl कमांड चालवून स्थानिक फाइलसह कंटेनरची चाचणी घेऊ शकता:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    बदला `<IP address or name>` IoT Edge चालवणाऱ्या संगणकाच्या IP पत्त्याने किंवा होस्टनावाने. बदला `<file_Name>` चाचणी करायच्या फाइलच्या नावाने.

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

    > 💁 येथे prediction key देण्याची गरज नाही, कारण Azure संसाधन वापरले जात नाही. त्याऐवजी, सार्वजनिक एंडपॉइंट आणि API key वर अवलंबून राहण्याऐवजी, अंतर्गत सुरक्षा गरजांनुसार अंतर्गत नेटवर्कवर सुरक्षा कॉन्फिगर केली जाईल.

## तुमचे IoT Edge डिव्हाइस वापरा

आता तुमचा Image Classifier IoT Edge डिव्हाइसवर तैनात झाला आहे, त्यामुळे तुम्ही तो तुमच्या IoT डिव्हाइसवरून वापरू शकता.

### कार्य - तुमचे IoT Edge डिव्हाइस वापरा

IoT Edge क्लासिफायर वापरून प्रतिमांचे वर्गीकरण करण्यासाठी संबंधित मार्गदर्शकातील सूचना पूर्ण करा:

* [Arduino - Wio Terminal](wio-terminal.md)
* [सिंगल-बोर्ड संगणक - Raspberry Pi/व्हर्च्युअल IoT डिव्हाइस](single-board-computer.md)

### मॉडेलचे पुन्हा प्रशिक्षण

IoT Edge वर इमेज क्लासिफायर चालवण्याचा एक तोटा म्हणजे ते तुमच्या Custom Vision प्रकल्पाशी जोडलेले नसतात. Custom Vision मधील **अंदाज** टॅब पाहिल्यास, एज-आधारित क्लासिफायर वापरून वर्गीकृत केलेल्या प्रतिमा तुम्हाला दिसणार नाहीत.

हे अपेक्षितच आहे - वर्गीकरणासाठी प्रतिमा क्लाउडवर पाठवल्या जात नाहीत, त्यामुळे त्या क्लाउडमध्ये उपलब्ध नसतील. IoT Edge वापरण्याचा एक फायदा म्हणजे गोपनीयता; यामुळे प्रतिमा तुमचे नेटवर्क सोडत नाहीत. दुसरा फायदा म्हणजे ऑफलाइन काम करता येते, त्यामुळे डिव्हाइसचे इंटरनेट कनेक्शन नसताना प्रतिमा अपलोड करण्यावर अवलंबून राहावे लागत नाही. याचा तोटा म्हणजे तुमचे मॉडेल सुधारणे - इमेज क्लासिफायर सुधारण्यासाठी आणि त्याचे पुन्हा प्रशिक्षण देण्यासाठी, प्रतिमा साठवण्याची आणि त्यांचे व्यक्तिचलितपणे पुन्हा वर्गीकरण करण्याची दुसरी पद्धत तुम्हाला लागू करावी लागेल.

✅ क्लासिफायरला पुन्हा प्रशिक्षण देण्यासाठी प्रतिमा अपलोड करण्याच्या पद्धतींचा विचार करा.

---

## 🚀 आव्हान

एज डिव्हाइसवर AI मॉडेल चालवणे क्लाउडपेक्षा जलद असू शकते - नेटवर्कचा प्रवास कमी असतो. पण ते धीमेही असू शकते, कारण मॉडेल चालवणारे हार्डवेअर क्लाउडइतके शक्तिशाली नसेल.

वेळ मोजून तुलना करा: एज डिव्हाइसला केलेला कॉल क्लाउडला केलेल्या कॉलपेक्षा जलद आहे की धीमा? या फरकाचे किंवा फरक नसण्याचे कारण काय असू शकते याचा विचार करा. विशेष हार्डवेअर वापरून एजवर AI मॉडेल्स अधिक जलद चालवण्याच्या पद्धतींचा अभ्यास करा.

## व्याख्यानानंतरची प्रश्नमंजुषा

[व्याख्यानानंतरची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## पुनरावलोकन आणि स्व-अभ्यास

* कंटेनरबद्दल अधिक वाचा: [Wikipedia वरील OS-स्तरीय व्हर्च्युअलायझेशन पृष्ठ](https://wikipedia.org/wiki/OS-level_virtualization)
* एज कॉम्प्युटिंगबद्दल अधिक वाचा, विशेषतः 5G एज कॉम्प्युटिंगचा विस्तार कसा करू शकते याबद्दल: [NetworkWorld वरील एज कॉम्प्युटिंग म्हणजे काय आणि ते महत्त्वाचे का आहे? हा लेख](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge मध्ये AI सेवा चालवण्याबद्दल अधिक जाणून घेण्यासाठी पाहा: [Microsoft Channel9 वरील Learn Live चा, भाषा ओळखण्यासाठी एजवरील पूर्व-निर्मित AI सेवेसह Azure IoT Edge कसा वापरायचा हा भाग](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## असाइनमेंट

[एजवर इतर सेवा चालवा](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->