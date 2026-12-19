# Definir um temporizador e fornecer feedback falado

![Uma visão geral desta lição em formato de esquema visual](../../../../../translated_images/pt-PT/lesson-23.f38483e1d4df4828.webp)

> Esquema visual de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introdução

Os assistentes inteligentes não são dispositivos de comunicação unidirecional. Fala com eles e eles respondem:

«Alexa, define um temporizador para 3 minutos»

«Está bem, o temporizador está definido para 3 minutos»

Nas últimas 2 lições, aprendeste a converter fala em texto e, em seguida, a extrair desse texto um pedido para definir um temporizador. Nesta lição, vais aprender a definir o temporizador no dispositivo IoT, a responder ao utilizador com uma mensagem falada a confirmar o temporizador e a alertá-lo quando o tempo terminar.

Nesta lição, vamos abordar:

* [Conversão de texto em voz](#text-to-speech)
* [Definir o temporizador](#set-the-timer)
* [Converter texto em voz](#convert-text-to-speech)

## Conversão de texto em voz

A conversão de texto em voz, como o nome indica, é o processo de converter texto em áudio que contém esse texto sob a forma de palavras faladas. O princípio básico consiste em decompor as palavras do texto nos sons que as constituem (conhecidos como fonemas)e juntar áudio correspondente a esses sons, utilizando gravações prévias ou áudio gerado por modelos de IA.

![As três etapas dos sistemas típicos de conversão de texto em voz](../../../../../translated_images/pt-PT/tts-overview.193843cf3f5ee09f.webp)

Os sistemas de conversão de texto em voz têm normalmente 3 etapas:

* Análise do texto
* Análise linguística
* Geração da forma de onda

### Análise do texto

A análise do texto consiste em receber o texto fornecido e convertê-lo em palavras que possam ser utilizadas para gerar fala. Por exemplo, se converteres «Hello world», não é necessária qualquer análise do texto: as duas palavras podem ser convertidas em fala. No entanto, se tiveres «1234», poderá ser necessário convertê-lo em «One thousand, two hundred thirty four» ou «One, two, three, four», consoante o contexto. Em «I have 1234 apples», seria «One thousand, two hundred thirty four», mas em «The child counted 1234» seria «One, two, three, four».

As palavras geradas variam não só consoante o idioma, mas também consoante a variante desse idioma. Por exemplo, em inglês americano, 120 é «One hundred twenty»; em inglês britânico, é «One hundred and twenty», com a utilização de «and» depois das centenas.

✅ Há outros exemplos que exigem análise do texto, como «in», abreviatura de inch (polegada), e «st», abreviatura de saint (santo) e street (rua). Consegues pensar noutros exemplos de palavras ambíguas sem contexto no teu idioma?

Depois de definidas as palavras, estas são enviadas para análise linguística.

### Análise linguística

A análise linguística decompõe as palavras em fonemas. Os fonemas não dependem apenas das letras utilizadas, mas também das outras letras da palavra. Por exemplo, em inglês, o som de «a» em «car» é diferente do som em «care». O idioma inglês tem 44 fonemas diferentes para as 26 letras do alfabeto; alguns são partilhados por letras diferentes, como o mesmo fonema no início de «circle» e «serpent».

✅ Pesquisa: quais são os fonemas do teu idioma?

Depois de convertidas as palavras em fonemas, é necessário acrescentar dados que permitam ajustar a entoação, o tom ou a duração consoante o contexto. Por exemplo, em inglês, é possível transformar uma frase numa pergunta elevando o tom; um tom mais elevado na última palavra indica uma pergunta.

Por exemplo, a frase «You have an apple» é uma afirmação de que tens uma maçã. Se o tom subir no final, elevando-se na palavra «apple», a frase passa a ser a pergunta «You have an apple?», para perguntar se tens uma maçã. A análise linguística tem de utilizar o ponto de interrogação no final para decidir elevar o tom.

Depois de gerados, os fonemas podem ser enviados para a etapa de geração da forma de onda, que produz a saída de áudio.

### Geração da forma de onda

Os primeiros sistemas eletrónicos de conversão de texto em voz utilizavam gravações de áudio individuais para cada fonema, o que produzia vozes muito monótonas e robóticas. A análise linguística gerava os fonemas, que eram carregados a partir de uma base de dados de sons e unidos para criar o áudio.

✅ Pesquisa: encontra gravações de áudio de sistemas antigos de síntese de fala. Compara-as com a síntese de fala moderna, como a utilizada nos assistentes inteligentes.

A geração moderna da forma de onda utiliza modelos de aprendizagem automática construídos com aprendizagem profunda (redes neuronais muito grandes que funcionam de forma semelhante aos neurónios do cérebro) para produzir vozes mais naturais, indistinguíveis das vozes humanas.

> 💁 Alguns destes modelos de aprendizagem automática podem ser novamente treinados através de aprendizagem por transferência para imitar a voz de pessoas reais. Isto significa que utilizar a voz como sistema de segurança, algo que cada vez mais bancos tentam fazer, já não é boa ideia: qualquer pessoa com uma gravação de alguns minutos da tua voz pode fazer-se passar por ti.

Estes grandes modelos de aprendizagem automática estão a ser treinados para combinar as três etapas em sistemas de síntese de fala de ponta a ponta.

## Definir o temporizador

Para definir o temporizador, o teu dispositivo IoT tem de chamar o endpoint REST que criaste com código sem servidor e, em seguida, utilizar o número de segundos resultante para definir um temporizador.

### Tarefa — chamar a função sem servidor para obter a duração do temporizador

Segue o guia adequado para chamar o endpoint REST a partir do teu dispositivo IoT e definir um temporizador para a duração pretendida:

* [Arduino — Wio Terminal](wio-terminal-set-timer.md)
* [Computador de placa única — Raspberry Pi/dispositivo IoT virtual](single-board-computer-set-timer.md)

## Converter texto em voz

O mesmo serviço de fala que utilizaste para converter fala em texto pode ser utilizado para converter texto em fala, que pode ser reproduzida num altifalante do teu dispositivo IoT. O texto a converter é enviado para o serviço de fala, juntamente com o tipo de áudio pretendido (como a frequência de amostragem)e é devolvido um conjunto de dados binários que contém o áudio.

Ao enviares este pedido, utilizas *a Linguagem de Marcação para Síntese de Fala* (SSML), uma linguagem de marcação baseada em XML para aplicações de síntese de fala. Esta especifica não só o texto a converter, mas também o idioma do texto e a voz a utilizar, e pode até definir a velocidade, o volume e o tom de algumas ou de todas as palavras do texto.

Por exemplo, esta SSML define um pedido para converter o texto «Your 3 minute 5 second time has been set» em fala, utilizando uma voz de inglês britânico chamada `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 A maioria dos sistemas de conversão de texto em voz tem várias vozes para diferentes idiomas, com sotaques adequados, como uma voz de inglês britânico com sotaque de Inglaterra e uma voz de inglês da Nova Zelândia com sotaque neozelandês.

### Tarefa — converter texto em voz

Segue o guia adequado para converter texto em voz utilizando o teu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-text-to-speech.md)
* [Computador de placa única — Raspberry Pi](pi-text-to-speech.md)
* [Computador de placa única — dispositivo virtual](virtual-device-text-to-speech.md)

---

## 🚀 Desafio

A SSML permite alterar a forma como as palavras são pronunciadas, por exemplo, dando ênfase a determinadas palavras, introduzindo pausas ou alterando o tom. Experimenta algumas destas opções, enviando diferentes textos SSML a partir do teu dispositivo IoT e comparando os resultados. Podes ler mais sobre SSML, incluindo como alterar a forma como as palavras são pronunciadas, na [especificação da Linguagem de Marcação para Síntese de Fala (SSML) versão 1.1 do World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Revisão e estudo autónomo

* Lê mais sobre síntese de fala na [página sobre síntese de fala da Wikipédia](https://wikipedia.org/wiki/Speech_synthesis)
* Lê mais sobre as formas como os criminosos utilizam a síntese de fala para roubar, na [notícia da BBC sobre vozes falsas que ajudam cibercriminosos a roubar dinheiro](https://www.bbc.com/news/technology-48908736)
* Fica a saber mais sobre os riscos que as versões sintetizadas das vozes representam para os atores de voz, no artigo [«Este processo judicial no TikTok mostra como a IA está a prejudicar os atores de voz», da Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Trabalho

[Cancelar o temporizador](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->