# फ़ंक्शन बाइंडिंग की जाँच करें

## निर्देश

फ़ंक्शन बाइंडिंग आपके कोड को ब्लॉब स्टोरेज में ब्लॉब सहेजने देती हैं, उन्हें `main` फ़ंक्शन। Azure Storage खाता, संग्रह और अन्य विवरण इस `function.json` फ़ाइल में कॉन्फ़िगर किए जाते हैं।

Azure या Microsoft की अन्य तकनीकों के साथ काम करते समय, जानकारी का सबसे अच्छा स्रोत है [docs.com पर Microsoft का दस्तावेज़ीकरण](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). इस असाइनमेंट में, आउटपुट बाइंडिंग सेट अप करने का तरीका जानने के लिए आपको Azure Functions बाइंडिंग का दस्तावेज़ पढ़ना होगा।

शुरुआत करने के लिए देखने योग्य कुछ पृष्ठ हैं:

* [Azure Functions ट्रिगर और बाइंडिंग की अवधारणाएँ](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions के लिए Azure Blob storage बाइंडिंग का अवलोकन](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions के लिए Azure Blob storage आउटपुट बाइंडिंग](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## मूल्यांकन मानदंड

| मानदंड | उत्कृष्ट | पर्याप्त | सुधार की आवश्यकता है |
| -------- | --------- | -------- | ----------------- |
| ब्लॉब स्टोरेज आउटपुट बाइंडिंग कॉन्फ़िगर करना | आउटपुट बाइंडिंग कॉन्फ़िगर करने, ब्लॉब लौटाने और उसे ब्लॉब स्टोरेज में सफलतापूर्वक संग्रहीत करने में सक्षम था | आउटपुट बाइंडिंग कॉन्फ़िगर करने या ब्लॉब लौटाने में सक्षम था, लेकिन उसे ब्लॉब स्टोरेज में सफलतापूर्वक संग्रहीत नहीं कर पाया |  आउटपुट बाइंडिंग कॉन्फ़िगर करने में असमर्थ था |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->