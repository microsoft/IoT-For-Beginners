# ਆਪਣੀ ਐਪਲੀਕੇਸ਼ਨ ਦੇ ਤਰਕ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਮਾਈਗ੍ਰੇਟ ਕਰੋ

![ਇਸ ਪਾਠ ਦਾ ਸਕੈਚਨੋਟ ਝਲਕ](../../../../../translated_images/pa/lesson-9.dfe99c8e891f48e1.webp)

> ਸਕੈਚਨੋਟ ਬਣਾਇਆ [Nitya Narasimhan](https://github.com/nitya)। ਵੱਡਾ ਰੂਪ ਦੇਖਣ ਲਈ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ।


ਇਹ ਪਾਠ ਇਸ ਲੜੀ ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਪੜ੍ਹਾਇਆ ਗਿਆ ਸੀ: [ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ IoT ਪ੍ਰੋਜੈਕਟ 2 - ਡਿਜੀਟਲ ਖੇਤੀਬਾੜੀ ਲੜੀ](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ਵੱਲੋਂ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![ਸਰਵਰ-ਰਹਿਤ ਕੋਡ ਨਾਲ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼

[ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ, ਤੁਸੀਂ ਸਿੱਖਿਆ ਸੀ ਕਿ ਆਪਣੇ ਪੌਦੇ ਦੀ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਨਿਗਰਾਨੀ ਅਤੇ ਰੀਲੇਅ ਕੰਟਰੋਲ ਨੂੰ ਕਲਾਉਡ-ਆਧਾਰਿਤ IoT ਸੇਵਾ ਨਾਲ ਕਿਵੇਂ ਜੋੜਨਾ ਹੈ। ਅਗਲਾ ਕਦਮ ਰੀਲੇਅ ਦੇ ਸਮੇਂ ਨੂੰ ਕੰਟਰੋਲ ਕਰਨ ਵਾਲੇ ਸਰਵਰ ਕੋਡ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਲਿਜਾਣਾ ਹੈ। ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ ਸਰਵਰ-ਰਹਿਤ ਫੰਕਸ਼ਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਹ ਕਿਵੇਂ ਕਰਨਾ ਹੈ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹ ਵਿਸ਼ੇ ਕਵਰ ਕਰਾਂਗੇ:

* [ਸਰਵਰ-ਰਹਿਤ ਕੀ ਹੈ?](#what-is-serverless)
* [ਸਰਵਰ-ਰਹਿਤ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਓ](#create-a-serverless-application)
* [IoT Hub ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਓ](#create-an-iot-hub-event-trigger)
* [ਸਰਵਰ-ਰਹਿਤ ਕੋਡ ਤੋਂ ਸਿੱਧੀਆਂ ਵਿਧੀ ਬੇਨਤੀਆਂ ਭੇਜੋ](#send-direct-method-requests-from-serverless-code)
* [ਆਪਣਾ ਸਰਵਰ-ਰਹਿਤ ਕੋਡ ਕਲਾਉਡ ਵਿੱਚ ਤੈਨਾਤ ਕਰੋ](#deploy-your-serverless-code-to-the-cloud)

## ਸਰਵਰ-ਰਹਿਤ ਕੀ ਹੈ?

ਸਰਵਰ-ਰਹਿਤ, ਜਾਂ ਸਰਵਰ-ਰਹਿਤ ਕੰਪਿਊਟਿੰਗ, ਵਿੱਚ ਕੋਡ ਦੇ ਛੋਟੇ ਬਲਾਕ ਬਣਾਉਣੇ ਸ਼ਾਮਲ ਹਨ, ਜੋ ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਇਵੈਂਟਾਂ ਦੇ ਜਵਾਬ ਵਿੱਚ ਕਲਾਉਡ ਵਿੱਚ ਚਲਾਏ ਜਾਂਦੇ ਹਨ। ਇਵੈਂਟ ਵਾਪਰਨ 'ਤੇ ਤੁਹਾਡਾ ਕੋਡ ਚੱਲਦਾ ਹੈ ਅਤੇ ਉਸ ਨੂੰ ਇਵੈਂਟ ਬਾਰੇ ਡਾਟਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਇਹ ਇਵੈਂਟ ਕਈ ਤਰ੍ਹਾਂ ਦੀਆਂ ਚੀਜ਼ਾਂ ਤੋਂ ਹੋ ਸਕਦੇ ਹਨ, ਜਿਵੇਂ ਕਿ ਵੈੱਬ ਬੇਨਤੀਆਂ, ਕਤਾਰ ਵਿੱਚ ਪਾਏ ਗਏ ਸੁਨੇਹੇ, ਡਾਟਾਬੇਸ ਵਿੱਚ ਡਾਟੇ ਵਿੱਚ ਬਦਲਾਅ, ਜਾਂ IoT ਡਿਵਾਈਸਾਂ ਵੱਲੋਂ IoT ਸੇਵਾ ਨੂੰ ਭੇਜੇ ਸੁਨੇਹੇ।

![ਇੱਕ IoT ਸੇਵਾ ਤੋਂ ਸਰਵਰ-ਰਹਿਤ ਸੇਵਾ ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਇਵੈਂਟ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਇੱਕੋ ਸਮੇਂ ਕਈ ਫੰਕਸ਼ਨਾਂ ਰਾਹੀਂ ਸੰਸਾਧਿਤ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ](../../../../../translated_images/pa/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਡਾਟਾਬੇਸ ਟ੍ਰਿਗਰ ਵਰਤੇ ਹਨ, ਤਾਂ ਇਸ ਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ ਸਮਝ ਸਕਦੇ ਹੋ—ਜਿਵੇਂ ਇੱਕ ਕਤਾਰ ਸ਼ਾਮਲ ਕਰਨ ਵਰਗੇ ਇਵੈਂਟ ਨਾਲ ਕੋਡ ਚਾਲੂ ਹੋ ਜਾਂਦਾ ਹੈ।

![ਜਦੋਂ ਇੱਕੋ ਸਮੇਂ ਕਈ ਇਵੈਂਟ ਭੇਜੇ ਜਾਂਦੇ ਹਨ, ਤਾਂ ਸਰਵਰ-ਰਹਿਤ ਸੇਵਾ ਉਹਨਾਂ ਸਭ ਨੂੰ ਇੱਕੋ ਸਮੇਂ ਚਲਾਉਣ ਲਈ ਆਪਣੇ ਸਰੋਤ ਵਧਾ ਲੈਂਦੀ ਹੈ](../../../../../translated_images/pa/serverless-scaling.f8c769adf0413fd1.webp)

ਤੁਹਾਡਾ ਕੋਡ ਸਿਰਫ਼ ਇਵੈਂਟ ਵਾਪਰਨ 'ਤੇ ਹੀ ਚਲਦਾ ਹੈ; ਹੋਰ ਸਮਿਆਂ 'ਤੇ ਕੋਡ ਨੂੰ ਚਾਲੂ ਰੱਖਣ ਵਾਲੀ ਕੋਈ ਚੀਜ਼ ਨਹੀਂ ਹੁੰਦੀ। ਇਵੈਂਟ ਵਾਪਰਦਾ ਹੈ, ਤੁਹਾਡਾ ਕੋਡ ਲੋਡ ਹੁੰਦਾ ਹੈ ਅਤੇ ਚੱਲਦਾ ਹੈ। ਇਸ ਕਰਕੇ ਸਰਵਰ-ਰਹਿਤ ਪ੍ਰਣਾਲੀ ਬਹੁਤ ਵਧੀਆ ਢੰਗ ਨਾਲ ਸਕੇਲ ਕਰ ਸਕਦੀ ਹੈ—ਜੇ ਇੱਕੋ ਸਮੇਂ ਕਈ ਇਵੈਂਟ ਵਾਪਰਨ, ਤਾਂ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਤੁਹਾਡੇ ਫੰਕਸ਼ਨ ਨੂੰ ਉਪਲਬਧ ਸਰਵਰਾਂ 'ਤੇ ਜਿੰਨੀ ਵਾਰ ਲੋੜ ਹੋਵੇ, ਇੱਕੋ ਸਮੇਂ ਚਲਾ ਸਕਦਾ ਹੈ। ਇਸ ਦਾ ਨੁਕਸਾਨ ਇਹ ਹੈ ਕਿ ਜੇ ਤੁਹਾਨੂੰ ਇਵੈਂਟਾਂ ਵਿਚਕਾਰ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਨੀ ਹੋਵੇ, ਤਾਂ ਉਸ ਨੂੰ ਮੈਮੋਰੀ ਵਿੱਚ ਰੱਖਣ ਦੀ ਬਜਾਏ ਡਾਟਾਬੇਸ ਵਰਗੀ ਕਿਸੇ ਥਾਂ ਸੰਭਾਲਣਾ ਪਵੇਗਾ।

ਤੁਹਾਡਾ ਕੋਡ ਇੱਕ ਫੰਕਸ਼ਨ ਵਜੋਂ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਨੂੰ ਪੈਰਾਮੀਟਰ ਵਜੋਂ ਇਵੈਂਟ ਦੇ ਵੇਰਵੇ ਮਿਲਦੇ ਹਨ। ਤੁਸੀਂ ਇਹ ਸਰਵਰ-ਰਹਿਤ ਫੰਕਸ਼ਨ ਲਿਖਣ ਲਈ ਕਈ ਪ੍ਰੋਗਰਾਮਿੰਗ ਭਾਸ਼ਾਵਾਂ ਵਰਤ ਸਕਦੇ ਹੋ।

> 🎓 ਸਰਵਰ-ਰਹਿਤ ਨੂੰ Functions as a service ਵੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ (FaaS) ਕਿਉਂਕਿ ਹਰੇਕ ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਨੂੰ ਕੋਡ ਵਿੱਚ ਇੱਕ ਫੰਕਸ਼ਨ ਵਜੋਂ ਲਾਗੂ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

ਨਾਮ ਤੋਂ ਉਲਟ, ਸਰਵਰ-ਰਹਿਤ ਪ੍ਰਣਾਲੀ ਅਸਲ ਵਿੱਚ ਸਰਵਰ ਵਰਤਦੀ ਹੈ। ਇਸ ਨਾਮ ਦਾ ਕਾਰਨ ਇਹ ਹੈ ਕਿ ਇੱਕ ਡਿਵੈਲਪਰ ਵਜੋਂ ਤੁਹਾਨੂੰ ਆਪਣਾ ਕੋਡ ਚਲਾਉਣ ਲਈ ਲੋੜੀਂਦੇ ਸਰਵਰਾਂ ਦੀ ਚਿੰਤਾ ਨਹੀਂ ਹੁੰਦੀ; ਤੁਹਾਨੂੰ ਸਿਰਫ਼ ਇਹ ਪਰਵਾਹ ਹੁੰਦੀ ਹੈ ਕਿ ਇਵੈਂਟ ਦੇ ਜਵਾਬ ਵਿੱਚ ਤੁਹਾਡਾ ਕੋਡ ਚੱਲੇ। ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਕੋਲ ਸਰਵਰ-ਰਹਿਤ *ਰਨਟਾਈਮ* ਹੁੰਦਾ ਹੈ, ਜੋ ਤੁਹਾਡਾ ਕੋਡ ਚਲਾਉਣ ਲਈ ਲੋੜੀਂਦੇ ਸਰਵਰਾਂ, ਨੈੱਟਵਰਕਿੰਗ, ਸਟੋਰੇਜ, CPU, ਮੈਮੋਰੀ ਅਤੇ ਹੋਰ ਸਭ ਕੁਝ ਦੀ ਵੰਡ ਦਾ ਪ੍ਰਬੰਧ ਕਰਦਾ ਹੈ। ਇਸ ਮਾਡਲ ਵਿੱਚ ਤੁਸੀਂ ਸੇਵਾ ਲਈ ਪ੍ਰਤੀ ਸਰਵਰ ਭੁਗਤਾਨ ਨਹੀਂ ਕਰਦੇ, ਕਿਉਂਕਿ ਕੋਈ ਖਾਸ ਸਰਵਰ ਨਹੀਂ ਹੁੰਦਾ। ਇਸ ਦੀ ਬਜਾਏ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਦੇ ਚੱਲਣ ਦੇ ਸਮੇਂ ਅਤੇ ਵਰਤੀ ਗਈ ਮੈਮੋਰੀ ਦੀ ਮਾਤਰਾ ਲਈ ਭੁਗਤਾਨ ਕਰਦੇ ਹੋ।

> 💰 ਸਰਵਰ-ਰਹਿਤ ਪ੍ਰਣਾਲੀ ਕਲਾਉਡ ਵਿੱਚ ਕੋਡ ਚਲਾਉਣ ਦੇ ਸਭ ਤੋਂ ਸਸਤੇ ਤਰੀਕਿਆਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਇਹ ਲਿਖੇ ਜਾਣ ਸਮੇਂ, ਇੱਕ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਤੁਹਾਡੇ ਸਾਰੇ ਸਰਵਰ-ਰਹਿਤ ਫੰਕਸ਼ਨਾਂ ਨੂੰ ਮਹੀਨੇ ਵਿੱਚ ਕੁੱਲ 1,000,000 ਵਾਰ ਚਲਾਉਣ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ, ਉਸ ਤੋਂ ਬਾਅਦ ਹੀ ਖਰਚਾ ਲੈਂਦਾ ਹੈ, ਅਤੇ ਫਿਰ ਹਰ 1,000,000 ਵਾਰ ਚਲਾਉਣ ਲਈ ਉਹ$0.20 ਲੈਂਦਾ ਹੈ। ਜਦੋਂ ਤੁਹਾਡਾ ਕੋਡ ਨਹੀਂ ਚੱਲ ਰਿਹਾ ਹੁੰਦਾ, ਤਾਂ ਤੁਹਾਨੂੰ ਭੁਗਤਾਨ ਨਹੀਂ ਕਰਨਾ ਪੈਂਦਾ।

ਇੱਕ IoT ਡਿਵੈਲਪਰ ਵਜੋਂ, ਸਰਵਰ-ਰਹਿਤ ਮਾਡਲ ਤੁਹਾਡੇ ਲਈ ਆਦਰਸ਼ ਹੈ। ਤੁਸੀਂ ਇੱਕ ਅਜਿਹਾ ਫੰਕਸ਼ਨ ਲਿਖ ਸਕਦੇ ਹੋ ਜੋ ਤੁਹਾਡੀ ਕਲਾਉਡ-ਹੋਸਟ ਕੀਤੀ IoT ਸੇਵਾ ਨਾਲ ਜੁੜੇ ਕਿਸੇ ਵੀ IoT ਡਿਵਾਈਸ ਵੱਲੋਂ ਭੇਜੇ ਸੁਨੇਹਿਆਂ ਦੇ ਜਵਾਬ ਵਿੱਚ ਚਲਾਇਆ ਜਾਵੇ। ਤੁਹਾਡਾ ਕੋਡ ਭੇਜੇ ਗਏ ਸਾਰੇ ਸੁਨੇਹਿਆਂ ਨੂੰ ਸੰਭਾਲੇਗਾ, ਪਰ ਸਿਰਫ਼ ਲੋੜ ਪੈਣ 'ਤੇ ਹੀ ਚੱਲੇਗਾ।

✅ MQTT ਰਾਹੀਂ ਸੁਨੇਹਿਆਂ ਨੂੰ ਸੁਣਨ ਵਾਲੇ ਸਰਵਰ ਕੋਡ ਵਜੋਂ ਲਿਖੇ ਆਪਣੇ ਕੋਡ 'ਤੇ ਮੁੜ ਨਜ਼ਰ ਮਾਰੋ। ਸਰਵਰ-ਰਹਿਤ ਪ੍ਰਣਾਲੀ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਹ ਕਲਾਉਡ ਵਿੱਚ ਕਿਵੇਂ ਚੱਲ ਸਕਦਾ ਹੈ? ਤੁਹਾਡੇ ਖ਼ਿਆਲ ਵਿੱਚ ਸਰਵਰ-ਰਹਿਤ ਕੰਪਿਊਟਿੰਗ ਲਈ ਕੋਡ ਨੂੰ ਕਿਵੇਂ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ?

> 💁 ਕੋਡ ਚਲਾਉਣ ਤੋਂ ਇਲਾਵਾ, ਸਰਵਰ-ਰਹਿਤ ਮਾਡਲ ਹੋਰ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਵਿੱਚ ਵੀ ਵਰਤਿਆ ਜਾ ਰਿਹਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਕਲਾਉਡ ਵਿੱਚ ਸਰਵਰ-ਰਹਿਤ ਕੀਮਤ ਮਾਡਲ ਵਾਲੇ ਸਰਵਰ-ਰਹਿਤ ਡਾਟਾਬੇਸ ਉਪਲਬਧ ਹਨ, ਜਿੱਥੇ ਤੁਸੀਂ ਡਾਟਾਬੇਸ 'ਤੇ ਕੀਤੀ ਹਰ ਬੇਨਤੀ—ਜਿਵੇਂ ਕਿ ਕਿਊਰੀ ਜਾਂ ਇਨਸਰਟ—ਲਈ ਭੁਗਤਾਨ ਕਰਦੇ ਹੋ। ਆਮ ਤੌਰ 'ਤੇ ਕੀਮਤ ਇਸ ਗੱਲ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ ਕਿ ਬੇਨਤੀ ਪੂਰੀ ਕਰਨ ਲਈ ਕਿੰਨਾ ਕੰਮ ਕਰਨਾ ਪੈਂਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਪ੍ਰਾਇਮਰੀ ਕੀ ਨਾਲ ਇੱਕ ਕਤਾਰ ਚੁਣਨ ਦੀ ਲਾਗਤ ਕਈ ਟੇਬਲਾਂ ਨੂੰ ਜੋੜ ਕੇ ਹਜ਼ਾਰਾਂ ਨਤੀਜੇ ਵਾਪਸ ਕਰਨ ਵਾਲੀ ਗੁੰਝਲਦਾਰ ਕਾਰਵਾਈ ਨਾਲੋਂ ਘੱਟ ਹੋਵੇਗੀ।

## ਸਰਵਰ-ਰਹਿਤ ਐਪਲੀਕੇਸ਼ਨ ਬਣਾਓ

Microsoft ਦੀ ਸਰਵਰ-ਰਹਿਤ ਕੰਪਿਊਟਿੰਗ ਸੇਵਾ ਨੂੰ Azure Functions ਕਿਹਾ ਜਾਂਦਾ ਹੈ।

![Azure Functions ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-functions-logo.1cfc8e3204c9c44a.webp)

ਹੇਠਾਂ ਦਿੱਤਾ ਛੋਟਾ ਵੀਡੀਓ Azure Functions ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਦਿੰਦਾ ਹੈ

[![Azure Functions ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਵਾਲਾ ਵੀਡੀਓ](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ਵੀਡੀਓ ਦੇਖਣ ਲਈ ਉੱਪਰ ਦਿੱਤੇ ਚਿੱਤਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ

✅ ਕੁਝ ਸਮਾਂ ਕੱਢ ਕੇ Azure Functions ਬਾਰੇ ਖੋਜ ਕਰੋ ਅਤੇ ਇਸ ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਪੜ੍ਹੋ: [Microsoft Azure Functions ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions ਲਿਖਣ ਲਈ, ਤੁਸੀਂ ਆਪਣੀ ਪਸੰਦ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਇੱਕ Azure Functions ਐਪ ਨਾਲ ਸ਼ੁਰੂਆਤ ਕਰਦੇ ਹੋ। ਸ਼ੁਰੂ ਤੋਂ ਹੀ Azure Functions Python, JavaScript, TypeScript, C#, F#, Java ਅਤੇ Powershell ਨੂੰ ਸਹਾਇਤਾ ਦਿੰਦਾ ਹੈ। ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ Python ਵਿੱਚ Azure Functions ਐਪ ਕਿਵੇਂ ਲਿਖਣੀ ਹੈ।

> 💁 Azure Functions ਕਸਟਮ ਹੈਂਡਲਰਾਂ ਨੂੰ ਵੀ ਸਹਾਇਤਾ ਦਿੰਦਾ ਹੈ, ਇਸ ਲਈ ਤੁਸੀਂ HTTP ਬੇਨਤੀਆਂ ਨੂੰ ਸਹਾਇਤਾ ਦੇਣ ਵਾਲੀ ਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਵਿੱਚ ਆਪਣੇ ਫੰਕਸ਼ਨ ਲਿਖ ਸਕਦੇ ਹੋ, ਜਿਸ ਵਿੱਚ COBOL ਵਰਗੀਆਂ ਪੁਰਾਣੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵੀ ਸ਼ਾਮਲ ਹਨ।

Functions ਐਪਾਂ ਵਿੱਚ ਇੱਕ ਜਾਂ ਇੱਕ ਤੋਂ ਵੱਧ *ਟ੍ਰਿਗਰ* ਹੁੰਦੇ ਹਨ—ਇਹ ਉਹ ਫੰਕਸ਼ਨ ਹਨ ਜੋ ਇਵੈਂਟਾਂ ਦੇ ਜਵਾਬ ਵਿੱਚ ਚੱਲਦੇ ਹਨ। ਇੱਕ Functions ਐਪ ਵਿੱਚ ਕਈ ਟ੍ਰਿਗਰ ਹੋ ਸਕਦੇ ਹਨ ਅਤੇ ਉਹ ਸਾਰੇ ਸਾਂਝੀ ਸੰਰਚਨਾ ਵਰਤ ਸਕਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ਤੁਹਾਡੀ Functions ਐਪ ਦੀ ਸੰਰਚਨਾ ਫ਼ਾਈਲ ਵਿੱਚ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਦੇ ਵੇਰਵੇ ਹੋ ਸਕਦੇ ਹਨ, ਅਤੇ ਐਪ ਦੇ ਸਾਰੇ ਫੰਕਸ਼ਨ ਇਹਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਵੈਂਟਾਂ ਨਾਲ ਜੁੜ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਸੁਣ ਸਕਦੇ ਹਨ।

### ਕੰਮ - Azure Functions ਦੇ ਟੂਲਿੰਗ ਇੰਸਟਾਲ ਕਰੋ

> ਇਹ ਲਿਖੇ ਜਾਣ ਸਮੇਂ, Azure Functions ਦੇ ਕੋਡ ਟੂਲ Python ਪ੍ਰੋਜੈਕਟਾਂ ਲਈ Apple Silicon 'ਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੇ। ਇਸ ਦੀ ਬਜਾਏ ਤੁਹਾਨੂੰ Intel-ਆਧਾਰਿਤ Mac, Windows PC ਜਾਂ Linux PC ਵਰਤਣਾ ਪਵੇਗਾ।

Azure Functions ਦੀ ਇੱਕ ਸ਼ਾਨਦਾਰ ਵਿਸ਼ੇਸ਼ਤਾ ਇਹ ਹੈ ਕਿ ਤੁਸੀਂ ਉਹਨਾਂ ਨੂੰ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾ ਸਕਦੇ ਹੋ। ਕਲਾਉਡ ਵਿੱਚ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਉਹੀ ਰਨਟਾਈਮ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ 'ਤੇ ਚਲਾਇਆ ਜਾ ਸਕਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ IoT ਸੁਨੇਹਿਆਂ ਦੇ ਜਵਾਬ ਵਿੱਚ ਚੱਲਣ ਵਾਲਾ ਕੋਡ ਲਿਖ ਕੇ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾ ਸਕਦੇ ਹੋ। ਇਵੈਂਟਾਂ ਦੀ ਸੰਭਾਲ ਦੌਰਾਨ ਤੁਸੀਂ ਆਪਣੇ ਕੋਡ ਨੂੰ ਡੀਬੱਗ ਵੀ ਕਰ ਸਕਦੇ ਹੋ। ਕੋਡ ਤੋਂ ਸੰਤੁਸ਼ਟ ਹੋਣ 'ਤੇ, ਇਸ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਤੈਨਾਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

Azure Functions ਦੇ ਟੂਲਿੰਗ ਇੱਕ CLI ਵਜੋਂ ਉਪਲਬਧ ਹਨ, ਜਿਸ ਨੂੰ Azure Functions Core Tools ਕਿਹਾ ਜਾਂਦਾ ਹੈ।

1. ਇਹਨਾਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰਕੇ Azure Functions Core Tools ਇੰਸਟਾਲ ਕਰੋ: [Azure Functions Core Tools ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code ਲਈ Azure Functions ਐਕਸਟੈਂਸ਼ਨ ਇੰਸਟਾਲ ਕਰੋ। ਇਹ ਐਕਸਟੈਂਸ਼ਨ Azure Functions ਬਣਾਉਣ, ਡੀਬੱਗ ਕਰਨ ਅਤੇ ਤੈਨਾਤ ਕਰਨ ਲਈ ਸਹਾਇਤਾ ਦਿੰਦੀ ਹੈ। ਵੇਰਵਿਆਂ ਲਈ ਵੇਖੋ: [Azure Functions ਐਕਸਟੈਂਸ਼ਨ ਦਸਤਾਵੇਜ਼](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code ਵਿੱਚ ਇਹ ਐਕਸਟੈਂਸ਼ਨ ਇੰਸਟਾਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ।

ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੀ Azure Functions ਐਪ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਤੈਨਾਤ ਕਰਦੇ ਹੋ, ਤਾਂ ਐਪਲੀਕੇਸ਼ਨ ਫ਼ਾਈਲਾਂ ਅਤੇ ਲੌਗ ਫ਼ਾਈਲਾਂ ਵਰਗੀਆਂ ਚੀਜ਼ਾਂ ਸੰਭਾਲਣ ਲਈ ਥੋੜ੍ਹੀ ਜਿਹੀ ਕਲਾਉਡ ਸਟੋਰੇਜ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੀ Functions ਐਪ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਉਂਦੇ ਹੋ, ਤਾਂ ਵੀ ਤੁਹਾਨੂੰ ਕਲਾਉਡ ਸਟੋਰੇਜ ਨਾਲ ਜੁੜਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ, ਪਰ ਅਸਲ ਕਲਾਉਡ ਸਟੋਰੇਜ ਦੀ ਬਜਾਏ ਤੁਸੀਂ Azurite ਨਾਮਕ ਸਟੋਰੇਜ ਇਮੂਲੇਟਰ ਵਰਤ ਸਕਦੇ ਹੋ [Azurite](https://github.com/Azure/Azurite)। ਇਹ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚੱਲਦਾ ਹੈ, ਪਰ ਕਲਾਉਡ ਸਟੋਰੇਜ ਵਾਂਗ ਕੰਮ ਕਰਦਾ ਹੈ।

> 🎓 Azure ਵਿੱਚ, Azure Functions ਵੱਲੋਂ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਸਟੋਰੇਜ Azure Storage Account ਹੁੰਦੀ ਹੈ। ਇਹਨਾਂ ਖਾਤਿਆਂ ਵਿੱਚ ਫ਼ਾਈਲਾਂ, ਬਲੌਬ, ਟੇਬਲਾਂ ਵਿੱਚ ਡਾਟਾ ਜਾਂ ਕਤਾਰਾਂ ਵਿੱਚ ਡਾਟਾ ਸੰਭਾਲਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਤੁਸੀਂ ਇੱਕੋ ਸਟੋਰੇਜ ਖਾਤਾ ਕਈ ਐਪਾਂ ਵਿਚਕਾਰ ਸਾਂਝਾ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਵੇਂ ਕਿ Functions ਐਪ ਅਤੇ ਵੈੱਬ ਐਪ।

1. Azurite ਇੱਕ Node.js ਐਪ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ Node.js ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਲੋੜ ਪਵੇਗੀ। ਡਾਊਨਲੋਡ ਅਤੇ ਇੰਸਟਾਲੇਸ਼ਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਇੱਥੇ ਮਿਲਣਗੀਆਂ: [Node.js ਵੈੱਬਸਾਈਟ](https://nodejs.org/)। ਜੇ ਤੁਸੀਂ Mac ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਇਸ ਨੂੰ ਇੱਥੋਂ ਵੀ ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ: [Homebrew](https://formulae.brew.sh/formula/node).

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Azurite ਇੰਸਟਾਲ ਕਰੋ (`npm` ਇਹ ਇੱਕ ਟੂਲ ਹੈ ਜੋ Node.js ਇੰਸਟਾਲ ਕਰਨ ਵੇਲੇ ਇੰਸਟਾਲ ਹੁੰਦਾ ਹੈ):

    ```sh
    npm install -g azurite
    ```

1. ਨਾਮ ਦਾ ਇੱਕ ਫੋਲਡਰ ਬਣਾਓ `azurite` ਜਿਸ ਨੂੰ Azurite ਡਾਟਾ ਸੰਭਾਲਣ ਲਈ ਵਰਤੇਗਾ:

    ```sh
    mkdir azurite
    ```

1. ਇਸ ਨਵੇਂ ਫੋਲਡਰ ਦਾ ਪਤਾ ਦੇ ਕੇ Azurite ਚਲਾਓ:

    ```sh
    azurite --location azurite
    ```

    Azurite ਸਟੋਰੇਜ ਇਮੂਲੇਟਰ ਸ਼ੁਰੂ ਹੋ ਜਾਵੇਗਾ ਅਤੇ ਸਥਾਨਕ Functions ਰਨਟਾਈਮ ਨਾਲ ਜੁੜਨ ਲਈ ਤਿਆਰ ਹੋਵੇਗਾ।

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### ਕੰਮ - Azure Functions ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ

Azure Functions CLI ਦੀ ਵਰਤੋਂ ਨਵੀਂ Functions ਐਪ ਬਣਾਉਣ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

1. ਆਪਣੀ Functions ਐਪ ਲਈ ਇੱਕ ਫੋਲਡਰ ਬਣਾਓ ਅਤੇ ਉਸ ਵਿੱਚ ਜਾਓ। ਇਸ ਦਾ ਨਾਮ ਰੱਖੋ `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. ਇਸ ਫੋਲਡਰ ਦੇ ਅੰਦਰ Python ਵਰਚੁਅਲ ਐਨਵਾਇਰਨਮੈਂਟ ਬਣਾਓ:

    ```sh
    python3 -m venv .venv
    ```

1. ਵਰਚੁਅਲ ਐਨਵਾਇਰਨਮੈਂਟ ਸਰਗਰਮ ਕਰੋ:

    * Windows 'ਤੇ:
        * ਜੇ ਤੁਸੀਂ Command Prompt, ਜਾਂ Windows Terminal ਰਾਹੀਂ Command Prompt ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਚਲਾਓ:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * ਜੇ ਤੁਸੀਂ PowerShell ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਚਲਾਓ:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS ਜਾਂ Linux 'ਤੇ, ਚਲਾਓ:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ਇਹ ਕਮਾਂਡਾਂ ਉਸੇ ਥਾਂ ਤੋਂ ਚਲਾਉਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ ਜਿੱਥੋਂ ਤੁਸੀਂ ਵਰਚੁਅਲ ਐਨਵਾਇਰਨਮੈਂਟ ਬਣਾਉਣ ਵਾਲੀ ਕਮਾਂਡ ਚਲਾਈ ਸੀ। ਤੁਹਾਨੂੰ ਕਦੇ ਵੀ `.venv` ਫੋਲਡਰ ਵਿੱਚ ਜਾਣ ਦੀ ਲੋੜ ਨਹੀਂ ਪਵੇਗੀ। ਐਕਟੀਵੇਟ ਕਮਾਂਡ ਅਤੇ ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਜਾਂ ਕੋਡ ਚਲਾਉਣ ਵਾਲੀਆਂ ਹੋਰ ਕਮਾਂਡਾਂ ਹਮੇਸ਼ਾ ਉਸੇ ਫੋਲਡਰ ਤੋਂ ਚਲਾਓ ਜਿੱਥੇ ਤੁਸੀਂ ਵਰਚੁਅਲ ਐਨਵਾਇਰਨਮੈਂਟ ਬਣਾਇਆ ਸੀ।

1. ਇਸ ਫੋਲਡਰ ਵਿੱਚ Functions ਐਪ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ਇਸ ਨਾਲ ਮੌਜੂਦਾ ਫੋਲਡਰ ਵਿੱਚ ਤਿੰਨ ਫ਼ਾਈਲਾਂ ਬਣਨਗੀਆਂ:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ਇਸ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ ਉਸ ਸਟੋਰੇਜ ਖਾਤੇ ਦੀ ਸੈਟਿੰਗ ਹੈ ਜੋ Functions ਐਪ ਵਰਤੇਗੀ। ਮੂਲ ਰੂਪ ਵਿੱਚ ਇਹ ਸੈਟਿੰਗ ਖਾਲੀ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਇਸ ਨੂੰ ਸੈੱਟ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। Azurite ਸਥਾਨਕ ਸਟੋਰੇਜ ਇਮੂਲੇਟਰ ਨਾਲ ਜੁੜਨ ਲਈ, ਇਸ ਮੁੱਲ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਮੁੱਲ 'ਤੇ ਸੈੱਟ ਕਰੋ:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ਫ਼ਾਈਲ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲੋੜੀਂਦੇ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ਲੋੜੀਂਦੇ Pip ਪੈਕੇਜ ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ, ਤਾਂ ਜੋ Functions ਐਪ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਤੈਨਾਤ ਕਰਨ ਵੇਲੇ ਰਨਟਾਈਮ ਇਹ ਯਕੀਨੀ ਬਣਾ ਸਕੇ ਕਿ ਸਹੀ ਪੈਕੇਜ ਇੰਸਟਾਲ ਹੋਣ।

1. ਸਭ ਕੁਝ ਠੀਕ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ ਜਾਂ ਨਹੀਂ, ਇਹ ਜਾਂਚਣ ਲਈ ਤੁਸੀਂ Functions ਰਨਟਾਈਮ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func start
    ```

    ਤੁਸੀਂ ਰਨਟਾਈਮ ਸ਼ੁਰੂ ਹੁੰਦਾ ਦੇਖੋਗੇ ਅਤੇ ਇਹ ਦੱਸੇਗਾ ਕਿ ਉਸ ਨੂੰ ਕੋਈ ਜੌਬ ਫੰਕਸ਼ਨ ਨਹੀਂ ਮਿਲਿਆ (ਟ੍ਰਿਗਰ).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ਜੇ ਤੁਹਾਨੂੰ ਫਾਇਰਵਾਲ ਸੰਬੰਧੀ ਸੂਚਨਾ ਮਿਲੇ, ਤਾਂ ਪਹੁੰਚ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ, ਕਿਉਂਕਿ `func` ਐਪਲੀਕੇਸ਼ਨ ਨੂੰ ਤੁਹਾਡੇ ਨੈੱਟਵਰਕ ਤੋਂ ਪੜ੍ਹਨ ਅਤੇ ਉਸ ਵਿੱਚ ਲਿਖਣ ਦੇ ਯੋਗ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > ਤੁਸੀਂ ਇਹਨਾਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰ ਸਕਦੇ ਹੋ, ਬਸ਼ਰਤੇ Functions ਐਪ ਠੀਕ ਤਰ੍ਹਾਂ ਸ਼ੁਰੂ ਹੋਵੇ ਅਤੇ ਚੱਲ ਰਹੇ ਫੰਕਸ਼ਨਾਂ ਦੀ ਸੂਚੀ ਦਿਖਾਏ। ਜਿਵੇਂ ਕਿ [Microsoft Docs Q&A 'ਤੇ ਇਸ ਸਵਾਲ ਵਿੱਚ](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ਦੱਸਿਆ ਗਿਆ ਹੈ, ਇਸ ਨੂੰ ਅਣਡਿੱਠਾ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

1. ਦਬਾ ਕੇ Functions ਐਪ ਨੂੰ ਰੋਕੋ `ctrl+c`.

1. VS Code ਖੋਲ੍ਹ ਕੇ ਅਤੇ ਫਿਰ ਇਸ ਫੋਲਡਰ ਨੂੰ ਖੋਲ੍ਹ ਕੇ, ਜਾਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾ ਕੇ ਮੌਜੂਦਾ ਫੋਲਡਰ ਨੂੰ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ:

    ```sh
    code .
    ```

    VS Code ਤੁਹਾਡੇ Functions ਪ੍ਰੋਜੈਕਟ ਨੂੰ ਪਛਾਣ ਲਵੇਗਾ ਅਤੇ ਇਹ ਸੁਨੇਹਾ ਦਿਖਾਏਗਾ:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![ਸੂਚਨਾ](../../../../../translated_images/pa/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ Python ਵਰਚੁਅਲ ਐਨਵਾਇਰਮੈਂਟ VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਚੱਲ ਰਿਹਾ ਹੈ। ਲੋੜ ਪੈਣ 'ਤੇ ਇਸਨੂੰ ਬੰਦ ਕਰਕੇ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ।

## IoT Hub ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਓ

Functions ਐਪ ਤੁਹਾਡੇ ਸਰਵਰਲੈੱਸ ਕੋਡ ਦਾ ਖੋਲ ਹੈ। IoT Hub ਦੇ ਇਵੈਂਟਾਂ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ, ਤੁਸੀਂ ਇਸ ਐਪ ਵਿੱਚ ਇੱਕ IoT Hub ਟ੍ਰਿਗਰ ਜੋੜ ਸਕਦੇ ਹੋ। ਇਸ ਟ੍ਰਿਗਰ ਨੂੰ IoT Hub ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਸੁਨੇਹਿਆਂ ਦੀ ਸਟ੍ਰੀਮ ਨਾਲ ਕਨੈਕਟ ਹੋਣਾ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਜਵਾਬ ਦੇਣਾ ਲੋੜੀਂਦਾ ਹੈ। ਸੁਨੇਹਿਆਂ ਦੀ ਇਹ ਸਟ੍ਰੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ, ਤੁਹਾਡੇ ਟ੍ਰਿਗਰ ਨੂੰ IoT Hubs ਦੇ *ਇਵੈਂਟ ਹੱਬ-ਅਨੁਕੂਲ ਐਂਡਪੋਇੰਟ*.

IoT Hub, Azure Event Hubs ਨਾਮ ਦੀ ਇੱਕ ਹੋਰ Azure ਸੇਵਾ 'ਤੇ ਆਧਾਰਿਤ ਹੈ। Event Hubs ਇੱਕ ਅਜਿਹੀ ਸੇਵਾ ਹੈ ਜੋ ਤੁਹਾਨੂੰ ਸੁਨੇਹੇ ਭੇਜਣ ਅਤੇ ਪ੍ਰਾਪਤ ਕਰਨ ਦਿੰਦੀ ਹੈ। IoT Hub ਇਸ ਵਿੱਚ IoT ਡਿਵਾਈਸਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਜੋੜਦਾ ਹੈ। IoT Hub ਤੋਂ ਸੁਨੇਹੇ ਪੜ੍ਹਨ ਲਈ ਕਨੈਕਟ ਕਰਨ ਦਾ ਤਰੀਕਾ ਉਹੀ ਹੈ ਜੋ Event Hubs ਵਰਤਣ ਵੇਲੇ ਹੁੰਦਾ ਹੈ।

✅ ਖੋਜ ਕਰੋ: Event Hubs ਦੀ ਜਾਣ-ਪਛਾਣ ਪੜ੍ਹੋ [Azure Event Hubs ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)ਮੁੱਢਲੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਦੀ IoT Hub ਨਾਲ ਤੁਲਨਾ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ?

ਕਿਸੇ IoT ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ, ਇਸਨੂੰ ਇੱਕ ਗੁਪਤ ਕੁੰਜੀ ਵਰਤਣੀ ਪੈਂਦੀ ਹੈ ਜੋ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ ਕਿ ਸਿਰਫ਼ ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਡਿਵਾਈਸਾਂ ਹੀ ਕਨੈਕਟ ਹੋ ਸਕਣ। ਸੁਨੇਹੇ ਪੜ੍ਹਨ ਲਈ ਕਨੈਕਟ ਕਰਨ ਵੇਲੇ ਵੀ ਇਹੀ ਗੱਲ ਲਾਗੂ ਹੁੰਦੀ ਹੈ। ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਇੱਕ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਦੀ ਲੋੜ ਹੋਵੇਗੀ, ਜਿਸ ਵਿੱਚ IoT Hub ਦੇ ਵੇਰਵਿਆਂ ਦੇ ਨਾਲ ਇੱਕ ਗੁਪਤ ਕੁੰਜੀ ਵੀ ਹੋਵੇਗੀ।

> 💁 ਤੁਹਾਨੂੰ ਮਿਲਣ ਵਾਲੀ ਡਿਫਾਲਟ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਵਿੱਚ **iothubowner** ਅਨੁਮਤੀਆਂ ਹੁੰਦੀਆਂ ਹਨ, ਜੋ ਇਸਨੂੰ ਵਰਤਣ ਵਾਲੇ ਕਿਸੇ ਵੀ ਕੋਡ ਨੂੰ IoT Hub ਉੱਤੇ ਪੂਰੀਆਂ ਅਨੁਮਤੀਆਂ ਦਿੰਦੀਆਂ ਹਨ। ਆਦਰਸ਼ ਤੌਰ 'ਤੇ, ਤੁਹਾਨੂੰ ਲੋੜੀਂਦੇ ਸਭ ਤੋਂ ਘੱਟ ਪੱਧਰ ਦੀਆਂ ਅਨੁਮਤੀਆਂ ਨਾਲ ਕਨੈਕਟ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਬਾਰੇ ਅਗਲੇ ਪਾਠ ਵਿੱਚ ਦੱਸਿਆ ਜਾਵੇਗਾ।

ਤੁਹਾਡਾ ਟ੍ਰਿਗਰ ਕਨੈਕਟ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ, ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰਲਾ ਕੋਡ IoT Hub ਨੂੰ ਭੇਜੇ ਗਏ ਹਰ ਸੁਨੇਹੇ ਲਈ ਚਲਾਇਆ ਜਾਵੇਗਾ, ਭਾਵੇਂ ਉਹ ਕਿਸੇ ਵੀ ਡਿਵਾਈਸ ਵੱਲੋਂ ਭੇਜਿਆ ਗਿਆ ਹੋਵੇ। ਸੁਨੇਹਾ ਟ੍ਰਿਗਰ ਨੂੰ ਪੈਰਾਮੀਟਰ ਵਜੋਂ ਦਿੱਤਾ ਜਾਵੇਗਾ।

### ਕੰਮ - Event Hub-ਅਨੁਕੂਲ ਐਂਡਪੋਇੰਟ ਦੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰੋ

1. IoT Hub ਦੇ Event Hub-ਅਨੁਕੂਲ ਐਂਡਪੋਇੰਟ ਲਈ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਸਤੇ, VS Code ਟਰਮੀਨਲ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ਬਦਲੋ `<hub_name>` ਨੂੰ ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਲਈ ਵਰਤਿਆ ਸੀ।

1. VS Code ਵਿੱਚ, ਖੋਲ੍ਹੋ `local.settings.json` ਫਾਈਲ। ਇਸ ਦੇ ਅੰਦਰ `Values` ਸੈਕਸ਼ਨ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਵਾਧੂ ਵੈਲਿਊ ਸ਼ਾਮਲ ਕਰੋ:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    ਬਦਲੋ `<connection string>` ਨੂੰ ਪਿਛਲੇ ਪੜਾਅ ਦੀ ਵੈਲਿਊ ਨਾਲ। ਇਸਨੂੰ ਵੈਧ JSON ਬਣਾਉਣ ਲਈ, ਉੱਪਰਲੀ ਲਾਈਨ ਦੇ ਬਾਅਦ ਕੌਮਾ ਜੋੜਨਾ ਪਵੇਗਾ।

### ਕੰਮ - ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਓ

ਹੁਣ ਤੁਸੀਂ ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਬਣਾਉਣ ਲਈ ਤਿਆਰ ਹੋ।

1. VS Code ਟਰਮੀਨਲ ਵਿੱਚੋਂ `soil-moisture-trigger` ਫੋਲਡਰ ਦੇ ਅੰਦਰ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ ਨਵਾਂ Function ਬਣਦਾ ਹੈ, ਜਿਸਦਾ ਨਾਮ `iot-hub-trigger`ਹੈ। ਟ੍ਰਿਗਰ IoT Hub ਦੇ Event Hub-ਅਨੁਕੂਲ ਐਂਡਪੋਇੰਟ ਨਾਲ ਕਨੈਕਟ ਕਰੇਗਾ, ਇਸ ਲਈ ਤੁਸੀਂ event hub ਟ੍ਰਿਗਰ ਵਰਤ ਸਕਦੇ ਹੋ। IoT Hub ਲਈ ਕੋਈ ਖ਼ਾਸ ਟ੍ਰਿਗਰ ਨਹੀਂ ਹੈ।

ਇਸ ਨਾਲ `soil-moisture-trigger` ਫੋਲਡਰ ਦੇ ਅੰਦਰ ਇੱਕ ਫੋਲਡਰ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ `iot-hub-trigger` ਹੋਵੇਗਾ ਅਤੇ ਜਿਸ ਵਿੱਚ ਇਹ ਫੰਕਸ਼ਨ ਹੋਵੇਗਾ। ਇਸ ਫੋਲਡਰ ਦੇ ਅੰਦਰ ਹੇਠ ਲਿਖੀਆਂ ਫਾਈਲਾਂ ਹੋਣਗੀਆਂ:

* `__init__.py` - ਇਹ Python ਕੋਡ ਫਾਈਲ ਹੈ, ਜਿਸ ਵਿੱਚ ਟ੍ਰਿਗਰ ਹੁੰਦਾ ਹੈ। ਇਹ ਇਸ ਫੋਲਡਰ ਨੂੰ Python ਮੋਡੀਊਲ ਬਣਾਉਣ ਲਈ ਮਿਆਰੀ Python ਫਾਈਲ-ਨਾਮ ਰਿਵਾਜ ਵਰਤਦੀ ਹੈ।

    ਇਸ ਫਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਹੋਵੇਗਾ:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ਟ੍ਰਿਗਰ ਦਾ ਮੁੱਖ ਹਿੱਸਾ `main` ਫੰਕਸ਼ਨ ਹੈ। ਇਹੀ ਉਹ ਫੰਕਸ਼ਨ ਹੈ ਜਿਸਨੂੰ IoT Hub ਦੇ ਇਵੈਂਟਾਂ ਨਾਲ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਫੰਕਸ਼ਨ ਵਿੱਚ ਇੱਕ ਪੈਰਾਮੀਟਰ ਹੈ, ਜਿਸਦਾ ਨਾਮ `event` ਹੈ ਅਤੇ ਜਿਸ ਵਿੱਚ ਇੱਕ `EventHubEvent`ਹੁੰਦਾ ਹੈ। ਜਦੋਂ ਵੀ IoT Hub ਨੂੰ ਕੋਈ ਸੁਨੇਹਾ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ, ਇਹ ਫੰਕਸ਼ਨ ਉਸ ਸੁਨੇਹੇ ਨੂੰ `event`ਵਜੋਂ ਅਤੇ ਨਾਲ ਹੀ ਉਹ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਪਾਸ ਕਰਕੇ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ ਜੋ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਵੇਖੀਆਂ ਐਨੋਟੇਸ਼ਨਾਂ ਵਰਗੀਆਂ ਹੀ ਹੁੰਦੀਆਂ ਹਨ।

    The core of this function logs the event.

* `function.json` - ਇਸ ਵਿੱਚ ਟ੍ਰਿਗਰ ਦੀ ਸੰਰਚਨਾ ਹੁੰਦੀ ਹੈ। ਮੁੱਖ ਸੰਰਚਨਾ `bindings`ਨਾਮ ਦੇ ਸੈਕਸ਼ਨ ਵਿੱਚ ਹੁੰਦੀ ਹੈ। ਬਾਈਂਡਿੰਗ, Azure Functions ਅਤੇ ਹੋਰ Azure ਸੇਵਾਵਾਂ ਵਿਚਕਾਰ ਕਨੈਕਸ਼ਨ ਲਈ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸ਼ਬਦ ਹੈ। ਇਸ ਫੰਕਸ਼ਨ ਵਿੱਚ event hub ਲਈ ਇੱਕ ਇਨਪੁੱਟ ਬਾਈਂਡਿੰਗ ਹੈ - ਇਹ event hub ਨਾਲ ਕਨੈਕਟ ਹੋ ਕੇ ਡਾਟਾ ਪ੍ਰਾਪਤ ਕਰਦੀ ਹੈ।

    > 💁 ਤੁਸੀਂ ਆਉਟਪੁੱਟ ਬਾਈਂਡਿੰਗ ਵੀ ਰੱਖ ਸਕਦੇ ਹੋ ਤਾਂ ਜੋ ਫੰਕਸ਼ਨ ਦਾ ਆਉਟਪੁੱਟ ਕਿਸੇ ਹੋਰ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਜਾਵੇ। ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਡਾਟਾਬੇਸ ਲਈ ਆਉਟਪੁੱਟ ਬਾਈਂਡਿੰਗ ਜੋੜ ਸਕਦੇ ਹੋ ਅਤੇ ਫੰਕਸ਼ਨ ਤੋਂ IoT Hub ਇਵੈਂਟ ਵਾਪਸ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਸਨੂੰ ਆਪਣੇ ਆਪ ਡਾਟਾਬੇਸ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ।

    ✅ ਖੋਜ ਕਰੋ: ਬਾਈਂਡਿੰਗਾਂ ਬਾਰੇ ਪੜ੍ਹੋ [Azure Functions ਟ੍ਰਿਗਰ ਅਤੇ ਬਾਈਂਡਿੰਗ ਸੰਕਲਪਾਂ ਦੇ ਦਸਤਾਵੇਜ਼](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ਦ `bindings` ਸੈਕਸ਼ਨ ਵਿੱਚ ਬਾਈਂਡਿੰਗ ਦੀ ਸੰਰਚਨਾ ਸ਼ਾਮਲ ਹੈ। ਦਿਲਚਸਪੀ ਵਾਲੀਆਂ ਵੈਲਿਊਆਂ ਇਹ ਹਨ:

  * `"type": "eventHubTrigger"` - ਇਹ ਫੰਕਸ਼ਨ ਨੂੰ ਦੱਸਦਾ ਹੈ ਕਿ ਇਸਨੂੰ Event Hub ਦੇ ਇਵੈਂਟ ਸੁਣਨ ਦੀ ਲੋੜ ਹੈ
  * `"name": "events"` - ਇਹ Event Hub ਇਵੈਂਟਾਂ ਲਈ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਪੈਰਾਮੀਟਰ ਨਾਮ ਹੈ। ਇਹ Python ਕੋਡ ਵਿੱਚ `main` ਫੰਕਸ਼ਨ ਦੇ ਪੈਰਾਮੀਟਰ ਨਾਮ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।
  * `"direction": "in"` - ਇਹ ਇੱਕ ਇਨਪੁੱਟ ਬਾਈਂਡਿੰਗ ਹੈ; event hub ਤੋਂ ਡਾਟਾ ਫੰਕਸ਼ਨ ਵਿੱਚ ਆਉਂਦਾ ਹੈ
  * `"connection": ""` - ਇਹ ਉਸ ਸੈਟਿੰਗ ਦਾ ਨਾਮ ਨਿਰਧਾਰਤ ਕਰਦਾ ਹੈ ਜਿੱਥੋਂ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪੜ੍ਹਨੀ ਹੈ। ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਉਣ ਵੇਲੇ, ਇਹ ਇਸ ਸੈਟਿੰਗ ਨੂੰ `local.settings.json` ਫਾਈਲ ਤੋਂ ਪੜ੍ਹੇਗਾ।

    > 💁 ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਨੂੰ `function.json` ਫਾਈਲ ਵਿੱਚ ਸਟੋਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ; ਇਸਨੂੰ ਸੈਟਿੰਗਾਂ ਤੋਂ ਪੜ੍ਹਨਾ ਲਾਜ਼ਮੀ ਹੈ। ਇਸ ਨਾਲ ਤੁਸੀਂ ਗਲਤੀ ਨਾਲ ਆਪਣੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਨੂੰ ਸਾਹਮਣੇ ਆਉਣ ਤੋਂ ਰੋਕ ਸਕਦੇ ਹੋ।

1. ਇੱਕ [Azure Functions ਟੈਮਪਲੇਟ ਵਿੱਚ ਬੱਗ](https://github.com/Azure/azure-functions-templates/issues/1250)ਦੇ ਕਾਰਨ, `function.json` ਦੀ `cardinality` ਫੀਲਡ ਲਈ ਗਲਤ ਵੈਲਿਊ ਹੈ। ਇਸ ਫੀਲਡ ਨੂੰ `many` ਤੋਂ ਬਦਲ ਕੇ `one`:

    ```json
    "cardinality": "one",
    ```

1. ਦੀ ਵੈਲਿਊ ਅੱਪਡੇਟ ਕਰੋ `"connection"` ਵਿੱਚ `function.json` ਫਾਈਲ, ਤਾਂ ਜੋ ਇਹ ਤੁਹਾਡੇ `local.settings.json` ਫਾਈਲ ਵਿੱਚ ਜੋੜੀ ਨਵੀਂ ਵੈਲਿਊ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰੇ:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 ਯਾਦ ਰੱਖੋ - ਇਸਨੂੰ ਸੈਟਿੰਗ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ, ਅਸਲ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਇਸ ਵਿੱਚ ਨਹੀਂ ਹੋਣੀ ਚਾਹੀਦੀ।

1. ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਵਿੱਚ `eventHubName` ਵੈਲਿਊ ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ `function.json` ਫਾਈਲ ਵਿੱਚ ਇਸ ਦੀ ਵੈਲਿਊ ਖਾਲੀ ਕਰਨੀ ਲੋੜੀਂਦੀ ਹੈ। ਇਸ ਵੈਲਿਊ ਨੂੰ ਖਾਲੀ ਸਤਰ ਨਾਲ ਬਦਲੋ:

    ```json
    "eventHubName": "",
    ```

### ਕੰਮ - ਇਵੈਂਟ ਟ੍ਰਿਗਰ ਚਲਾਓ

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ IoT Hub ਇਵੈਂਟ ਮਾਨੀਟਰ ਨਹੀਂ ਚਲਾ ਰਹੇ। ਜੇ ਇਹ Functions ਐਪ ਦੇ ਨਾਲ ਇੱਕੋ ਸਮੇਂ ਚੱਲ ਰਿਹਾ ਹੋਵੇ, ਤਾਂ Functions ਐਪ ਕਨੈਕਟ ਹੋ ਕੇ ਇਵੈਂਟ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕਰ ਸਕੇਗਾ।

    > 💁 ਕਈ ਐਪਸ ਵੱਖ-ਵੱਖ *ਕੰਜ਼ਿਊਮਰ ਗਰੁੱਪਾਂ*. ਦੀ ਵਰਤੋਂ ਕਰਕੇ IoT Hub ਐਂਡਪੋਇੰਟਾਂ ਨਾਲ ਕਨੈਕਟ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਇਨ੍ਹਾਂ ਬਾਰੇ ਅਗਲੇ ਪਾਠ ਵਿੱਚ ਦੱਸਿਆ ਜਾਵੇਗਾ।

1. Functions ਐਪ ਚਲਾਉਣ ਲਈ, VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ

    ```sh
    func start
    ```

    Functions ਐਪ ਸ਼ੁਰੂ ਹੋਵੇਗੀ ਅਤੇ `iot-hub-trigger` ਫੰਕਸ਼ਨ ਲੱਭੇਗੀ। ਫਿਰ ਇਹ ਪਿਛਲੇ ਇੱਕ ਦਿਨ ਦੌਰਾਨ IoT Hub ਨੂੰ ਭੇਜੇ ਗਏ ਸਾਰੇ ਇਵੈਂਟਾਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰੇਗੀ।

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    ਫੰਕਸ਼ਨ ਦੀ ਹਰ ਕਾਲ ਨੂੰ ਆਉਟਪੁੱਟ ਵਿੱਚ ਇੱਕ `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ਬਲਾਕ ਨਾਲ ਘੇਰਿਆ ਜਾਵੇਗਾ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ ਵੇਖ ਸਕੋਗੇ ਕਿ ਫੰਕਸ਼ਨ ਦੀ ਹਰ ਕਾਲ ਵਿੱਚ ਕਿੰਨੇ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਹੋਈ।

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਚੱਲ ਰਿਹਾ ਹੈ। ਤੁਹਾਨੂੰ Functions ਐਪ ਵਿੱਚ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਨਵੇਂ ਸੁਨੇਹੇ ਦਿਖਾਈ ਦੇਣਗੇ।

1. Functions ਐਪ ਨੂੰ ਰੋਕੋ ਅਤੇ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ। ਤੁਸੀਂ ਵੇਖੋਗੇ ਕਿ ਇਹ ਪਿਛਲੇ ਸੁਨੇਹਿਆਂ ਦੀ ਮੁੜ ਪ੍ਰਕਿਰਿਆ ਨਹੀਂ ਕਰੇਗੀ; ਇਹ ਸਿਰਫ਼ ਨਵੇਂ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰੇਗੀ।

> 💁 VS Code ਤੁਹਾਡੇ Functions ਦੀ ਡੀਬੱਗਿੰਗ ਦਾ ਵੀ ਸਮਰਥਨ ਕਰਦਾ ਹੈ। ਤੁਸੀਂ ਹਰ ਕੋਡ ਲਾਈਨ ਦੀ ਸ਼ੁਰੂਆਤ ਕੋਲ ਬਾਰਡਰ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ, ਜਾਂ ਕੋਡ ਲਾਈਨ 'ਤੇ ਕਰਸਰ ਰੱਖ ਕੇ ਅਤੇ ਚੁਣ ਕੇ ਬ੍ਰੇਕਪੌਇੰਟ ਲਗਾ ਸਕਦੇ ਹੋ *ਚਲਾਓ -> ਬ੍ਰੇਕਪੌਇੰਟ ਟੌਗਲ ਕਰੋ*, ਜਾਂ ਦਬਾ ਕੇ `F9`। ਤੁਸੀਂ ਚੁਣ ਕੇ ਡੀਬੱਗਰ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹੋ *ਚਲਾਓ -> ਡੀਬੱਗਿੰਗ ਸ਼ੁਰੂ ਕਰੋ*, ਦਬਾ ਕੇ `F5`ਜਾਂ *ਚਲਾਓ ਅਤੇ ਡੀਬੱਗ ਕਰੋ* ਪੈਨ ਚੁਣ ਕੇ ਅਤੇ **ਡੀਬੱਗਿੰਗ ਸ਼ੁਰੂ ਕਰੋ** ਬਟਨ ਚੁਣ ਕੇ। ਇਸ ਤਰ੍ਹਾਂ ਤੁਸੀਂ ਪ੍ਰਕਿਰਿਆ ਅਧੀਨ ਇਵੈਂਟਾਂ ਦੇ ਵੇਰਵੇ ਵੇਖ ਸਕਦੇ ਹੋ।

#### ਸਮੱਸਿਆ-ਨਿਵਾਰਣ

* ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗਲਤੀ ਮਿਲੇ:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    ਜਾਂਚੋ ਕਿ Azurite ਚੱਲ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਸੀਂ `AzureWebJobsStorage` ਨੂੰ `local.settings.json` ਫਾਈਲ ਵਿੱਚ `UseDevelopmentStorage=true`.

* 'ਤੇ ਸੈੱਟ ਕੀਤਾ ਹੈ। ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗਲਤੀ ਮਿਲੇ:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    ਜਾਂਚੋ ਕਿ ਤੁਸੀਂ `cardinality` ਨੂੰ `function.json` ਫਾਈਲ ਵਿੱਚ `one`.

* 'ਤੇ ਸੈੱਟ ਕੀਤਾ ਹੈ। ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗਲਤੀ ਮਿਲੇ:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ਜਾਂਚੋ ਕਿ ਤੁਸੀਂ `eventHubName` ਨੂੰ `function.json` ਫਾਈਲ ਵਿੱਚ ਖਾਲੀ ਸਤਰ 'ਤੇ ਸੈੱਟ ਕੀਤਾ ਹੈ।

## ਸਰਵਰਲੈੱਸ ਕੋਡ ਤੋਂ ਸਿੱਧੀਆਂ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜੋ

ਹੁਣ ਤੱਕ ਤੁਹਾਡੀ Functions ਐਪ Event Hub-ਅਨੁਕੂਲ ਐਂਡਪੋਇੰਟ ਦੀ ਵਰਤੋਂ ਕਰਕੇ IoT Hub ਤੋਂ ਸੁਨੇਹੇ ਸੁਣ ਰਹੀ ਹੈ। ਹੁਣ ਤੁਹਾਨੂੰ IoT ਡਿਵਾਈਸ ਨੂੰ ਕਮਾਂਡਾਂ ਭੇਜਣ ਦੀ ਲੋੜ ਹੈ। ਇਹ IoT Hub ਨਾਲ ਇੱਕ ਵੱਖਰੇ ਕਨੈਕਸ਼ਨ ਰਾਹੀਂ *Registry Manager*. ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। Registry Manager ਇੱਕ ਅਜਿਹਾ ਟੂਲ ਹੈ ਜੋ ਤੁਹਾਨੂੰ IoT Hub ਨਾਲ ਰਜਿਸਟਰ ਕੀਤੇ ਡਿਵਾਈਸਾਂ ਨੂੰ ਵੇਖਣ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਕਲਾਊਡ-ਤੋਂ-ਡਿਵਾਈਸ ਸੁਨੇਹੇ ਭੇਜ ਕੇ, ਸਿੱਧੀਆਂ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜ ਕੇ ਜਾਂ ਡਿਵਾਈਸ ਟਵਿਨ ਅੱਪਡੇਟ ਕਰਕੇ ਸੰਚਾਰ ਕਰਨ ਦਿੰਦਾ ਹੈ। ਤੁਸੀਂ ਇਸਨੂੰ IoT Hub ਤੋਂ IoT ਡਿਵਾਈਸਾਂ ਰਜਿਸਟਰ ਕਰਨ, ਅੱਪਡੇਟ ਕਰਨ ਜਾਂ ਮਿਟਾਉਣ ਲਈ ਵੀ ਵਰਤ ਸਕਦੇ ਹੋ।

Registry Manager ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ ਇੱਕ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਦੀ ਲੋੜ ਹੈ।

### ਕੰਮ - Registry Manager ਦੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ, ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ਬਦਲੋ `<hub_name>` ਨੂੰ ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਲਈ ਵਰਤਿਆ ਸੀ।

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code ਵਿੱਚ, ਖੋਲ੍ਹੋ `local.settings.json` ਫਾਈਲ। ਇਸ ਦੇ ਅੰਦਰ `Values` ਸੈਕਸ਼ਨ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਵਾਧੂ ਵੈਲਿਊ ਸ਼ਾਮਲ ਕਰੋ:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    ਬਦਲੋ `<connection string>` ਨੂੰ ਪਿਛਲੇ ਪੜਾਅ ਦੀ ਵੈਲਿਊ ਨਾਲ। ਇਸਨੂੰ ਵੈਧ JSON ਬਣਾਉਣ ਲਈ, ਉੱਪਰਲੀ ਲਾਈਨ ਦੇ ਬਾਅਦ ਕੌਮਾ ਜੋੜਨਾ ਪਵੇਗਾ।

### ਕੰਮ - ਕਿਸੇ ਡਿਵਾਈਸ ਨੂੰ ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਭੇਜੋ

1. Registry Manager ਲਈ SDK ਇੱਕ Pip ਪੈਕੇਜ ਰਾਹੀਂ ਉਪਲਬਧ ਹੈ। ਇਸ ਪੈਕੇਜ ਦੀ ਨਿਰਭਰਤਾ ਜੋੜਨ ਲਈ `requirements.txt` ਫਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ ਸ਼ਾਮਲ ਕਰੋ:

    ```sh
    azure-iot-hub
    ```

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ VS Code ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਐਨਵਾਇਰਮੈਂਟ ਸਰਗਰਮ ਹੈ ਅਤੇ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    pip install -r requirements.txt
    ```

1. ਹੇਠਾਂ ਦਿੱਤੇ ਇੰਪੋਰਟ `__init__.py` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ਇਹ ਕੁਝ ਸਿਸਟਮ ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੇ ਨਾਲ Registry Manager ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਅਤੇ ਸਿੱਧੀਆਂ ਮੈਥਡ ਬੇਨਤੀਆਂ ਭੇਜਣ ਲਈ ਲੋੜੀਂਦੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਵੀ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ।

1. ਅੰਦਰਲਾ ਕੋਡ ਹਟਾਓ `main` ਮੈਥਡ ਵਿੱਚੋਂ, ਪਰ ਮੈਥਡ ਨੂੰ ਖੁਦ ਰਹਿਣ ਦਿਓ।

1. ਵਿੱਚ `main` ਮੈਥਡ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    ਇਹ ਕੋਡ ਇਵੈਂਟ ਦਾ ਬਾਡੀ ਕੱਢਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ IoT ਡਿਵਾਈਸ ਵੱਲੋਂ ਭੇਜਿਆ JSON ਸੁਨੇਹਾ ਹੁੰਦਾ ਹੈ।

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. ਇਸ ਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    ਇਹ ਕੋਡ ਸੁਨੇਹੇ ਵਿੱਚੋਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ ਅਤੇ ਵੈਲਿਊ ਦੇ ਆਧਾਰ 'ਤੇ, ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਲਈ ਇੱਕ ਹੈਲਪਰ ਕਲਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਜੋ `relay_on` ਜਾਂ `relay_off` ਸਿੱਧੀ ਮੈਥਡ ਲਈ ਹੁੰਦੀ ਹੈ। ਮੈਥਡ ਬੇਨਤੀ ਲਈ ਪੇਲੋਡ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਇਸ ਲਈ ਖਾਲੀ JSON ਦਸਤਾਵੇਜ਼ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।

1. ਇਸ ਦੇ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ਇਹ ਕੋਡ `REGISTRY_MANAGER_CONNECTION_STRING` ਨੂੰ `local.settings.json` ਫਾਈਲ ਤੋਂ ਲੋਡ ਕਰਦਾ ਹੈ। ਇਸ ਫਾਈਲ ਦੀਆਂ ਵੈਲਿਊਆਂ ਵਾਤਾਵਰਨ ਵੇਰੀਏਬਲਾਂ ਵਜੋਂ ਉਪਲਬਧ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਇਨ੍ਹਾਂ ਨੂੰ `os.environ` ਫੰਕਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੜ੍ਹਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਹ ਫੰਕਸ਼ਨ ਵਾਤਾਵਰਨ ਦੇ ਸਾਰੇ ਵੇਰੀਏਬਲਾਂ ਦੀ ਡਿਕਸ਼ਨਰੀ ਵਾਪਸ ਕਰਦਾ ਹੈ।

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. ਇਸ ਦੇ ਹੇਠਾਂ ਇਹ ਕੋਡ ਜੋੜੋ:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    ਇਹ ਕੋਡ ਰਜਿਸਟਰੀ ਮੈਨੇਜਰ ਨੂੰ ਸਿੱਧੀ ਵਿਧੀ ਦੀ ਬੇਨਤੀ ਉਸ ਡਿਵਾਈਸ ਨੂੰ ਭੇਜਣ ਲਈ ਕਹਿੰਦਾ ਹੈ ਜਿਸ ਨੇ ਟੈਲੀਮੈਟਰੀ ਭੇਜੀ ਸੀ।

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions ਐਪ ਚਲਾਓ ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਡਾਟਾ ਭੇਜ ਰਿਹਾ ਹੈ। ਤੁਸੀਂ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਹੁੰਦੀ ਅਤੇ ਸਿੱਧੀ ਵਿਧੀ ਦੀਆਂ ਬੇਨਤੀਆਂ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ ਦੇਖੋਗੇ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਸੈਂਸਰ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚ ਪਾਓ ਅਤੇ ਬਾਹਰ ਕੱਢੋ, ਤਾਂ ਜੋ ਮੁੱਲਾਂ ਨੂੰ ਬਦਲਦੇ ਅਤੇ ਰੀਲੇਅ ਨੂੰ ਚਾਲੂ ਤੇ ਬੰਦ ਹੁੰਦੇ ਦੇਖ ਸਕੋ

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [ਕੋਡ/ਫੰਕਸ਼ਨਜ਼](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ਫੋਲਡਰ ਵਿੱਚ।

## ਆਪਣੇ ਸਰਵਰਲੈੱਸ ਕੋਡ ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰੋ

ਹੁਣ ਤੁਹਾਡਾ ਕੋਡ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ, ਇਸ ਲਈ ਅਗਲਾ ਕਦਮ Functions App ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਨਾ ਹੈ।

### ਕੰਮ - ਕਲਾਉਡ ਸਰੋਤ ਬਣਾਓ

ਤੁਹਾਡੀ Functions ਐਪ ਨੂੰ Azure ਵਿੱਚ ਇੱਕ Functions App ਸਰੋਤ 'ਤੇ ਡਿਪਲੌਇ ਕਰਨ ਦੀ ਲੋੜ ਹੈ, ਜੋ ਤੁਹਾਡੇ IoT Hub ਲਈ ਬਣਾਏ Resource Group ਦੇ ਅੰਦਰ ਹੋਵੇਗਾ। ਤੁਹਾਨੂੰ Azure ਵਿੱਚ ਇੱਕ Storage Account ਵੀ ਬਣਾਉਣਾ ਪਵੇਗਾ, ਤਾਂ ਜੋ ਇਸ ਦੀ ਥਾਂ ਉਹ ਐਮੂਲੇਟ ਕੀਤਾ ਖਾਤਾ ਵਰਤਿਆ ਜਾ ਸਕੇ ਜੋ ਤੁਸੀਂ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾ ਰਹੇ ਹੋ।

1. Storage Account ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    ਇਸ ਨੂੰ ਬਦਲੋ `<storage_name>` ਆਪਣੇ Storage Account ਦੇ ਨਾਮ ਨਾਲ। ਇਹ ਨਾਮ ਪੂਰੀ ਦੁਨੀਆ ਵਿੱਚ ਵਿਲੱਖਣ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਕਿਉਂਕਿ ਇਹ ਉਸ URL ਦਾ ਹਿੱਸਾ ਹੈ ਜੋ Storage Account ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਇਸ ਨਾਮ ਵਿੱਚ ਸਿਰਫ਼ ਛੋਟੇ ਅੰਗਰੇਜ਼ੀ ਅੱਖਰ ਅਤੇ ਅੰਕ ਵਰਤੇ ਜਾ ਸਕਦੇ ਹਨ; ਕੋਈ ਹੋਰ ਅੱਖਰ ਨਹੀਂ, ਅਤੇ ਇਸ ਦੀ ਲੰਬਾਈ 24 ਅੱਖਰਾਂ ਤੱਕ ਸੀਮਿਤ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ ਦਾ ਕੋਈ ਨਾਮ ਵਰਤੋ `sms` ਅਤੇ ਅੰਤ ਵਿੱਚ ਕੋਈ ਵਿਲੱਖਣ ਪਛਾਣਕਰਤਾ ਜੋੜੋ, ਜਿਵੇਂ ਕੁਝ ਬੇਤਰਤੀਬ ਸ਼ਬਦ ਜਾਂ ਤੁਹਾਡਾ ਨਾਮ।

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    ਇਸ ਨੂੰ ਬਦਲੋ `<location>` ਉਸ ਸਥਾਨ ਨਾਲ ਜੋ ਤੁਸੀਂ ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ Resource Group ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### ਕੰਮ - ਆਪਣੀਆਂ ਐਪਲੀਕੇਸ਼ਨ ਸੈਟਿੰਗਾਂ ਅੱਪਲੋਡ ਕਰੋ

ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੀ Functions App ਵਿਕਸਿਤ ਕੀਤੀ ਸੀ, ਤਾਂ ਤੁਸੀਂ ਕੁਝ ਸੈਟਿੰਗਾਂ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ ਆਪਣੇ IoT Hub ਲਈ ਕਨੈਕਸ਼ਨ ਸਟਰਿੰਗਾਂ ਵਾਸਤੇ ਸੰਭਾਲੀਆਂ ਸਨ। ਇਨ੍ਹਾਂ ਨੂੰ Azure ਵਿੱਚ ਆਪਣੀ Function App ਦੀਆਂ Application Settings ਵਿੱਚ ਲਿਖਣਾ ਲੋੜੀਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਕੋਡ ਇਨ੍ਹਾਂ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕੇ।

> 🎓 `local.settings.json` ਫ਼ਾਈਲ ਸਿਰਫ਼ ਸਥਾਨਕ ਵਿਕਾਸ ਸੈਟਿੰਗਾਂ ਲਈ ਹੈ, ਅਤੇ ਇਨ੍ਹਾਂ ਨੂੰ GitHub ਵਰਗੇ ਸਰੋਤ ਕੋਡ ਕੰਟਰੋਲ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਕਰਨਾ ਚਾਹੀਦਾ। ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰਨ ਤੋਂ ਬਾਅਦ Application Settings ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। Application Settings ਕੁੰਜੀ/-ਮੁੱਲ ਜੋੜੇ ਹੁੰਦੇ ਹਨ, ਜੋ ਕਲਾਉਡ ਵਿੱਚ ਹੋਸਟ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਕੋਡ ਵਿੱਚ ਜਾਂ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਦੇ ਸਮੇਂ ਰਨਟਾਈਮ ਵੱਲੋਂ ਵਾਤਾਵਰਣ ਵੇਰੀਏਬਲਾਂ ਰਾਹੀਂ ਪੜ੍ਹੇ ਜਾਂਦੇ ਹਨ।

1. ਇਸ ਨੂੰ ਸੈੱਟ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ `IOT_HUB_CONNECTION_STRING` Functions App ਦੀਆਂ Application Settings ਵਿੱਚ ਸੈਟਿੰਗ:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    ਇਸ ਨੂੰ ਬਦਲੋ `<functions_app_name>` ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ Functions App ਲਈ ਵਰਤਿਆ ਸੀ।

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. ਉਪਰਲਾ ਕਦਮ ਦੁਹਰਾਓ, ਪਰ `REGISTRY_MANAGER_CONNECTION_STRING` ਦਾ ਮੁੱਲ ਆਪਣੇ `local.settings.json` ਫ਼ਾਈਲ ਦੇ ਸੰਬੰਧਿਤ ਮੁੱਲ 'ਤੇ ਸੈੱਟ ਕਰੋ।

ਜਦੋਂ ਤੁਸੀਂ ਇਹ ਕਮਾਂਡਾਂ ਚਲਾਓਗੇ, ਤਾਂ ਇਹ ਫੰਕਸ਼ਨ ਐਪ ਦੀਆਂ ਸਾਰੀਆਂ Application Settings ਦੀ ਸੂਚੀ ਵੀ ਦਿਖਾਉਣਗੀਆਂ। ਤੁਸੀਂ ਇਸ ਨਾਲ ਜਾਂਚ ਸਕਦੇ ਹੋ ਕਿ ਤੁਹਾਡੇ ਮੁੱਲ ਠੀਕ ਤਰ੍ਹਾਂ ਸੈੱਟ ਕੀਤੇ ਗਏ ਹਨ।

> 💁 ਤੁਸੀਂ ਵੇਖੋਗੇ ਕਿ ਇਸ ਲਈ ਇੱਕ ਮੁੱਲ ਪਹਿਲਾਂ ਹੀ ਸੈੱਟ ਹੈ `AzureWebJobsStorage`. ਤੁਹਾਡੀ `local.settings.json` ਫ਼ਾਈਲ ਵਿੱਚ, ਇਹ ਸਥਾਨਕ ਸਟੋਰੇਜ ਐਮੂਲੇਟਰ ਵਰਤਣ ਲਈ ਇੱਕ ਮੁੱਲ 'ਤੇ ਸੈੱਟ ਸੀ। ਜਦੋਂ ਤੁਸੀਂ Functions App ਬਣਾਈ, ਤਾਂ ਤੁਸੀਂ Storage Account ਨੂੰ ਪੈਰਾਮੀਟਰ ਵਜੋਂ ਦਿੱਤਾ ਸੀ, ਅਤੇ ਇਹ ਇਸ ਸੈਟਿੰਗ ਵਿੱਚ ਆਪਣੇ ਆਪ ਸੈੱਟ ਹੋ ਜਾਂਦਾ ਹੈ।

### ਕੰਮ - ਆਪਣੀ Functions App ਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਡਿਪਲੌਇ ਕਰੋ

ਹੁਣ ਜਦੋਂ Functions App ਤਿਆਰ ਹੈ, ਤੁਹਾਡਾ ਕੋਡ ਡਿਪਲੌਇ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

1. ਆਪਣੀ Functions App ਨੂੰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਨ ਲਈ VS Code ਟਰਮੀਨਲ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    ਇਸ ਨੂੰ ਬਦਲੋ `<functions_app_name>` ਉਸ ਨਾਮ ਨਾਲ ਜੋ ਤੁਸੀਂ ਆਪਣੀ Functions App ਲਈ ਵਰਤਿਆ ਸੀ।

ਕੋਡ ਨੂੰ ਪੈਕੇਜ ਕਰਕੇ Functions App ਵਿੱਚ ਭੇਜਿਆ ਜਾਵੇਗਾ, ਜਿੱਥੇ ਇਸ ਨੂੰ ਡਿਪਲੌਇ ਅਤੇ ਸ਼ੁਰੂ ਕੀਤਾ ਜਾਵੇਗਾ। ਕਨਸੋਲ ਵਿੱਚ ਕਾਫ਼ੀ ਸਾਰਾ ਆਉਟਪੁੱਟ ਆਵੇਗਾ, ਜਿਸ ਦੇ ਅੰਤ ਵਿੱਚ ਡਿਪਲੌਇਮੈਂਟ ਦੀ ਪੁਸ਼ਟੀ ਅਤੇ ਡਿਪਲੌਇ ਕੀਤੇ ਫੰਕਸ਼ਨਾਂ ਦੀ ਸੂਚੀ ਹੋਵੇਗੀ। ਇਸ ਮਾਮਲੇ ਵਿੱਚ ਸੂਚੀ ਵਿੱਚ ਸਿਰਫ਼ ਟ੍ਰਿਗਰ ਹੋਵੇਗਾ।

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਚੱਲ ਰਿਹਾ ਹੈ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਦਲਣ ਲਈ ਮਿੱਟੀ ਦੀ ਨਮੀ ਵਿੱਚ ਤਬਦੀਲੀ ਕਰੋ ਜਾਂ ਸੈਂਸਰ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚ ਪਾਓ ਅਤੇ ਬਾਹਰ ਕੱਢੋ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਦਲਣ ਨਾਲ ਤੁਸੀਂ ਰੀਲੇਅ ਨੂੰ ਚਾਲੂ ਅਤੇ ਬੰਦ ਹੁੰਦੇ ਦੇਖੋਗੇ।

---

## 🚀 ਚੁਣੌਤੀ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ, ਤੁਸੀਂ ਰੀਲੇਅ ਚਾਲੂ ਹੋਣ ਦੌਰਾਨ ਅਤੇ ਬੰਦ ਹੋਣ ਤੋਂ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ MQTT ਸੁਨੇਹਿਆਂ ਤੋਂ ਅਨਸਬਸਕ੍ਰਾਈਬ ਕਰਕੇ ਰੀਲੇਅ ਦੇ ਸਮੇਂ ਨੂੰ ਸੰਭਾਲਿਆ ਸੀ। ਤੁਸੀਂ ਇੱਥੇ ਇਹ ਤਰੀਕਾ ਨਹੀਂ ਵਰਤ ਸਕਦੇ - ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਟ੍ਰਿਗਰ ਤੋਂ ਅਨਸਬਸਕ੍ਰਾਈਬ ਨਹੀਂ ਕਰ ਸਕਦੇ।

ਸੋਚੋ ਕਿ ਤੁਸੀਂ ਆਪਣੀ Functions App ਵਿੱਚ ਇਸ ਨੂੰ ਸੰਭਾਲਣ ਦੇ ਹੋਰ ਕਿਹੜੇ ਤਰੀਕੇ ਵਰਤ ਸਕਦੇ ਹੋ।

## ਪਾਠ-ਉਪਰੰਤ ਕੁਇਜ਼

[ਪਾਠ-ਉਪਰੰਤ ਕੁਇਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ਸਮੀਖਿਆ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

* ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ ਬਾਰੇ ਇੱਥੇ ਪੜ੍ਹੋ: [ਵਿਕੀਪੀਡੀਆ ਦਾ ਸਰਵਰਲੈੱਸ ਕੰਪਿਊਟਿੰਗ ਪੰਨਾ](https://wikipedia.org/wiki/Serverless_computing)
* Azure ਵਿੱਚ ਸਰਵਰਲੈੱਸ ਦੀ ਵਰਤੋਂ ਬਾਰੇ ਹੋਰ ਉਦਾਹਰਨਾਂ ਸਮੇਤ ਇੱਥੇ ਪੜ੍ਹੋ: [ਆਪਣੀਆਂ IoT ਲੋੜਾਂ ਲਈ ਸਰਵਰਲੈੱਸ ਬਣੋ - Azure ਬਲੌਗ ਪੋਸਟ](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions ਬਾਰੇ ਇੱਥੇ ਹੋਰ ਜਾਣੋ: [Azure Functions YouTube ਚੈਨਲ](https://www.youtube.com/c/AzureFunctions)

## ਅਸਾਈਨਮੈਂਟ

[ਰੀਲੇਅ ਨੂੰ ਹੱਥੀਂ ਕੰਟਰੋਲ ਕਰਨਾ ਸ਼ਾਮਲ ਕਰੋ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->