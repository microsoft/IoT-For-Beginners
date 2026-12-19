# फंक्शन बाइंडिंग्जचा अभ्यास करा

## सूचना

फंक्शन बाइंडिंग्जमुळे तुमच्या कोडला ब्लॉब स्टोरेजमध्ये ब्लॉब जतन करता येतात, ते परत करून `main` फंक्शन. Azure Storage खाते, संग्रह आणि इतर तपशील कॉन्फिगर केले जातात `function.json` फाइलमध्ये.

Azure किंवा इतर Microsoft तंत्रज्ञानांसह काम करताना, माहितीचा सर्वोत्तम स्रोत म्हणजे [docs.com वरील Microsoft दस्तऐवजीकरण](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). या असाइनमेंटमध्ये आउटपुट बाइंडिंग कसे सेट करायचे हे समजून घेण्यासाठी तुम्हाला Azure Functions बाइंडिंग्जचे दस्तऐवजीकरण वाचावे लागेल.

सुरुवात करण्यासाठी पाहण्यासारखी काही पाने:

* [Azure Functions ट्रिगर्स आणि बाइंडिंग्जच्या संकल्पना](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions साठी Azure Blob Storage बाइंडिंग्जचा आढावा](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions साठी Azure Blob Storage आउटपुट बाइंडिंग](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## मूल्यांकन निकष

| निकष | उत्कृष्ट | समाधानकारक | सुधारणा आवश्यक |
| -------- | --------- | -------- | ----------------- |
| ब्लॉब स्टोरेज आउटपुट बाइंडिंग कॉन्फिगर करणे | आउटपुट बाइंडिंग कॉन्फिगर करणे, ब्लॉब परत करणे आणि तो ब्लॉब स्टोरेजमध्ये यशस्वीपणे साठवणे शक्य झाले | आउटपुट बाइंडिंग कॉन्फिगर करणे किंवा ब्लॉब परत करणे शक्य झाले, परंतु तो ब्लॉब स्टोरेजमध्ये यशस्वीपणे साठवता आला नाही |  आउटपुट बाइंडिंग कॉन्फिगर करता आले नाही |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->