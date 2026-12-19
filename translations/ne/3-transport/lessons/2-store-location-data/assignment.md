# फङ्सन बाइन्डिङहरूको अनुसन्धान गर्नुहोस्

## निर्देशहरू

फङ्सन बाइन्डिङहरूले तपाईंको कोडलाई तिनलाई फर्काएर Blob स्टोरेजमा ब्लबहरू बचत गर्न अनुमति दिन्छन् `main` फङ्सन। Azure Storage खाता, सङ्ग्रह र अन्य विवरणहरू यसमा कन्फिगर गरिएका हुन्छन् `function.json` फाइलमा।

Azure वा अन्य Microsoft प्रविधिहरूसँग काम गर्दा, जानकारीको सबैभन्दा राम्रो स्रोत [docs.com मा रहेको Microsoft कागजात हो](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)। यस कार्यमा आउटपुट बाइन्डिङ कसरी सेट अप गर्ने भनेर पत्ता लगाउन तपाईंले Azure Functions बाइन्डिङसम्बन्धी कागजात पढ्नुपर्नेछ।

सुरुआत गर्न हेर्नुपर्ने केही पृष्ठहरू:

* [Azure Functions ट्रिगर र बाइन्डिङका अवधारणाहरू](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions का लागि Azure Blob स्टोरेज बाइन्डिङहरूको अवलोकन](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions का लागि Azure Blob स्टोरेज आउटपुट बाइन्डिङ](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## मूल्याङ्कन मापदण्ड

| मापदण्ड | उत्कृष्ट | पर्याप्त | सुधार आवश्यक |
| -------- | --------- | -------- | ----------------- |
| Blob स्टोरेज आउटपुट बाइन्डिङ कन्फिगर गर्नुहोस् | आउटपुट बाइन्डिङ कन्फिगर गर्न, ब्लब फर्काउन र त्यसलाई Blob स्टोरेजमा सफलतापूर्वक भण्डारण गर्न सक्षम भयो | आउटपुट बाइन्डिङ कन्फिगर गर्न वा ब्लब फर्काउन सक्षम भयो, तर त्यसलाई Blob स्टोरेजमा सफलतापूर्वक भण्डारण गर्न सकेन |  आउटपुट बाइन्डिङ कन्फिगर गर्न सकेन |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->