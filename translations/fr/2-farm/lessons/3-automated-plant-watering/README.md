# Arrosage automatisé des plantes

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été présentée dans le cadre de la série [IoT for Beginners, projet 2 - Agriculture numérique](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Arrosage automatisé des plantes grâce à l’IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz préalable à la leçon

[Quiz préalable à la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introduction

Dans la leçon précédente, vous avez appris à surveiller l’humidité du sol. Dans cette leçon, vous apprendrez à créer les composants essentiels d’un système d’arrosage automatisé qui réagit à l’humidité du sol. Vous découvrirez également les délais : les capteurs peuvent mettre un certain temps à réagir aux changements, et les actionneurs peuvent prendre du temps pour modifier les propriétés mesurées par les capteurs.

Dans cette leçon, nous aborderons les sujets suivants :

* [Commander des appareils puissants à partir d’un appareil IoT basse consommation](#control-high-power-devices-from-a-low-power-iot-device)
* [Commander un relais](#control-a-relay)
* [Commander votre plante via MQTT](#control-a-relay)
* [Délais des capteurs et des actionneurs](#sensor-and-actuator-timing)
* [Ajouter des délais au serveur de commande de votre plante](#add-timing-to-your-plant-control-server)

## Commander des appareils puissants à partir d’un appareil IoT basse consommation

Les appareils IoT fonctionnent à basse tension. Celle-ci suffit pour les capteurs et les actionneurs basse consommation, comme les LED, mais elle est trop faible pour commander des équipements plus importants, comme une pompe à eau utilisée pour l’irrigation. Même les petites pompes que vous pourriez utiliser pour vos plantes d’intérieur consomment trop de courant pour un kit de développement IoT et risqueraient de griller la carte.

> 🎓 Le courant, mesuré en ampères ((A)), correspond à la quantité d’électricité qui circule dans un circuit. La tension fournit la poussée, et le courant indique l’intensité de cette poussée. Vous pouvez en savoir plus sur le courant sur la page Wikipédia consacrée au [courant électrique](https://wikipedia.org/wiki/Electric_current).

La solution consiste à brancher la pompe à une alimentation externe et à utiliser un actionneur pour l’allumer, comme vous le feriez pour une lampe. Il ne faut qu’une très faible quantité d’énergie ((sous forme d’énergie dans votre corps)) pour que votre doigt actionne un interrupteur, ce qui relie la lampe au secteur sous une tension de 110 V/à 240 V.

![Un interrupteur allume une lampe](../../../../../translated_images/fr/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Le courant secteur](https://wikipedia.org/wiki/Mains_electricity) désigne l’électricité acheminée jusqu’aux habitations et aux entreprises par les infrastructures nationales dans de nombreuses régions du monde.

✅ Les appareils IoT peuvent généralement fournir une tension de 3,3 V ou 5 V, avec un courant inférieur à 1 ampère ((1 A)) de courant. À titre de comparaison, le secteur fournit généralement 230 V ((120 V en Amérique du Nord et 100 V au Japon)), et peut alimenter des appareils qui consomment 30 A.

Plusieurs types d’actionneurs peuvent remplir cette fonction, notamment des dispositifs mécaniques qui se fixent sur des interrupteurs existants et imitent le mouvement d’un doigt pour les actionner. Le plus courant est le relais.

### Relais

Un relais est un interrupteur électromécanique qui convertit un signal électrique en un mouvement mécanique permettant d’actionner un interrupteur. Un électroaimant se trouve au cœur du relais.

> 🎓 [Les électroaimants](https://wikipedia.org/wiki/Electromagnet) sont des aimants créés en faisant passer de l’électricité dans une bobine de fil. Lorsque le courant est activé, la bobine devient magnétique. Lorsqu’il est coupé, la bobine perd son magnétisme.

![Lorsqu’il est activé, l’électroaimant crée un champ magnétique qui actionne l’interrupteur du circuit de sortie](../../../../../translated_images/fr/relay-on.4db16a0fd6b66926.webp)

Dans un relais, un circuit de commande alimente l’électroaimant. Lorsque celui-ci est activé, il attire un levier qui déplace un interrupteur, ferme une paire de contacts et complète un circuit de sortie.

![Lorsqu’il est désactivé, l’électroaimant ne crée pas de champ magnétique, ce qui coupe l’interrupteur du circuit de sortie](../../../../../translated_images/fr/relay-off.c34a178a2960fecd.webp)

Lorsque le circuit de commande est désactivé, l’électroaimant s’éteint, libère le levier et ouvre les contacts, coupant ainsi le circuit de sortie. Les relais sont des actionneurs numériques : un signal haut les active, et un signal bas les désactive.

Le circuit de sortie peut alimenter d’autres équipements, comme un système d’irrigation. L’appareil IoT peut activer le relais, ce qui complète le circuit de sortie qui alimente le système d’irrigation et arrose les plantes. L’appareil IoT peut ensuite désactiver le relais, coupant l’alimentation du système d’irrigation et arrêtant l’arrosage.

![Un relais qui s’active et met en marche une pompe envoyant de l’eau à une plante](../../../../../images/strawberry-pump.gif)

Dans la vidéo ci-dessus, un relais est activé. Une LED sur le relais s’allume pour indiquer qu’il est activé (certaines cartes relais comportent des LED qui indiquent si le relais est activé ou désactivé), et la pompe est alimentée, ce qui la met en marche et envoie de l’eau à une plante.

> 💁 Les relais peuvent également servir à basculer entre deux circuits de sortie, plutôt qu’à en activer et désactiver un seul. Lorsque le levier bouge, il déplace un interrupteur qui passe d’un circuit de sortie à l’autre. Ces circuits partagent généralement une connexion d’alimentation ou une masse commune.

✅ Faites quelques recherches : il existe plusieurs types de relais, qui diffèrent notamment selon que le circuit de commande active ou désactive le relais lorsqu’il est alimenté, ou selon le nombre de circuits de sortie. Renseignez-vous sur ces différents types.

Lorsque le levier bouge, vous pouvez généralement entendre le contact avec l’électroaimant, qui produit un clic bien net.

> 💁 Un relais peut être câblé de manière à ce que l’établissement de la connexion coupe en réalité l’alimentation du relais et le désactive. Celui-ci réalimente alors le relais, qui s’active à nouveau, et ainsi de suite. Le relais cliquette alors très rapidement et produit un bourdonnement. C’est ainsi que fonctionnaient certaines des premières sonneries électriques.

### Alimentation du relais

L’électroaimant n’a pas besoin de beaucoup d’énergie pour s’activer et attirer le levier ; il peut être commandé par la sortie 3,3 V ou 5 V d’un kit de développement IoT. Le circuit de sortie peut transporter une puissance bien supérieure, selon le relais, notamment une tension secteur, voire des puissances plus élevées pour un usage industriel. Ainsi, un kit de développement IoT peut commander un système d’irrigation, depuis une petite pompe pour une seule plante jusqu’à un immense système industriel pour une exploitation agricole commerciale entière.

![Un relais Grove avec le circuit de commande, le circuit de sortie et le relais identifiés](../../../../../translated_images/fr/grove-relay-labelled.293e068f5c3c2a19.webp)

L’image ci-dessus montre un relais Grove. Le circuit de commande se connecte à un appareil IoT et active ou désactive le relais avec une tension de 3,3 V ou 5 V. Le circuit de sortie possède deux bornes, dont l’une peut servir à l’alimentation et l’autre à la masse. Le circuit de sortie peut supporter jusqu’à 250 V sous 10 A, ce qui convient à divers appareils alimentés par le secteur. Il existe des relais capables de supporter des puissances encore plus élevées.

![Une pompe branchée via un relais](../../../../../translated_images/fr/pump-wired-to-relay.66c5cfc0d8918990.webp)

Sur l’image ci-dessus, une pompe est alimentée via un relais. Un fil rouge relie la borne +5 V d’une alimentation USB à l’une des bornes du circuit de sortie du relais, et un autre fil rouge relie l’autre borne du circuit de sortie à la pompe. Un fil noir relie la pompe à la masse de l’alimentation USB. Lorsque le relais s’active, il complète le circuit et envoie 5 V à la pompe, ce qui la met en marche.

## Commander un relais

Vous pouvez commander un relais depuis votre kit de développement IoT.

### Exercice - commander un relais

Suivez le guide correspondant pour commander un relais à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Ordinateur monocarte - Raspberry Pi](pi-relay.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-relay.md)

## Commander votre plante via MQTT

Jusqu’à présent, votre relais était commandé directement par l’appareil IoT, à partir d’une seule mesure de l’humidité du sol. Dans un système d’irrigation commercial, la logique de commande est centralisée, ce qui permet de prendre des décisions d’arrosage à partir des données de plusieurs capteurs et de modifier toute la configuration à un seul endroit. Pour simuler cela, vous pouvez commander le relais via MQTT.

### Exercice - commander le relais via MQTT

1. Ajoutez les bibliothèques MQTT, les/packages pip et le code correspondants à votre `soil-moisture-sensor` projet pour vous connecter à MQTT. Nommez l’identifiant du client `soilmoisturesensor_client` en le faisant précéder de votre identifiant.

    > ⚠️ Vous pouvez consulter [les instructions de connexion à MQTT du projet 1, leçon 4, si nécessaire](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Ajoutez le code correspondant sur l’appareil pour envoyer les données de télémétrie avec les paramètres d’humidité du sol. Pour le message de télémétrie, nommez la propriété `soil_moisture`.

    > ⚠️ Vous pouvez consulter [les instructions d’envoi des données de télémétrie à MQTT du projet 1, leçon 4, si nécessaire](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Créez du code pour un serveur local qui s’abonne aux données de télémétrie et envoie une commande pour contrôler le relais, dans un dossier nommé `soil-moisture-sensor-server`. Nommez la propriété dans le message de commande `relay_on`et définissez l’identifiant du client comme `soilmoisturesensor_server` en le faisant précéder de votre identifiant. Conservez la même structure que celle du code serveur que vous avez écrit pour le projet 1, leçon 4, car vous ajouterez du code à celui-ci plus tard dans cette leçon.

    > ⚠️ Vous pouvez consulter [les instructions d’envoi des données de télémétrie à MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) et [d’envoi de commandes via MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) du projet 1, leçon 4, si nécessaire.

1. Ajoutez le code correspondant sur l’appareil pour commander le relais à partir des commandes reçues, en utilisant la `relay_on` propriété du message. Envoyez true si `relay_on` la `soil_moisture` est supérieure à 450 ; sinon, envoyez false, comme dans la logique que vous avez ajoutée précédemment pour l’appareil IoT.

    > ⚠️ Vous pouvez consulter [les instructions de réponse aux commandes MQTT du projet 1, leçon 4, si nécessaire](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Vous trouverez ce code dans le dossier [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Vérifiez que le code s’exécute sur votre appareil et sur votre serveur local, puis testez-le en modifiant le taux d’humidité du sol : vous pouvez changer les valeurs envoyées par le capteur virtuel, ou modifier l’humidité du sol en ajoutant de l’eau ou en retirant le capteur du sol.

## Délais des capteurs et des actionneurs

Dans la leçon 3, vous avez créé une veilleuse : une LED qui s’allume dès qu’un faible niveau de luminosité est détecté par un capteur de lumière. Le capteur détectait instantanément les changements de luminosité, et l’appareil pouvait réagir rapidement ; seul le temps d’attente dans la fonction `loop` ou `while True:` la boucle limitait sa réactivité. En tant que développeur IoT, vous ne pouvez pas toujours compter sur une boucle de rétroaction aussi rapide.

### Délais liés à l’humidité du sol

Si, dans la leçon précédente, vous avez utilisé un capteur physique d’humidité du sol, vous avez sans doute remarqué que la mesure mettait quelques secondes à baisser après l’arrosage de votre plante. Ce n’est pas parce que le capteur est lent, mais parce que l’eau met du temps à s’infiltrer dans le sol.

> 💁 Si vous avez arrosé trop près du capteur, vous avez peut-être vu la mesure baisser rapidement, puis remonter : cela s’explique par l’eau près du capteur qui se répand dans le reste du sol, ce qui réduit l’humidité mesurée par le capteur.

![Une mesure d’humidité du sol de 658 ne change pas pendant l’arrosage ; elle ne descend à 320 qu’une fois que l’eau s’est infiltrée dans le sol](../../../../../translated_images/fr/soil-moisture-travel.a0e31af222cf1438.webp)

Dans le schéma ci-dessus, la mesure d’humidité du sol indique 658. La plante est arrosée, mais la mesure ne change pas immédiatement, car l’eau n’a pas encore atteint le capteur. L’arrosage peut même se terminer avant que l’eau atteigne le capteur et que la valeur baisse pour refléter le nouveau niveau d’humidité.

Si vous écriviez du code pour commander un système d’irrigation via un relais en fonction du taux d’humidité du sol, vous devriez tenir compte de ce délai et intégrer une gestion plus intelligente du temps dans votre appareil IoT.

✅ Prenez un moment pour réfléchir à la manière dont vous pourriez procéder.

### Gérer les délais des capteurs et des actionneurs

Imaginez que l’on vous demande de créer un système d’irrigation pour une exploitation agricole. Selon le type de sol, le niveau d’humidité idéal pour les plantes cultivées correspond à une tension analogique comprise entre 400 et 450.

Vous pourriez programmer l’appareil comme la veilleuse : tant que le capteur indique une valeur supérieure à 450, activer un relais pour mettre une pompe en marche. Le problème, c’est que l’eau met du temps à passer de la pompe, à travers le sol, jusqu’au capteur. Celui-ci arrêtera l’arrosage lorsqu’il détectera une valeur de 450, mais le niveau d’humidité continuera de baisser, car l’eau pompée poursuivra son infiltration dans le sol. Résultat : de l’eau gaspillée et un risque d’endommager les racines.

✅ N’oubliez pas : un excès d’eau peut être aussi néfaste pour les plantes qu’un manque d’eau, et il gaspille une ressource précieuse.

La meilleure solution consiste à comprendre qu’il y a un délai entre l’activation de l’actionneur et le changement de la propriété mesurée par le capteur. Cela signifie que le capteur doit non seulement attendre un peu avant de mesurer à nouveau la valeur, mais que l’actionneur doit aussi être désactivé pendant un certain temps avant la prochaine mesure du capteur.

Combien de temps le relais doit-il rester activé à chaque fois ? Mieux vaut jouer la prudence et n’activer le relais que brièvement, puis attendre que l’eau pénètre dans le sol, avant de vérifier à nouveau son taux d’humidité. Après tout, vous pouvez toujours le réactiver pour ajouter de l’eau, mais vous ne pouvez pas en retirer du sol.

> 💁 Ce type de contrôle temporel dépend beaucoup de l’appareil IoT que vous construisez, de la propriété que vous mesurez, ainsi que des capteurs et des actionneurs utilisés.

![Un fraisier relié à une arrivée d’eau par une pompe, elle-même connectée à un relais. Le relais et un capteur d’humidité du sol placé dans le pot sont tous deux connectés à un Raspberry Pi](../../../../../translated_images/fr/strawberry-with-pump.b410fc72ac6aabad.webp)

Par exemple, j’ai un fraisier équipé d’un capteur d’humidité du sol et d’une pompe commandée par un relais. J’ai constaté qu’après l’arrosage, il faut environ 20 secondes pour que la mesure de l’humidité du sol se stabilise. Cela signifie que je dois désactiver le relais et attendre 20 secondes avant de vérifier le taux d’humidité. Je préfère qu’il y ait trop peu d’eau plutôt que trop : je peux toujours réactiver la pompe, mais je ne peux pas retirer l’eau de la plante.

![Étape 1 : effectuer une mesure. Étape 2 : ajouter de l’eau. Étape 3 : attendre que l’eau pénètre dans le sol. Étape 4 : effectuer une nouvelle mesure](../../../../../translated_images/fr/soil-moisture-delay.865f3fae206db01d.webp)

Le meilleur processus serait donc un cycle d’arrosage qui ressemblerait à ceci :

* Activer la pompe pendant 5 secondes
* Attendre 20 secondes
* Vérifier l’humidité du sol
* Si le taux reste supérieur à la valeur souhaitée, répéter les étapes ci-dessus

5 secondes pourraient être trop longues pour la pompe, surtout si le taux d’humidité dépasse à peine le niveau requis. Le meilleur moyen de déterminer la durée à utiliser est de faire des essais, puis d’ajuster en fonction des données des capteurs, dans une boucle de rétroaction continue. Cela peut même permettre un réglage plus précis, par exemple en activant la pompe pendant 1 s pour chaque tranche de 100 au-dessus du taux d’humidité du sol requis, plutôt que pendant une durée fixe de 5 secondes.

✅ Faites quelques recherches : existe-t-il d’autres considérations liées au moment de l’arrosage ? Peut-on arroser la plante dès que l’humidité du sol est trop faible, ou y a-t-il des moments de la journée plus ou moins propices à l’arrosage ?

> 💁 Les prévisions météorologiques peuvent aussi être prises en compte lors du contrôle des systèmes d’arrosage automatisés pour les cultures en extérieur. Si de la pluie est prévue, l’arrosage peut être suspendu jusqu’à la fin de celle-ci. À ce moment-là, le sol sera peut-être suffisamment humide et n’aura pas besoin d’être arrosé, ce qui est bien plus efficace que de gaspiller de l’eau en arrosant juste avant la pluie.

## Ajouter un contrôle temporel à votre serveur de contrôle des plantes

Le code du serveur peut être modifié afin de contrôler le timing du cycle d’arrosage et d’attendre que le taux d’humidité du sol change. La logique du serveur qui contrôle le timing du relais est la suivante :

1. Message de télémétrie reçu
1. Vérifier le taux d’humidité du sol
1. S’il est correct, ne rien faire. Si la mesure est trop élevée (ce qui signifie que le sol est trop sec) alors :
    1. Envoyer une commande pour activer le relais
    1. Attendre 5 secondes
    1. Envoyer une commande pour désactiver le relais
    1. Attendre 20 secondes que le taux d’humidité du sol se stabilise

Le cycle d’arrosage, c’est-à-dire le délai entre la réception du message de télémétrie et le moment où le système est prêt à traiter à nouveau les taux d’humidité du sol, dure environ 25 secondes. Nous envoyons les taux d’humidité du sol toutes les 10 secondes. Il y a donc un chevauchement : un message peut être reçu pendant que le serveur attend que le taux d’humidité du sol se stabilise, ce qui pourrait déclencher un autre cycle d’arrosage.

Il existe deux façons de contourner ce problème :

* Modifier le code de l’appareil IoT pour qu’il n’envoie de la télémétrie qu’une fois par minute. Ainsi, le cycle d’arrosage sera terminé avant l’envoi du message suivant.
* Se désabonner de la télémétrie pendant le cycle d’arrosage

La première option n’est pas toujours une bonne solution pour les grandes exploitations agricoles. L’agriculteur peut vouloir enregistrer les taux d’humidité du sol pendant l’arrosage afin de les analyser plus tard, par exemple pour connaître les débits d’eau dans différentes zones de l’exploitation et mieux cibler l’arrosage. La deuxième option est préférable : le code ignore simplement la télémétrie lorsqu’il ne peut pas l’utiliser, mais celle-ci reste disponible pour les autres services qui pourraient s’y abonner.

> 💁 Les données IoT ne sont pas envoyées par un seul appareil à un seul service. Au contraire, plusieurs appareils peuvent envoyer des données à un courtier, et de nombreux services peuvent écouter les données provenant de ce courtier. Par exemple, un service peut écouter les données d’humidité du sol et les stocker dans une base de données pour les analyser ultérieurement. Un autre service peut également écouter ces mêmes données de télémétrie pour contrôler un système d’irrigation.

### Tâche : ajouter un contrôle temporel à votre serveur de contrôle des plantes

Mettez à jour le code de votre serveur pour activer le relais pendant 5 secondes, puis attendre 20 secondes.

1. Ouvrez le `soil-moisture-sensor-server` dossier dans VS Code s’il n’est pas déjà ouvert. Assurez-vous que l’environnement virtuel est activé.

1. Ouvrez le `app.py` fichier

1. Ajoutez le code suivant au `app.py` fichier, sous les imports existants :

    ```python
    import threading
    ```

    Cette instruction importe `threading` depuis les bibliothèques Python ; threading permet à Python d’exécuter un autre code pendant l’attente.

1. Ajoutez le code suivant avant la `handle_telemetry` fonction qui traite les messages de télémétrie reçus par le code du serveur :

    ```python
    water_time = 5
    wait_time = 20
    ```

    Ceci définit la durée pendant laquelle le relais doit fonctionner (`water_time`), ainsi que le temps d’attente avant de vérifier l’humidité du sol (`wait_time`).

1. Ajoutez le code suivant sous ce code :

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Ce code définit une fonction appelée `send_relay_command` qui envoie une commande via MQTT pour contrôler le relais. La télémétrie est créée sous forme de dictionnaire, puis convertie en chaîne JSON. La valeur transmise à `state` détermine si le relais doit être activé ou désactivé.

1. Après la fonction `send_relay_code` , ajoutez le code suivant :

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Ceci définit une fonction qui contrôle le relais en fonction du timing requis. Elle commence par se désabonner de la télémétrie afin que les messages relatifs à l’humidité du sol ne soient pas traités pendant l’arrosage. Elle envoie ensuite une commande pour activer le relais. Elle attend ensuite la `water_time` avant d’envoyer une commande pour désactiver le relais. Enfin, elle attend que le taux d’humidité du sol se stabilise pendant `wait_time` secondes. Elle se réabonne ensuite à la télémétrie.

1. Modifiez la fonction `handle_telemetry` comme suit :

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Ce code vérifie le taux d’humidité du sol. S’il est supérieur à 450, le sol doit être arrosé ; il appelle donc la fonction `control_relay` . Cette fonction s’exécute dans un thread distinct, en arrière-plan.

1. Assurez-vous que votre appareil IoT fonctionne, puis exécutez ce code. Modifiez le taux d’humidité du sol et observez ce qui arrive au relais : il devrait s’activer pendant 5 secondes, puis rester désactivé pendant au moins 20 secondes. Il ne devrait se réactiver que si le taux d’humidité du sol est insuffisant.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Pour tester ce système d’irrigation simulé, une bonne méthode consiste à utiliser de la terre sèche, puis à verser de l’eau manuellement pendant que le relais est activé, en arrêtant de verser lorsque le relais se désactive.

> 💁 Vous trouverez ce code dans le dossier [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Si vous souhaitez utiliser une pompe pour construire un véritable système d’irrigation, vous pouvez utiliser une [pompe à eau 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) avec une [alimentation USB à bornier](https://www.adafruit.com/product/3628). Assurez-vous que l’alimentation électrique de la pompe passe par le relais.

---

## 🚀 Défi

Pouvez-vous penser à d’autres appareils IoT ou électriques qui présentent un problème similaire, où les effets de l’actionneur mettent du temps à atteindre le capteur ? Vous en avez probablement quelques-uns chez vous ou à l’école.

* Quelles propriétés mesurent-ils ?
* Combien de temps faut-il pour que la propriété change après l’utilisation d’un actionneur ?
* Est-il acceptable que la propriété dépasse la valeur requise ?
* Comment peut-on la ramener à la valeur requise si nécessaire ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Révision et étude personnelle

* Pour en savoir plus sur les relais, notamment leur utilisation historique dans les centraux téléphoniques, consultez la [page Wikipédia sur les relais](https://wikipedia.org/wiki/Relay).

## Devoir

[Construire un cycle d’arrosage plus efficace](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->