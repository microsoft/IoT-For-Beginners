# Ofereça suporte a vários idiomas

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-24.4246968ed058510a.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral dos serviços de fala do Azure, abordando a conversão de fala em texto e de texto em fala, temas das lições anteriores, além da tradução de fala, assunto abordado nesta lição:

[![Reconhecendo fala com algumas linhas de Python, do Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Clique na imagem acima para assistir ao vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introdução

Nas últimas 3 lições, você aprendeu sobre a conversão de fala em texto, a compreensão de linguagem e a conversão de texto em fala, tudo com tecnologia de IA. Outra área da comunicação humana em que a IA pode ajudar é a tradução de idiomas: converter de um idioma para outro, como do inglês para o francês.

Nesta lição, você aprenderá a usar IA para traduzir texto, permitindo que seu temporizador inteligente interaja com usuários em vários idiomas.

Nesta lição, vamos abordar:

* [Traduzir texto](#translate-text)
* [Serviços de tradução](#translation-services)
* [Criar um recurso do Translator](#create-a-translator-resource)
* [Oferecer suporte a vários idiomas em aplicativos com traduções](#support-multiple-languages-in-applications-with-translations)
* [Traduzir texto usando um serviço de IA](#translate-text-using-an-ai-service)

> 🗑 Esta é a última lição deste projeto. Portanto, depois de concluir esta lição e a tarefa, não se esqueça de limpar seus serviços de nuvem. Você precisará deles para concluir a tarefa, então conclua-a primeiro.
>
> Consulte [o guia para limpar seu projeto](../../../clean-up.md) se precisar de instruções sobre como fazer isso.

## Traduzir texto

A tradução de texto é um problema da ciência da computação pesquisado há mais de 70 anos e que, somente agora, graças aos avanços da IA e do poder computacional, está perto de ser resolvido a ponto de alcançar uma qualidade quase tão boa quanto a de tradutores humanos.

> 💁 As origens podem ser rastreadas ainda mais longe, até [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), um criptógrafo árabe do século IX que desenvolveu técnicas de tradução de idiomas

### Tradução automática

A tradução de texto começou como uma tecnologia conhecida como tradução automática (TA), capaz de traduzir entre diferentes pares de idiomas. A TA funciona substituindo palavras de um idioma por palavras de outro e acrescentando técnicas para selecionar as formas corretas de traduzir expressões ou partes de frases quando uma tradução simples, palavra por palavra, não faz sentido.

> 🎓 Quando tradutores oferecem suporte à tradução entre dois idiomas, esses idiomas são chamados de *pares de idiomas*. Ferramentas diferentes oferecem suporte a pares de idiomas diferentes, e esse suporte pode não ser completo. Por exemplo, um tradutor pode oferecer suporte ao inglês e ao espanhol como um par de idiomas, e ao espanhol e ao italiano como outro, mas não ao inglês e ao italiano.

Por exemplo, a tradução de "Hello world" do inglês para o francês pode ser feita por substituição: "Bonjour" para "Hello" e "le monde" para "world", resultando na tradução correta "Bonjour le monde".

As substituições não funcionam quando idiomas diferentes expressam a mesma coisa de formas diferentes. Por exemplo, a frase em inglês "My name is Jim" é traduzida para "Je m'appelle Jim" em francês — literalmente, "Eu me chamo Jim". "Je" significa "eu" em francês; "moi" significa "mim", mas é combinado com o verbo, pois este começa com uma vogal, formando "m'"; "appelle" significa chamar; e "Jim" não é traduzido por ser um nome, não uma palavra traduzível. A ordem das palavras também se torna um problema: uma substituição simples de "Je m'appelle Jim" resulta em "Eu me chamo Jim", com uma ordem de palavras diferente da do inglês.

> 💁 Algumas palavras nunca são traduzidas: meu nome é Jim, independentemente do idioma usado para me apresentar. Ao traduzir para idiomas que usam alfabetos diferentes ou letras diferentes para representar sons, as palavras podem ser *transliteradas*, ou seja, escolhem-se letras ou caracteres que produzam o som adequado para que a palavra soe como a palavra original.

As expressões idiomáticas também são um problema para a tradução. São frases cujo significado conhecido é diferente de uma interpretação literal das palavras. Por exemplo, em inglês, a expressão idiomática "I've got ants in my pants" não significa literalmente que há formigas na roupa, mas sim que a pessoa está inquieta. Se você traduzisse isso para o alemão, acabaria confundindo quem ouve, pois a versão alemã significa "Tenho abelhas dentro da calça".

> 💁 Diferentes localidades acrescentam outras complexidades. Na expressão idiomática "ants in your pants", em inglês americano, "pants" significa calças; em inglês britânico, "pants" significa roupa íntima.

✅ Se você fala vários idiomas, pense em algumas expressões que não tenham uma tradução direta

Os sistemas de tradução automática dependem de grandes bancos de dados de regras que descrevem como traduzir certas expressões idiomáticas, além de métodos estatísticos para escolher as traduções adequadas entre as opções possíveis. Esses métodos estatísticos usam enormes bancos de dados de obras traduzidas por pessoas para vários idiomas, a fim de escolher a tradução mais provável. Essa técnica é chamada de *tradução automática estatística*. Vários desses sistemas usam representações intermediárias do idioma, permitindo traduzir de um idioma para o idioma intermediário e, depois, do intermediário para outro idioma. Assim, adicionar mais idiomas exige traduções de e para o idioma intermediário, em vez de traduções entre todos os outros idiomas.

### Traduções neurais

As traduções neurais usam o poder da IA para traduzir, geralmente traduzindo frases inteiras com um único modelo. Esses modelos são treinados com enormes conjuntos de dados traduzidos por pessoas, como páginas da Web, livros e documentos das Nações Unidas.

Os modelos de tradução neural costumam ser menores do que os modelos de tradução automática, pois não precisam de enormes bancos de dados de expressões e expressões idiomáticas. Os serviços modernos de IA que oferecem traduções geralmente combinam várias técnicas, como tradução automática estatística e tradução neural

Não existe uma tradução 1:1 para nenhum par de idiomas. Modelos de tradução diferentes produzem resultados um pouco diferentes, dependendo dos dados usados para treiná-los. As traduções nem sempre são simétricas: se você traduzir uma frase de um idioma para outro e, depois, voltar ao primeiro idioma, poderá obter uma frase ligeiramente diferente.

✅ Experimente diferentes tradutores on-line, como o [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), ou o app Traduzir da Apple. Compare as versões traduzidas de algumas frases. Experimente também traduzir para um idioma e, depois, traduzir de volta usando outro.

## Serviços de tradução

Há vários serviços de IA que podem ser usados em seus aplicativos para traduzir fala e texto.

### Serviço de Fala dos Serviços Cognitivos

![O logotipo do Serviço de Fala](../../../../../translated_images/pt-BR/azure-speech-logo.a1f08c4befb0159f.webp)

O serviço de fala que você usou nas últimas lições tem recursos de tradução para reconhecimento de fala. Ao reconhecer a fala, você pode solicitar não apenas o texto falado no mesmo idioma, mas também em outros idiomas.

> 💁 Isso só está disponível no SDK de Fala; a API REST não inclui recursos de tradução.

### Serviço Translator dos Serviços Cognitivos

![O logotipo do serviço Translator](../../../../../translated_images/pt-BR/azure-translator-logo.c6ed3a4a433edfd2.webp)

O serviço Translator é um serviço dedicado à tradução que pode traduzir texto de um idioma para um ou mais idiomas de destino. Além da tradução, ele oferece uma ampla variedade de recursos adicionais, incluindo a ocultação de palavrões. Também permite fornecer uma tradução específica para determinada palavra ou frase, lidar com termos que você não quer traduzir ou usar uma tradução específica e conhecida.

Por exemplo, ao traduzir para outro idioma, como o francês, a frase "I have a Raspberry Pi", que se refere ao computador de placa única, você deve manter o nome "Raspberry Pi" como está, sem traduzi-lo. Assim, a tradução seria "J’ai un Raspberry Pi", e não "J’ai une pi aux framboises".

## Criar um recurso do Translator

Para esta lição, você precisará de um recurso do Translator. Você usará a API REST para traduzir texto.

### Tarefa — criar um recurso do Translator

1. No terminal ou no prompt de comando, execute o seguinte comando para criar um recurso do Translator no seu `smart-timer` grupo de recursos.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização usada ao criar o Grupo de Recursos.

1. Obtenha a chave do serviço Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Faça uma cópia de uma das chaves.

## Oferecer suporte a vários idiomas em aplicativos com traduções

Em um mundo ideal, seu aplicativo inteiro deveria entender o maior número possível de idiomas, desde reconhecer a fala até compreender a linguagem e responder com fala. Isso dá muito trabalho, por isso os serviços de tradução podem acelerar o lançamento do seu aplicativo.

![Arquitetura de um temporizador inteligente que traduz do japonês para o inglês, processa em inglês e, depois, traduz de volta para o japonês](../../../../../translated_images/pt-BR/translated-smart-timer.08ac20057fdc5c37.webp)

Imagine que você está criando um temporizador inteligente que usa o inglês do início ao fim: compreende a fala em inglês e a converte em texto, executa a compreensão de linguagem em inglês, prepara respostas em inglês e responde com fala em inglês. Se quisesse adicionar suporte ao japonês, você poderia começar traduzindo a fala em japonês para texto em inglês, manter inalterado o núcleo do aplicativo e, então, traduzir o texto da resposta para japonês antes de reproduzi-la. Isso permitiria adicionar rapidamente o suporte ao japonês, e você poderia expandir o aplicativo para oferecer suporte completo ao japonês mais tarde.

> 💁 A desvantagem de depender da tradução automática é que idiomas e culturas diferentes expressam as mesmas coisas de formas diferentes, por isso a tradução talvez não corresponda à expressão que você espera.

A tradução automática também abre possibilidades para aplicativos e dispositivos que traduzem conteúdo criado pelos usuários no momento em que ele é criado. A ficção científica costuma apresentar "tradutores universais", dispositivos capazes de traduzir idiomas alienígenas para o (geralmente) inglês americano. Esses dispositivos são menos ficção científica e mais realidade, se deixarmos de lado a parte dos alienígenas. Já existem aplicativos e dispositivos que oferecem tradução em tempo real de fala e texto escrito, usando combinações de serviços de fala e tradução.

Um exemplo é o aplicativo para celular [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , demonstrado neste vídeo:

[![O recurso de tradução ao vivo do Microsoft Translator em ação](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Clique na imagem acima para assistir ao vídeo

Imagine ter um dispositivo assim à sua disposição, especialmente ao viajar ou interagir com pessoas cujo idioma você não conhece. Dispositivos de tradução automática em aeroportos ou hospitais proporcionariam melhorias de acessibilidade muito necessárias.

✅ Pesquise: há dispositivos IoT de tradução disponíveis comercialmente? E quanto aos recursos de tradução integrados a dispositivos inteligentes?

> 👽 Embora não existam tradutores universais de verdade que nos permitam conversar com alienígenas, o [Microsoft Translator oferece suporte a Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Traduzir texto usando um serviço de IA

Você pode usar um serviço de IA para adicionar esse recurso de tradução ao seu temporizador inteligente.

### Tarefa — traduzir texto usando um serviço de IA

Siga o guia relevante para traduzir texto no seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-translate-speech.md)
* [Computador de placa única — Raspberry Pi](pi-translate-speech.md)
* [Computador de placa única — dispositivo virtual](virtual-device-translate-speech.md)

---

## 🚀 Desafio

Como a tradução automática pode beneficiar outras aplicações de IoT além dos dispositivos inteligentes? Pense em diferentes maneiras pelas quais as traduções podem ajudar, não apenas com palavras faladas, mas também com texto.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Revisão e estudo individual

* Leia mais sobre tradução automática na [página da Wikipédia sobre tradução automática](https://wikipedia.org/wiki/Machine_translation)
* Leia mais sobre tradução automática neural na [página da Wikipédia sobre tradução automática neural](https://wikipedia.org/wiki/Neural_machine_translation)
* Confira a lista de idiomas compatíveis com os serviços de fala da Microsoft na [documentação sobre suporte a idiomas e vozes do Serviço de Fala no Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Tarefa

[Criar um tradutor universal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->