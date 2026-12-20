# Класифікація зображень за допомогою класифікатора зображень на основі IoT Edge — віртуальне обладнання IoT і Raspberry Pi

У цій частині уроку ви використовуватимете класифікатор зображень, запущений на пристрої IoT Edge.

## Використання класифікатора IoT Edge

Пристрій IoT можна переналаштувати на використання класифікатора зображень IoT Edge. URL-адреса класифікатора зображень — `http://<IP address or name>/image`, замінивши `<IP address or name>` на IP-адресу або ім’я хоста комп’ютера, на якому працює IoT Edge.

Бібліотека Python для Custom Vision працює лише з моделями, розміщеними в хмарі, а не з моделями, розміщеними на IoT Edge. Це означає, що для виклику класифікатора потрібно використовувати REST API.

### Завдання — використання класифікатора IoT Edge

1. Відкрийте `fruit-quality-detector` проєкт у VS Code, якщо його ще не відкрито. Якщо ви використовуєте віртуальний пристрій IoT, переконайтеся, що віртуальне середовище активовано.

1. Відкрийте `app.py` файл і видаліть оператори імпорту з `azure.cognitiveservices.vision.customvision.prediction` і `msrest.authentication`.

1. Додайте наведений нижче оператор імпорту на початку файла:

    ```python
    import requests
    ```

1. Видаліть увесь код після збереження зображення у файл, починаючи з `image_file.write(image.read())` до кінця файла.

1. Додайте наведений нижче код у кінець файла:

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

    Замініть `<URL>` на URL-адресу вашого класифікатора.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Запустіть код, навівши камеру на фрукти, відповідний набір зображень або фрукти, видимі на вебкамері, якщо ви використовуєте віртуальне обладнання IoT. Результат буде виведено в консоль:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Цей код можна знайти в каталозі [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) або [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) каталозі.

😀 Програму класифікації якості фруктів успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->