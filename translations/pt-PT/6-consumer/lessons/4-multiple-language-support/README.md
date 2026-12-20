# Suporte para vários idiomas

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-24.4246968ed058510a.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral dos serviços de voz do Azure, abrangendo a conversão de voz em texto e de texto em voz das lições anteriores, bem como a tradução de voz, um tema abordado nesta lição:

[![Reconhecer voz com algumas linhas de Python no Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Clique na imagem acima para ver o vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introdução

Nas últimas 3 lições, aprendeu a converter voz em texto, a compreender linguagem e a converter texto em voz, tudo com recurso a IA. Outra área da comunicação humana em que a IA pode ajudar é a tradução de idiomas: converter de um idioma para outro, como do inglês para o francês.

Nesta lição, vai aprender a utilizar a IA para traduzir texto, permitindo que o seu temporizador inteligente interaja com os utilizadores em vários idiomas.

Nesta lição, vamos abordar:

* [Traduzir texto](#translate-text)
* [Serviços de tradução](#translation-services)
* [Criar um recurso do Translator](#create-a-translator-resource)
* [Suportar vários idiomas em aplicações com traduções](#support-multiple-languages-in-applications-with-translations)
* [Traduzir texto com um serviço de IA](#translate-text-using-an-ai-service)

> 🗑 Esta é a última lição deste projeto. Por isso, depois de concluir esta lição e a tarefa, não se esqueça de eliminar os seus serviços na cloud. Vai precisar dos serviços para concluir a tarefa, por isso, certifique-se de que a conclui primeiro.
>
> Consulte [o guia para limpar o seu projeto](../../../clean-up.md) se precisar de instruções sobre como o fazer.

## Traduzir texto

A tradução de texto é um problema da informática que tem sido investigado há mais de 70 anos e que só agora, graças aos avanços da IA e da capacidade de processamento, está perto de ser resolvido a um nível quase tão bom como o dos tradutores humanos.

> 💁 As origens remontam ainda mais atrás, a [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), um criptógrafo árabe do século IX que desenvolveu técnicas de tradução de idiomas

### Tradução automática

A tradução de texto começou por ser uma tecnologia conhecida como tradução automática (TA), que permite traduzir entre diferentes pares de idiomas. A TA funciona substituindo palavras de um idioma por palavras de outro, recorrendo também a técnicas que permitem escolher as formas corretas de traduzir expressões ou partes de frases quando uma simples tradução palavra por palavra não faz sentido.

> 🎓 Quando os tradutores permitem traduzir de um idioma para outro, essas combinações são conhecidas como *pares de idiomas*. As diferentes ferramentas suportam diferentes pares de idiomas, e o suporte pode não ser completo. Por exemplo, um tradutor pode suportar o par inglês-espanhol e o par espanhol-italiano, mas não o par inglês-italiano.

Por exemplo, a tradução de «Hello world» do inglês para o francês pode ser feita por substituição: «Bonjour» para «Hello» e «le monde» para «world», o que resulta na tradução correta «Bonjour le monde».

As substituições não funcionam quando idiomas diferentes usam formas diferentes de dizer a mesma coisa. Por exemplo, a frase inglesa «My name is Jim» traduz-se para «Je m'appelle Jim» em francês — literalmente, «Eu chamo-me Jim». «Je» significa «eu» em francês; «moi» significa «mim», mas junta-se ao verbo porque este começa por uma vogal, passando a «m'»; «appelle» significa «chamar» e «Jim» não é traduzido porque é um nome, não uma palavra que possa ser traduzida. A ordem das palavras também se torna um problema: uma simples substituição de «Je m'appelle Jim» seria «Eu mim chamo Jim», com uma ordem diferente da do inglês.

> 💁 Algumas palavras nunca são traduzidas — o meu nome é Jim, independentemente do idioma usado para me apresentar. Ao traduzir para idiomas que usam alfabetos diferentes ou letras diferentes para sons diferentes, as palavras podem ser *transliteradas*, ou seja, selecionam-se letras ou caracteres que reproduzem o som adequado à palavra original.

As expressões idiomáticas também são um problema na tradução. São expressões cujo significado conhecido é diferente da interpretação literal das palavras. Por exemplo, em inglês, a expressão idiomática «I've got ants in my pants» não significa literalmente que há formigas na roupa, mas sim que a pessoa está inquieta. Se a traduzisse para alemão, iria confundir quem a ouvisse, pois a versão alemã é «Tenho abelhões no rabo».

> 💁 As diferentes variantes linguísticas acrescentam outras complexidades. Na expressão «ants in your pants», em inglês americano, «pants» refere-se a calças; em inglês britânico, «pants» significa roupa interior.

✅ Se fala vários idiomas, pense em algumas expressões que não se traduzem diretamente

Os sistemas de tradução automática baseiam-se em grandes bases de dados de regras que descrevem como traduzir determinadas expressões idiomáticas, bem como em métodos estatísticos para escolher as traduções mais adequadas entre as opções possíveis. Estes métodos estatísticos utilizam enormes bases de dados de obras traduzidas por humanos para vários idiomas, de modo a escolher a tradução mais provável. Esta técnica chama-se *tradução automática estatística*. Vários destes sistemas utilizam representações intermédias do idioma, permitindo traduzir de um idioma para o intermédio e, depois, do intermédio para outro idioma. Desta forma, para acrescentar mais idiomas, basta traduzir de e para o intermédio, em vez de traduzir de e para todos os outros idiomas.

### Tradução neuronal

A tradução neuronal tira partido da IA para traduzir, normalmente frases completas com um único modelo. Estes modelos são treinados com conjuntos de dados enormes que foram traduzidos por humanos, como páginas Web, livros e documentação das Nações Unidas.

Os modelos de tradução neuronal são geralmente mais pequenos do que os modelos de tradução automática, pois não precisam de enormes bases de dados de expressões idiomáticas. Os serviços de IA modernos que disponibilizam traduções combinam frequentemente várias técnicas, como a tradução automática estatística e a tradução neuronal

Não existe uma tradução perfeita entre quaisquer dois idiomas. Os diferentes modelos de tradução produzem resultados ligeiramente diferentes, consoante os dados usados para treinar o modelo. As traduções nem sempre são simétricas: se traduzir uma frase de um idioma para outro e, depois, voltar a traduzi-la para o idioma inicial, poderá obter uma frase ligeiramente diferente.

✅ Experimente diferentes tradutores online, como o [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), ou a aplicação Traduzir da Apple. Compare as versões traduzidas de algumas frases. Experimente também traduzir primeiro num serviço e, depois, voltar a traduzir noutro.

## Serviços de tradução

Há vários serviços de IA que podem ser utilizados nas suas aplicações para traduzir voz e texto.

### Serviço de Voz dos Serviços Cognitivos

![Logótipo do serviço de voz](../../../../../translated_images/pt-PT/azure-speech-logo.a1f08c4befb0159f.webp)

O serviço de voz que tem utilizado nas últimas lições permite traduzir o reconhecimento de voz. Ao reconhecer voz, pode pedir não só o texto da fala no mesmo idioma, mas também noutros idiomas.

> 💁 Esta funcionalidade só está disponível no SDK de voz; a API REST não inclui traduções.

### Serviço Translator dos Serviços Cognitivos

![Logótipo do serviço Translator](../../../../../translated_images/pt-PT/azure-translator-logo.c6ed3a4a433edfd2.webp)

O serviço Translator é um serviço de tradução dedicado que pode traduzir texto de um idioma para um ou mais idiomas de destino. Além da tradução, suporta uma vasta gama de funcionalidades adicionais, incluindo a ocultação de linguagem obscena. Também permite especificar uma tradução para uma determinada palavra ou frase, lidar com termos que não quer traduzir ou definir uma tradução específica e reconhecida.

Por exemplo, ao traduzir a frase «I have a Raspberry Pi», que se refere ao computador de placa única, para outro idioma, como o francês, deve manter o nome «Raspberry Pi» tal como está, sem o traduzir. Assim, obtém «J’ai un Raspberry Pi» em vez de «J’ai une pi aux framboises».

## Criar um recurso do Translator

Para esta lição, vai precisar de um recurso do Translator. Vai utilizar a API REST para traduzir texto.

### Tarefa — criar um recurso do Translator

1. No terminal ou na linha de comandos, execute o seguinte comando para criar um recurso do Translator no seu `smart-timer` grupo de recursos.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização que utilizou ao criar o Grupo de Recursos.

1. Obtenha a chave do serviço Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Guarde uma cópia de uma das chaves.

## Suportar vários idiomas em aplicações com traduções

Num mundo ideal, toda a sua aplicação deveria compreender o maior número possível de idiomas, desde o reconhecimento da fala até à compreensão da linguagem e à resposta por voz. Isto dá muito trabalho, pelo que os serviços de tradução podem acelerar a disponibilização da sua aplicação.

![Arquitetura de um temporizador inteligente que traduz japonês para inglês, processa em inglês e, depois, traduz novamente para japonês](../../../../../translated_images/pt-PT/translated-smart-timer.08ac20057fdc5c37.webp)

Imagine que está a criar um temporizador inteligente que utiliza inglês em todas as etapas: compreende inglês falado e converte-o em texto, processa a compreensão da linguagem em inglês, prepara respostas em inglês e responde com fala em inglês. Se quisesse acrescentar suporte para japonês, poderia começar por traduzir a fala em japonês para texto em inglês, mantendo o núcleo da aplicação inalterado; depois, traduziria o texto da resposta para japonês antes de a reproduzir. Isto permitir-lhe-ia acrescentar rapidamente o suporte para japonês e, mais tarde, expandi-lo para disponibilizar suporte completo de ponta a ponta para japonês.

> 💁 A desvantagem de depender da tradução automática é que idiomas e culturas diferentes têm formas diferentes de dizer as mesmas coisas. Por isso, a tradução pode não corresponder à expressão que espera.

A tradução automática também abre possibilidades para aplicações e dispositivos que traduzem conteúdos criados pelos utilizadores à medida que estes são produzidos. A ficção científica apresenta frequentemente «tradutores universais», dispositivos capazes de traduzir idiomas alienígenas para (normalmente) inglês americano. Se ignorarmos a parte dos alienígenas, estes dispositivos estão menos perto da ficção científica e mais perto da realidade. Já existem aplicações e dispositivos que traduzem voz e texto escrito em tempo real, combinando serviços de voz e de tradução.

Um exemplo é a aplicação para telemóveis [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , apresentada neste vídeo:

[![A funcionalidade em direto do Microsoft Translator em ação](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Clique na imagem acima para ver o vídeo

Imagine ter um dispositivo destes à sua disposição, especialmente quando viaja ou interage com pessoas cujo idioma não conhece. A disponibilização de dispositivos de tradução automática em aeroportos ou hospitais melhoraria significativamente a acessibilidade.

✅ Pesquise: existem dispositivos IoT de tradução disponíveis comercialmente? E funcionalidades de tradução integradas em dispositivos inteligentes?

> 👽 Embora não existam verdadeiros tradutores universais que nos permitam falar com alienígenas, o [Microsoft Translator suporta klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Traduzir texto com um serviço de IA

Pode utilizar um serviço de IA para adicionar esta funcionalidade de tradução ao seu temporizador inteligente.

### Tarefa — traduzir texto com um serviço de IA

Siga o guia relevante para converter texto no seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-translate-speech.md)
* [Computador de placa única — Raspberry Pi](pi-translate-speech.md)
* [Computador de placa única — dispositivo virtual](virtual-device-translate-speech.md)

---

## 🚀 Desafio

De que forma podem as traduções automáticas beneficiar outras aplicações IoT, para além dos dispositivos inteligentes? Pense em diferentes formas de as traduções ajudarem, não só com palavras faladas, mas também com texto.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Revisão e estudo autónomo

* Leia mais sobre tradução automática na [página da tradução automática na Wikipédia](https://wikipedia.org/wiki/Machine_translation)
* Leia mais sobre tradução automática neuronal na [página da tradução automática neuronal na Wikipédia](https://wikipedia.org/wiki/Neural_machine_translation)
* Consulte a lista de idiomas suportados pelos serviços de voz da Microsoft na [documentação sobre suporte de idiomas e vozes do serviço de voz no Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Tarefa

[Criar um tradutor universal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->