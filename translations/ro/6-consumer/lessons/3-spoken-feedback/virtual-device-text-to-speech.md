# Text-to-speech - dispozitiv IoT virtual

În această parte a lecției, vei scrie cod pentru a converti textul în vorbire folosind serviciul de vorbire.

## Conversia textului în vorbire

SDK-ul serviciilor de vorbire pe care l-ai folosit în lecția anterioară pentru a converti vorbirea în text poate fi folosit și pentru a converti textul înapoi în vorbire. Când soliciți vorbire, trebuie să specifici vocea care va fi folosită, deoarece vorbirea poate fi generată cu o varietate de voci.

Fiecare limbă acceptă o serie de voci diferite și poți obține lista vocilor acceptate pentru fiecare limbă din SDK-ul serviciilor de vorbire.

### Sarcină - conversia textului în vorbire

1. Deschide `smart-timer` proiectul în VS Code și asigură-te că mediul virtual este activat în terminal.

1. Importă `SpeechSynthesizer` din pachetul `azure.cognitiveservices.speech` adăugându-l la importurile existente:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Deasupra funcției `say` , creează o configurație de vorbire pe care să o folosești cu sintetizatorul vocal:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Aceasta folosește aceeași cheie API, aceeași locație și aceeași limbă ca cele folosite de componenta de recunoaștere.

1. Sub aceasta, adaugă următorul cod pentru a obține o voce și a o seta în configurația de vorbire:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Acesta preia o listă cu toate vocile disponibile, apoi găsește prima voce care corespunde limbii folosite.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Actualizează conținutul funcției `say` pentru a genera SSML pentru răspuns:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Sub aceasta, oprește recunoașterea vorbirii, redă SSML-ul, apoi pornește din nou recunoașterea:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Recunoașterea este oprită în timp ce textul este rostit, pentru a evita detectarea anunțului privind pornirea temporizatorului, trimiterea acestuia către LUIS și posibila interpretare ca solicitare de setare a unui temporizator nou.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Rulează aplicația și asigură-te că aplicația funcțională rulează și ea. Setează câteva temporizatoare și vei auzi un răspuns vocal care anunță că temporizatorul a fost setat, apoi un alt răspuns vocal când acesta expiră.

> 💁 Poți găsi acest cod în folderul [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Programul tău de temporizare a fost un succes!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->