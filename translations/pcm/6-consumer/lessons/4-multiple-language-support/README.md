# Support plenty languages

![Sketchnote wey dey give overview of dis lesson](../../../../../translated_images/pcm/lesson-24.4246968ed058510a.webp)

> Sketchnote na from [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dis video dey give overview of Azure speech services. E cover speech-to-text and text-to-speech wey we don learn for earlier lessons, plus speech translation, wey na topic for dis lesson:

[![How to recognize speech wit small Python code from Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Click di image wey dey top make you watch di video

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introduction

For di last 3 lessons, you learn how AI dey change speech to text, understand language, and change text to speech. Another area of human communication wey AI fit help with na language translation—wey mean to change one language enter another, like English to French.

For dis lesson, you go learn how to use AI translate text, so your smart timer fit interact wit users for plenty languages.

For dis lesson, we go cover:

* [Translate text](#translate-text)
* [Translation services](#translation-services)
* [Create translator resource](#create-a-translator-resource)
* [Support plenty languages for applications wit translations](#support-multiple-languages-in-applications-with-translations)
* [Use AI service translate text](#translate-text-using-an-ai-service)

> 🗑 Dis na di last lesson for dis project, so after you don finish dis lesson and di assignment, no forget clean up your cloud services. You go need di services to finish di assignment, so make sure say you finish am first.
>
> Check [di guide for cleaning up your project](../../../clean-up.md) if you need instructions on how to do am.

## Translate text

Text translation don dey computer science problem wey people don research for more than 70 years. Na only now, thanks to progress for AI and computer power, e dey near to solve am reach level wey e almost good like human translators.

> 💁 Di beginning of am fit trace go even further, reach [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), an Arabic cryptographer for di 9th century wey develop techniques for language translation

### Machine translation

Text translation start as technology wey dem call Machine Translation (MT), wey fit translate between different language pairs. MT dey work by changing words for one language to words for another, plus techniques to choose di correct way to translate phrases or parts of sentences when direct word-for-word translation no make sense.

> 🎓 When translators fit translate from one language to another, dem dey call dem *language pairs*. Different tools dey support different language pairs, and some pairs fit no complete. For example, translator fit support English to Spanish as one language pair, and Spanish to Italian as another, but e no support English to Italian.

For example, person fit translate "Hello world" from English to French by changing each word—"Bonjour" for "Hello", and "le monde" for "world"—wey give di correct translation, "Bonjour le monde".

Changing words no dey work when different languages get different ways to talk about di same thing. For example, di English sentence "My name is Jim" dey translate to "Je m'appelle Jim" for French—wey mean literally "I call myself Jim". "Je" na French for "I", "moi" mean me, but dem join am wit di verb because e start wit vowel, so e become "m'". "appelle" mean to call, and dem no translate "Jim" because na name, no be word wey fit translate. Word order sef fit cause problem—a simple change of words for "Je m'appelle Jim" go become "I myself call Jim", wey get different word order from English.

> 💁 Dem no dey ever translate some words—my name na Jim, no matter which language person use introduce me. When person dey translate enter languages wey use different alphabets, or different letters for different sounds, dem fit *write di words using letters from another alphabet*, wey mean to choose letters or characters wey make di correct sound, so e go sound like di original word.

Idioms sef dey cause problem for translation. Na phrases wey get meaning wey different from wetin di words mean directly. For example, di English idiom "I've got ants in my pants" no really mean say ants dey inside your clothes, but say you no fit stay one place. If you translate am to German, e go confuse di person wey dey listen, because di German version mean "I have bumble bees in the bottom".

> 💁 Different places get their own extra wahala. For di idiom "ants in your pants", "pants" mean outside clothes for American English, but e mean underwear for British English.

✅ If you sabi plenty languages, think of some phrases wey no translate directly

Machine translation systems dey rely on big databases of rules wey explain how to translate certain phrases and idioms, plus statistical methods to choose di correct translations from different options. These statistical methods dey use huge databases of work wey humans don translate into plenty languages, to choose di translation wey most likely correct. Dem dey call dis technique *statistical machine translation*. Some of dem dey use language representations in-between, so dem fit translate one language enter di in-between language, then from there enter another language. Dis way, when dem add more languages, dem only need translations to and from di in-between language, no be to and from every other language.

### Neural translation

Neural translation dey use AI power to translate, and e usually dey translate whole sentences wit one model. Dem train these models wit huge sets of data wey humans don translate, like web pages, books and United Nations documents.

Neural translation models dey usually smaller pass machine translation models because dem no need huge databases of phrases and idioms. Modern AI services wey dey translate often dey mix plenty techniques, including statistical machine translation and neural translation

No language pair get one-to-one translation. Different translation models go produce small different results, depending on di data wey dem use train di model. Translations no always dey symmetrical—if you translate sentence from one language to another, then translate am back to di first language, di sentence wey come out fit dey small different.

✅ Try different online translators like [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), or di Apple translate app. Compare how dem translate some sentences. Try translate one sentence with one app, then translate am back wit another one.

## Translation services

Plenty AI services dey wey your applications fit use to translate speech and text.

### Cognitive Services Speech service

![Logo of di speech service](../../../../../translated_images/pcm/azure-speech-logo.a1f08c4befb0159f.webp)

Di speech service wey you don dey use for di last few lessons get translation features for speech recognition. When you recognize speech, you fit ask for not only di speech text for di same language, but also for other languages.

> 💁 Dis one dey available only for di speech SDK; di REST API no get translations built in.

### Cognitive Services Translator service

![Logo of di Translator service](../../../../../translated_images/pcm/azure-translator-logo.c6ed3a4a433edfd2.webp)

Di Translator service na special translation service wey fit translate text from one language to one or more target languages. Apart from translation, e support plenty extra features, including hiding swear words. E also let you give one particular translation for a word or sentence, so e fit handle terms wey you no want translate or terms wey get one specific, well-known translation.

For example, when you dey translate di sentence "I have a Raspberry Pi", wey dey talk about di single-board computer, enter another language like French, you go want keep di name "Raspberry Pi" as e be and no translate am. So e go be "J’ai un Raspberry Pi", no be "J’ai une pi aux framboises".

## Create translator resource

For dis lesson, you go need Translator resource. You go use REST API to translate text.

### Task - create translator resource

1. From your terminal or command prompt, run dis command to create Translator resource for your `smart-timer` resource group.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Change `<location>` enter di location wey you use when you create di Resource Group.

1. Get di key for di translator service:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Make one copy of any of di keys.

## Support plenty languages for applications wit translations

For perfect world, your whole application suppose understand as many different languages as possible—from listening for speech, to understanding language, reach replying wit speech. Dis na plenty work, so translation services fit help your application reach delivery faster.

![Smart timer architecture wey dey translate Japanese to English, process am for English, then translate am back to Japanese](../../../../../translated_images/pcm/translated-smart-timer.08ac20057fdc5c37.webp)

Imagine say you dey build smart timer wey dey use English from beginning to end: e understand spoken English and change am to text, run language understanding for English, prepare replies for English, and reply wit English speech. If you wan add Japanese support, you fit start by translating spoken Japanese to English text, then leave di main part of di application as e be, and translate di reply text to Japanese before e speak am. Dis go let you add Japanese support quick, and later you fit expand am to full Japanese support from beginning to end.

> 💁 Di problem wit depending on machine translation na say different languages and cultures get different ways to talk about di same thing, so di translation fit no match di way you expect am to sound.

Machine translations dey also create new possibilities for apps and devices wey fit translate content wey users create as dem dey create am. Science fiction movies and stories dey often show 'universal translators', devices wey fit translate alien languages enter (usually) American English. If you ignore di alien part, these devices no be science fiction again, dem dey become real science. Apps and devices wey fit translate speech and written text in real time don already dey, by combining speech and translation services.

One example na di [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobile phone app, wey dem show for dis video:

[![Microsoft Translator live feature as e dey work](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Click di image wey dey top make you watch di video

Imagine say you get device like dis, especially when you dey travel or dey interact wit people wey you no sabi dia language. Automatic translation devices for airports or hospitals go make am much easier for people wey need accessibility support.

✅ Do small research: Any translation IoT devices dey for sale? Wetin about translation features wey dey inside smart devices?

> 👽 Even though no true universal translators dey wey fit let us talk to aliens, di [Microsoft translator dey support Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Use AI service translate text

You fit use AI service add dis translation feature to your smart timer.

### Task - use AI service translate text

Follow di correct guide to translate text for your IoT device:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Single-board computer - Raspberry Pi](pi-translate-speech.md)
* [Single-board computer - Virtual device](virtual-device-translate-speech.md)

---

## 🚀 Challenge

How machine translation fit benefit other IoT applications apart from smart devices? Think of different ways translation fit help, no be only for spoken words but for text too.

## Quiz after lesson

[Quiz after lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Review and study by yourself

* Read more about machine translation for di [machine translation page for Wikipedia](https://wikipedia.org/wiki/Machine_translation)
* Read more about neural machine translation for di [neural machine translation page for Wikipedia](https://wikipedia.org/wiki/Neural_machine_translation)
* Check di list of languages wey Microsoft speech services dey support for di [language and voice support for Speech service documentation for Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Assignment

[Build universal translator](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->