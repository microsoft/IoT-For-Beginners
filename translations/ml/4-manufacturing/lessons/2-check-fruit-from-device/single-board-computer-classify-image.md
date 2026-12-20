# ചിത്രം വർഗ്ഗീകരിക്കുക - വെർച്വൽ IoT ഹാർഡ്‌വെയറും Raspberry Pi-യും

ഈ പാഠഭാഗത്തിൽ, ക്യാമറ പകർത്തിയ ചിത്രം വർഗ്ഗീകരിക്കുന്നതിനായി നിങ്ങൾ അത് Custom Vision സേവനത്തിലേക്ക് അയയ്ക്കും.

## ചിത്രങ്ങൾ Custom Vision-ലേക്ക് അയയ്ക്കുക

ചിത്രങ്ങൾ വർഗ്ഗീകരിക്കാൻ ഉപയോഗിക്കാവുന്ന ഒരു Python SDK Custom Vision സേവനത്തിലുണ്ട്.

### ചുമതല - ചിത്രങ്ങൾ Custom Vision-ലേക്ക് അയയ്ക്കുക

1. തുറക്കുക `fruit-quality-detector` VS Code-ൽ ഫോൾഡർ. നിങ്ങൾ ഒരു വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, ടെർമിനലിൽ വെർച്വൽ എൻവയോൺമെന്റ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.

1. ചിത്രങ്ങൾ Custom Vision-ലേക്ക് അയയ്ക്കാനുള്ള Python SDK ഒരു Pip പാക്കേജായി ലഭ്യമാണ്. താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച് അത് ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. ഫയലിന്റെ മുകളിൽ താഴെക്കൊടുത്തിരിക്കുന്ന import പ്രസ്താവനകൾ ചേർക്കുക `app.py` ഫയൽ:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    ഇത് Custom Vision ലൈബ്രറികളിൽ നിന്നുള്ള ചില മൊഡ്യൂളുകൾ ഉൾക്കൊള്ളിക്കുന്നു. ഒന്ന് പ്രവചന കീ ഉപയോഗിച്ച് പ്രാമാണീകരിക്കുന്നതിനും മറ്റൊന്ന് Custom Vision-നെ വിളിക്കാൻ കഴിയുന്ന പ്രവചന ക്ലയന്റ് ക്ലാസ് നൽകുന്നതിനുമാണ്.

1. ഫയലിന്റെ അവസാനം താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    മാറ്റിസ്ഥാപിക്കുക `<prediction_url>` നിങ്ങൾ പകർത്തിയ URL ഉപയോഗിച്ച് *പ്രവചന URL* ഈ പാഠത്തിൽ മുമ്പ് കാണിച്ച ഡയലോഗിൽ നിന്ന്. മാറ്റിസ്ഥാപിക്കുക `<prediction key>` അതേ ഡയലോഗിൽ നിന്ന് നിങ്ങൾ പകർത്തിയ പ്രവചന കീ ഉപയോഗിച്ച്.

1. നൽകിയ പ്രവചന URL *പ്രവചന URL* ഡയലോഗ് REST എൻഡ്‌പോയിന്റിനെ നേരിട്ട് വിളിക്കാനായി രൂപകൽപ്പന ചെയ്തതാണ്. Python SDK URL-ന്റെ ഭാഗങ്ങൾ വ്യത്യസ്ത ഇടങ്ങളിൽ ഉപയോഗിക്കുന്നു. ഈ URL ആവശ്യമായ ഭാഗങ്ങളായി വേർതിരിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    ഇത് URL വിഭജിച്ച്, ഇതിന്റെ എൻഡ്‌പോയിന്റ് വേർതിരിച്ചെടുക്കുന്നു `https://<location>.api.cognitive.microsoft.com`, പ്രോജക്റ്റ് ID, പ്രസിദ്ധീകരിച്ച ആവർത്തനത്തിന്റെ പേര് എന്നിവയും.

1. താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ഉപയോഗിച്ച് പ്രവചനം നടത്താൻ ഒരു പ്രവചക ഒബ്ജക്റ്റ് സൃഷ്ടിക്കുക:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    ദി `prediction_credentials` പ്രവചന കീ പൊതിയുന്നു. തുടർന്ന് ഇവ ഉപയോഗിച്ച് എൻഡ്‌പോയിന്റിലേക്ക് ചൂണ്ടുന്ന ഒരു പ്രവചന ക്ലയന്റ് ഒബ്ജക്റ്റ് സൃഷ്ടിക്കുന്നു.

1. താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ഉപയോഗിച്ച് ചിത്രം Custom Vision-ലേക്ക് അയയ്ക്കുക:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    ഇത് ചിത്രത്തെ വീണ്ടും തുടക്കത്തിലേക്ക് റിവൈൻഡ് ചെയ്തശേഷം പ്രവചന ക്ലയന്റിലേക്ക് അയയ്ക്കുന്നു.

1. അവസാനമായി, താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ഉപയോഗിച്ച് ഫലങ്ങൾ കാണിക്കുക:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ഇത് ലഭിച്ച എല്ലാ പ്രവചനങ്ങളിലൂടെയും ലൂപ്പ് ചെയ്ത് ടെർമിനലിൽ അവ കാണിക്കും. ലഭിക്കുന്ന സാധ്യതകൾ 0-നും 1-നും ഇടയിലുള്ള ഫ്ലോട്ടിംഗ് പോയിന്റ് സംഖ്യകളാണ്. 0 എന്നത് ടാഗുമായി പൊരുത്തപ്പെടാനുള്ള സാധ്യത 0% ആണെന്നും 1 എന്നത് 100% ആണെന്നും സൂചിപ്പിക്കുന്നു.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. ക്യാമറ കുറച്ച് പഴങ്ങളിലേക്കോ അനുയോജ്യമായ ഒരു ചിത്രസെറ്റിലേക്കോ ചൂണ്ടി നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കുക. വെർച്വൽ IoT ഹാർഡ്‌വെയർ ഉപയോഗിക്കുന്നുവെങ്കിൽ, വെബ്‌ക്യാമിൽ കാണുന്ന പഴങ്ങളിലേക്കും ചൂണ്ടാം. കൺസോളിൽ നിങ്ങൾക്ക് ഔട്ട്പുട്ട് കാണാം:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    പകർത്തിയ ചിത്രവും ഈ മൂല്യങ്ങളും **പ്രവചനങ്ങൾ** Custom Vision-ലെ ടാബിൽ കാണാനാകും.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ml/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 ഈ കോഡ് ഇവിടെ കണ്ടെത്താം [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) അല്ലെങ്കിൽ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ പഴങ്ങളുടെ ഗുണനിലവാരം വർഗ്ഗീകരിക്കുന്ന പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->