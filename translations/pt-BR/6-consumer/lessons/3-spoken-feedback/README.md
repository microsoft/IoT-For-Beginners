# Definir um temporizador e fornecer feedback falado

![Uma visão geral desta aula em sketchnote](../../../../../translated_images/pt-BR/lesson-23.f38483e1d4df4828.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introdução

Assistentes inteligentes não são dispositivos de comunicação unidirecional. Você fala com eles, e eles respondem:

"Alexa, defina um temporizador de 3 minutos"

"Ok, seu temporizador está definido para 3 minutos"

Nas últimas 2 aulas, você aprendeu a transformar fala em texto e, em seguida, extrair desse texto uma solicitação para definir um temporizador. Nesta aula, você aprenderá a definir o temporizador no dispositivo IoT, responder ao usuário com palavras faladas confirmando o tempo definido e avisá-lo quando o temporizador terminar.

Nesta aula, abordaremos:

* [Texto para fala](#text-to-speech)
* [Definir o temporizador](#set-the-timer)
* [Converter texto em fala](#convert-text-to-speech)

## Texto para fala

Texto para fala, como o nome sugere, é o processo de converter texto em áudio que contém o texto falado. O princípio básico é dividir as palavras do texto em seus sons constituintes (conhecidos como fonemas), e unir o áudio desses sons, usando gravações prévias ou áudio gerado por modelos de IA.

![As três etapas dos sistemas típicos de texto para fala](../../../../../translated_images/pt-BR/tts-overview.193843cf3f5ee09f.webp)

Os sistemas de texto para fala normalmente têm 3 etapas:

* Análise de texto
* Análise linguística
* Geração de forma de onda

### Análise de texto

A análise de texto envolve receber o texto fornecido e convertê-lo em palavras que possam ser usadas para gerar a fala. Por exemplo, se você converter "Hello world", não será necessária nenhuma análise de texto: as duas palavras podem ser convertidas em fala. No entanto, se você tiver "1234", talvez seja necessário convertê-lo em "Mil duzentos e trinta e quatro" ou "Um, dois, três, quatro", dependendo do contexto. Em "I have 1234 apples", seria "Mil duzentos e trinta e quatro", mas em "The child counted 1234", seria "Um, dois, três, quatro".

As palavras geradas variam não apenas conforme o idioma, mas também conforme a variante regional desse idioma. Por exemplo, no inglês americano, 120 é "One hundred twenty"; no inglês britânico, é "One hundred and twenty", com o uso de "and" depois das centenas.

✅ Outros exemplos que exigem análise de texto incluem "in", forma abreviada de polegada, e "st", forma abreviada de santo e rua. Você consegue pensar em outros exemplos, no seu idioma, de palavras ambíguas sem contexto?

Depois que as palavras são definidas, elas são enviadas para análise linguística.

### Análise linguística

A análise linguística divide as palavras em fonemas. Os fonemas se baseiam não apenas nas letras usadas, mas também nas outras letras da palavra. Por exemplo, em inglês, o som de 'a' em 'car' é diferente do som em 'care'. O inglês tem 44 fonemas diferentes para as 26 letras do alfabeto; alguns são compartilhados por letras diferentes, como o mesmo fonema usado no início de 'circle' e 'serpent'.

✅ Pesquise: quais são os fonemas do seu idioma?

Depois que as palavras são convertidas em fonemas, esses fonemas precisam de dados adicionais para dar suporte à entonação, ajustando o tom ou a duração conforme o contexto. Um exemplo: em inglês, aumentar o tom pode transformar uma frase em pergunta; um tom mais alto na última palavra indica uma pergunta.

Por exemplo, a frase "You have an apple" é uma afirmação de que você tem uma maçã. Se o tom subir no final, aumentando na palavra apple, ela se torna a pergunta "You have an apple?", perguntando se você tem uma maçã. A análise linguística precisa usar o ponto de interrogação no final para decidir se deve elevar o tom.

Depois que os fonemas são gerados, eles podem ser enviados para a geração de forma de onda, a fim de produzir a saída de áudio.

### Geração de forma de onda

Os primeiros sistemas eletrônicos de texto para fala usavam gravações de áudio individuais para cada fonema, resultando em vozes muito monótonas e robóticas. A análise linguística gerava os fonemas, que eram carregados de um banco de dados de sons e unidos para criar o áudio.

✅ Pesquise: encontre gravações de áudio de sistemas antigos de síntese de fala. Compare-as com a síntese de fala moderna, como a usada em assistentes inteligentes.

A geração de forma de onda mais moderna usa modelos de ML criados com aprendizado profundo (redes neurais muito grandes que atuam de forma semelhante aos neurônios do cérebro) para produzir vozes mais naturais, indistinguíveis das vozes humanas.

> 💁 Alguns desses modelos de ML podem ser treinados novamente usando aprendizado por transferência para soar como pessoas reais. Isso significa que usar a voz como sistema de segurança — algo que os bancos estão cada vez mais tentando fazer — já não é uma boa ideia, pois qualquer pessoa com uma gravação de alguns minutos da sua voz pode se passar por você.

Esses grandes modelos de ML estão sendo treinados para combinar as três etapas em sintetizadores de fala de ponta a ponta.

## Definir o temporizador

Para definir o temporizador, seu dispositivo IoT precisa chamar o endpoint REST que você criou usando código sem servidor e, em seguida, usar o número de segundos resultante para definir um temporizador.

### Tarefa — chamar a função sem servidor para obter o tempo do temporizador

Siga o guia correspondente para chamar o endpoint REST no seu dispositivo IoT e definir um temporizador pelo tempo necessário:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-set-timer.md)

## Converter texto em fala

O mesmo serviço de fala que você usou para converter fala em texto pode ser usado para converter texto em fala, que pode ser reproduzida por um alto-falante no seu dispositivo IoT. O texto a ser convertido é enviado ao serviço de fala, junto com o tipo de áudio necessário (como a taxa de amostragem), e são retornados dados binários que contêm o áudio.

Ao enviar essa solicitação, você usa *Speech Synthesis Markup Language* (SSML), uma linguagem de marcação baseada em XML para aplicações de síntese de fala. Ela define não apenas o texto a ser convertido, mas também o idioma do texto e a voz a ser usada, e pode até definir a velocidade, o volume e o tom de algumas ou de todas as palavras do texto.

Por exemplo, este SSML define uma solicitação para converter o texto "Your 3 minute 5 second time has been set" em fala usando uma voz de inglês britânico chamada `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 A maioria dos sistemas de texto para fala tem várias vozes para diferentes idiomas, com sotaques pertinentes, como uma voz de inglês britânico com sotaque inglês e uma voz de inglês neozelandês com sotaque da Nova Zelândia.

### Tarefa — converter texto em fala

Siga o guia correspondente para converter texto em fala usando seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Computador de placa única - Raspberry Pi](pi-text-to-speech.md)
* [Computador de placa única - dispositivo virtual](virtual-device-text-to-speech.md)

---

## 🚀 Desafio

O SSML oferece maneiras de alterar a pronúncia das palavras, como dar ênfase a determinadas palavras, adicionar pausas ou mudar o tom. Experimente algumas dessas opções, enviando diferentes SSML do seu dispositivo IoT e comparando os resultados. Você pode ler mais sobre SSML, incluindo como alterar a pronúncia das palavras, na [Speech Synthesis Markup Language (SSML) especificação Versão 1.1 do consórcio World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Revisão e estudo individual

* Leia mais sobre síntese de fala na [página sobre síntese de fala na Wikipédia](https://wikipedia.org/wiki/Speech_synthesis)
* Leia mais sobre as formas como criminosos estão usando síntese de fala para roubar, na [matéria da BBC News sobre 'vozes falsas que ajudam criminosos cibernéticos a roubar dinheiro'](https://www.bbc.com/news/technology-48908736)
* Saiba mais sobre os riscos que versões sintetizadas das vozes representam para atores de voz no artigo [este processo judicial do TikTok está destacando como a IA está prejudicando os atores de voz, na Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Tarefa

[Cancelar o temporizador](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->