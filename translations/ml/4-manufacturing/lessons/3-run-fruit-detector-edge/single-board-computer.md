# IoT Edge അടിസ്ഥാനമാക്കിയ ഇമേജ് ക്ലാസിഫയർ ഉപയോഗിച്ച് ഒരു ചിത്രം വർഗ്ഗീകരിക്കുക - വിർച്വൽ IoT ഹാർഡ്‌വെയറും Raspberry Pi-യും

ഈ പാഠഭാഗത്തിൽ, IoT Edge ഉപകരണത്തിൽ പ്രവർത്തിക്കുന്ന ഇമേജ് ക്ലാസിഫയർ നിങ്ങൾ ഉപയോഗിക്കും.

## IoT Edge ക്ലാസിഫയർ ഉപയോഗിക്കുക

IoT ഉപകരണം IoT Edge ഇമേജ് ക്ലാസിഫയർ ഉപയോഗിക്കുന്നതിന് റീഡയറക്ട് ചെയ്യാം. ഇമേജ് ക്ലാസിഫയറിന്റെ URL `http://<IP address or name>/image`എന്നത് മാറ്റി `<IP address or name>` IoT Edge പ്രവർത്തിക്കുന്ന കമ്പ്യൂട്ടറിന്റെ IP വിലാസമോ ഹോസ്റ്റ് നാമമോ ഉപയോഗിക്കുക.

Custom Vision-ന്റെ Python ലൈബ്രറി ക്ലൗഡിൽ ഹോസ്റ്റ് ചെയ്ത മോഡലുകളിൽ മാത്രമേ പ്രവർത്തിക്കൂ; IoT Edge-ൽ ഹോസ്റ്റ് ചെയ്ത മോഡലുകളിൽ പ്രവർത്തിക്കില്ല. അതിനാൽ ക്ലാസിഫയറിനെ വിളിക്കാൻ REST API ഉപയോഗിക്കേണ്ടതുണ്ട്.

### ചുമതല - IoT Edge ക്ലാസിഫയർ ഉപയോഗിക്കുക

1. തുറക്കുക `fruit-quality-detector` VS Code-ൽ പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ തുറക്കുക. നിങ്ങൾ ഒരു വിർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, വിർച്വൽ എൻവയോൺമെന്റ് സജീവമാക്കിയിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.

1. തുറക്കുക `app.py` ഫയൽ തുറന്ന്, ഇതിൽ നിന്നുള്ള ഇറക്കുമതി പ്രസ്താവനകൾ നീക്കം ചെയ്യുക `azure.cognitiveservices.vision.customvision.prediction` കൂടാതെ `msrest.authentication`.

1. ഫയലിന്റെ മുകളിൽ താഴെക്കൊടുത്തിരിക്കുന്ന ഇറക്കുമതി ചേർക്കുക:

    ```python
    import requests
    ```

1. ചിത്രം ഫയലായി സംരക്ഷിച്ചതിന് ശേഷമുള്ള എല്ലാ കോഡും, `image_file.write(image.read())` മുതൽ ഫയലിന്റെ അവസാനം വരെ, ഇല്ലാതാക്കുക.

1. ഫയലിന്റെ അവസാനം താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    മാറ്റിസ്ഥാപിക്കുക `<URL>` നിങ്ങളുടെ ക്ലാസിഫയറിന്റെ URL ഉപയോഗിച്ച്.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. ക്യാമറ ഏതെങ്കിലും പഴത്തിനോ അനുയോജ്യമായ ചിത്രസമുച്ചയത്തിനോ നേരെ ചൂണ്ടിക്കൊണ്ട് നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കുക. വിർച്വൽ IoT ഹാർഡ്‌വെയറാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, വെബ്‌ക്യാമിൽ പഴം ദൃശ്യമാകുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. കൺസോളിൽ ഔട്ട്പുട്ട് കാണാം:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> ഈ കോഡ് നിങ്ങൾക്ക് ഇവിടെ കണ്ടെത്താം: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) അല്ലെങ്കിൽ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ പഴങ്ങളുടെ ഗുണനിലവാരം വർഗ്ഗീകരിക്കുന്ന പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->