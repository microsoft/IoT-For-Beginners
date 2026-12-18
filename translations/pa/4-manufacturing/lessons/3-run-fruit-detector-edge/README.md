# ਆਪਣੇ ਫਲਾਂ ਦੇ ਡਿਟੈਕਟਰ ਨੂੰ ਐਜ ਉੱਤੇ ਚਲਾਓ

![ਇਸ ਪਾਠ ਦਾ ਸਕੈਚਨੋਟ ਸੰਖੇਪ](../../../../../translated_images/pa/lesson-17.bc333c3c35ba8e42.webp)

> ਸਕੈਚਨੋਟ ਬਣਾਇਆ [Nitya Narasimhan](https://github.com/nitya). ਵੱਡਾ ਰੂਪ ਦੇਖਣ ਲਈ ਚਿੱਤਰ ਉੱਤੇ ਕਲਿੱਕ ਕਰੋ।

ਇਹ ਵੀਡੀਓ IoT ਡਿਵਾਈਸਾਂ ਉੱਤੇ ਚਿੱਤਰ ਵਰਗੀਕਰਣਾਂ ਨੂੰ ਚਲਾਉਣ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦਿੰਦੀ ਹੈ, ਜਿਸ ਵਿਸ਼ੇ ਨੂੰ ਇਸ ਪਾਠ ਵਿੱਚ ਕਵਰ ਕੀਤਾ ਗਿਆ ਹੈ।

[![Azure IoT Edge ਉੱਤੇ Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼

[ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## ਜਾਣ-ਪਛਾਣ

ਪਿਛਲੇ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਆਪਣੇ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੱਕੇ ਅਤੇ ਕੱਚੇ ਫਲਾਂ ਦੀ ਪਛਾਣ ਕੀਤੀ ਸੀ। ਇਸ ਲਈ ਤੁਹਾਡੇ IoT ਡਿਵਾਈਸ ਦੇ ਕੈਮਰੇ ਨਾਲ ਖਿੱਚਿਆ ਚਿੱਤਰ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਕਲਾਉਡ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਗਿਆ ਸੀ। ਇਨ੍ਹਾਂ ਕਾਲਾਂ ਵਿੱਚ ਸਮਾਂ ਲੱਗਦਾ ਹੈ, ਪੈਸੇ ਖਰਚ ਹੁੰਦੇ ਹਨ, ਅਤੇ ਤੁਹਾਡੇ ਵੱਲੋਂ ਵਰਤੇ ਜਾ ਰਹੇ ਚਿੱਤਰ ਡੇਟਾ ਦੀ ਕਿਸਮ ਦੇ ਆਧਾਰ ’ਤੇ, ਗੋਪਨੀਯਤਾ ਸੰਬੰਧੀ ਪ੍ਰਭਾਵ ਵੀ ਹੋ ਸਕਦੇ ਹਨ।

ਇਸ ਪਾਠ ਵਿੱਚ ਤੁਸੀਂ ਸਿੱਖੋਗੇ ਕਿ ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਦੇ (ML) ਮਾਡਲ ਐਜ ਉੱਤੇ ਕਿਵੇਂ ਚਲਾਉਣੇ ਹਨ—ਆਪਣੇ ਨੈੱਟਵਰਕ ਉੱਤੇ ਚੱਲ ਰਹੇ IoT ਡਿਵਾਈਸਾਂ ’ਤੇ, ਨਾ ਕਿ ਕਲਾਉਡ ਵਿੱਚ। ਤੁਸੀਂ ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਕਲਾਉਡ ਕੰਪਿਊਟਿੰਗ ਨਾਲੋਂ ਫ਼ਾਇਦੇ ਅਤੇ ਨੁਕਸਾਨ, ਆਪਣੇ AI ਮਾਡਲ ਨੂੰ ਐਜ ਉੱਤੇ ਕਿਵੇਂ ਤੈਨਾਤ ਕਰਨਾ ਹੈ, ਅਤੇ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਇਸ ਤੱਕ ਕਿਵੇਂ ਪਹੁੰਚਣਾ ਹੈ, ਇਹ ਸਿੱਖੋਗੇ।

ਇਸ ਪਾਠ ਵਿੱਚ ਅਸੀਂ ਇਹ ਵਿਸ਼ੇ ਸ਼ਾਮਲ ਕਰਾਂਗੇ:

* [ਐਜ ਕੰਪਿਊਟਿੰਗ](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ](#register-an-iot-edge-device)
* [IoT Edge ਡਿਵਾਈਸ ਸੈੱਟ ਅੱਪ ਕਰੋ](#set-up-an-iot-edge-device)
* [ਆਪਣਾ ਮਾਡਲ ਨਿਰਯਾਤ ਕਰੋ](#export-your-model)
* [ਆਪਣੇ ਕੰਟੇਨਰ ਨੂੰ ਤੈਨਾਤੀ ਲਈ ਤਿਆਰ ਕਰੋ](#prepare-your-container-for-deployment)
* [ਆਪਣਾ ਕੰਟੇਨਰ ਤੈਨਾਤ ਕਰੋ](#deploy-your-container)
* [ਆਪਣੇ IoT Edge ਡਿਵਾਈਸ ਦੀ ਵਰਤੋਂ ਕਰੋ](#use-your-iot-edge-device)

## ਐਜ ਕੰਪਿਊਟਿੰਗ

ਐਜ ਕੰਪਿਊਟਿੰਗ ਵਿੱਚ ਅਜਿਹੇ ਕੰਪਿਊਟਰ ਸ਼ਾਮਲ ਹੁੰਦੇ ਹਨ ਜੋ IoT ਡੇਟਾ ਨੂੰ ਉਸ ਥਾਂ ਦੇ ਜਿੰਨਾ ਸੰਭਵ ਹੋ ਸਕੇ ਨੇੜੇ ਪ੍ਰੋਸੈਸ ਕਰਦੇ ਹਨ ਜਿੱਥੇ ਡੇਟਾ ਪੈਦਾ ਹੁੰਦਾ ਹੈ। ਇਹ ਪ੍ਰੋਸੈਸਿੰਗ ਕਲਾਉਡ ਵਿੱਚ ਕਰਨ ਦੀ ਬਜਾਏ, ਇਸਨੂੰ ਕਲਾਉਡ ਦੇ ਕਿਨਾਰੇ—ਤੁਹਾਡੇ ਅੰਦਰੂਨੀ ਨੈੱਟਵਰਕ—’ਤੇ ਲਿਆਂਦਾ ਜਾਂਦਾ ਹੈ।

![ਇੱਕ ਆਰਕੀਟੈਕਚਰ ਡਾਇਗ੍ਰਾਮ ਜਿਸ ਵਿੱਚ ਕਲਾਉਡ ਵਿੱਚ ਇੰਟਰਨੈੱਟ ਸੇਵਾਵਾਂ ਅਤੇ ਸਥਾਨਕ ਨੈੱਟਵਰਕ ਉੱਤੇ IoT ਡਿਵਾਈਸਾਂ ਦਿਖਾਈਆਂ ਗਈਆਂ ਹਨ](../../../../../translated_images/pa/cloud-without-edge.b4da641f6022c95e.webp)

ਹੁਣ ਤੱਕ ਦੇ ਪਾਠਾਂ ਵਿੱਚ, ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਡੇਟਾ ਇਕੱਠਾ ਕਰਕੇ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਕਲਾਉਡ ਨੂੰ ਭੇਜਦੇ ਰਹੇ ਹਨ, ਜਿੱਥੇ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਜਾਂ AI ਮਾਡਲ ਚਲਾਏ ਜਾਂਦੇ ਹਨ।

![ਇੱਕ ਆਰਕੀਟੈਕਚਰ ਡਾਇਗ੍ਰਾਮ ਜਿਸ ਵਿੱਚ ਸਥਾਨਕ ਨੈੱਟਵਰਕ ਉੱਤੇ IoT ਡਿਵਾਈਸਾਂ ਐਜ ਡਿਵਾਈਸਾਂ ਨਾਲ ਜੁੜੀਆਂ ਹਨ, ਅਤੇ ਉਹ ਐਜ ਡਿਵਾਈਸਾਂ ਕਲਾਉਡ ਨਾਲ ਜੁੜਦੀਆਂ ਹਨ](../../../../../translated_images/pa/cloud-with-edge.1e26462c62c126fe.webp)

ਐਜ ਕੰਪਿਊਟਿੰਗ ਵਿੱਚ ਕੁਝ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਨੂੰ ਕਲਾਉਡ ਤੋਂ ਹਟਾ ਕੇ ਉਹਨਾਂ ਕੰਪਿਊਟਰਾਂ ਉੱਤੇ ਲਿਆਂਦਾ ਜਾਂਦਾ ਹੈ ਜੋ IoT ਡਿਵਾਈਸਾਂ ਵਾਲੇ ਉਸੇ ਨੈੱਟਵਰਕ ਉੱਤੇ ਚੱਲਦੇ ਹਨ, ਅਤੇ ਕਲਾਉਡ ਨਾਲ ਸਿਰਫ਼ ਲੋੜ ਪੈਣ ’ਤੇ ਹੀ ਸੰਚਾਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਫਲਾਂ ਦੇ ਪੱਕਣ ਦੀ ਜਾਂਚ ਕਰਨ ਲਈ ਐਜ ਡਿਵਾਈਸਾਂ ਉੱਤੇ AI ਮਾਡਲ ਚਲਾ ਸਕਦੇ ਹੋ ਅਤੇ ਸਿਰਫ਼ ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ ਕਲਾਉਡ ਨੂੰ ਭੇਜ ਸਕਦੇ ਹੋ, ਜਿਵੇਂ ਪੱਕੇ ਫਲਾਂ ਦੀ ਗਿਣਤੀ ਅਤੇ ਕੱਚੇ ਫਲਾਂ ਦੀ ਗਿਣਤੀ।

✅ ਸੋਚੋ ਕਿ ਤੁਸੀਂ ਹੁਣ ਤੱਕ ਕਿਹੜੀਆਂ IoT ਐਪਲੀਕੇਸ਼ਨਾਂ ਬਣਾਈਆਂ ਹਨ। ਉਹਨਾਂ ਦੇ ਕਿਹੜੇ ਹਿੱਸੇ ਐਜ ਉੱਤੇ ਲਿਆਂਦੇ ਜਾ ਸਕਦੇ ਹਨ?

### ਫ਼ਾਇਦੇ

ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਫ਼ਾਇਦੇ ਹਨ:

1. **ਗਤੀ** - ਐਜ ਕੰਪਿਊਟਿੰਗ ਸਮੇਂ-ਸੰਵੇਦਨਸ਼ੀਲ ਡੇਟਾ ਲਈ ਆਦਰਸ਼ ਹੈ, ਕਿਉਂਕਿ ਕਾਰਵਾਈਆਂ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਕਾਲਾਂ ਕਰਨ ਦੀ ਬਜਾਏ ਡਿਵਾਈਸ ਵਾਲੇ ਉਸੇ ਨੈੱਟਵਰਕ ਉੱਤੇ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇਸ ਨਾਲ ਵੱਧ ਗਤੀ ਮਿਲਦੀ ਹੈ, ਕਿਉਂਕਿ ਅੰਦਰੂਨੀ ਨੈੱਟਵਰਕ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨਾਂ ਨਾਲੋਂ ਕਾਫ਼ੀ ਤੇਜ਼ ਚੱਲ ਸਕਦੇ ਹਨ ਅਤੇ ਡੇਟਾ ਨੂੰ ਬਹੁਤ ਘੱਟ ਦੂਰੀ ਤੈਅ ਕਰਨੀ ਪੈਂਦੀ ਹੈ।

    > 💁 ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨਾਂ ਲਈ ਆਪਟੀਕਲ ਕੇਬਲਾਂ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਜਿਸ ਨਾਲ ਡੇਟਾ ਰੌਸ਼ਨੀ ਦੀ ਗਤੀ ਨਾਲ ਯਾਤਰਾ ਕਰ ਸਕਦਾ ਹੈ, ਫਿਰ ਵੀ ਡੇਟਾ ਨੂੰ ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾਵਾਂ ਤੱਕ ਪਹੁੰਚਣ ਵਿੱਚ ਸਮਾਂ ਲੱਗ ਸਕਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਸੀਂ ਯੂਰਪ ਤੋਂ ਅਮਰੀਕਾ ਵਿੱਚ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਨੂੰ ਡੇਟਾ ਭੇਜ ਰਹੇ ਹੋ, ਤਾਂ ਡੇਟਾ ਨੂੰ ਐਟਲਾਂਟਿਕ ਪਾਰ ਕਰਨ ਲਈ ਆਪਟੀਕਲ ਕੇਬਲ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 28ms ਲੱਗਦੇ ਹਨ। ਇਸ ਵਿੱਚ ਡੇਟਾ ਨੂੰ ਟ੍ਰਾਂਸਐਟਲਾਂਟਿਕ ਕੇਬਲ ਤੱਕ ਪਹੁੰਚਾਉਣ, ਬਿਜਲਈ ਸਿਗਨਲਾਂ ਨੂੰ ਰੌਸ਼ਨੀ ਦੇ ਸਿਗਨਲਾਂ ਵਿੱਚ ਬਦਲਣ ਅਤੇ ਦੂਜੇ ਪਾਸੇ ਮੁੜ ਬਦਲਣ, ਅਤੇ ਫਿਰ ਆਪਟੀਕਲ ਕੇਬਲ ਤੋਂ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾ ਤੱਕ ਪਹੁੰਚਾਉਣ ਵਿੱਚ ਲੱਗਣ ਵਾਲਾ ਸਮਾਂ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ।

    ਐਜ ਕੰਪਿਊਟਿੰਗ ਲਈ ਨੈੱਟਵਰਕ ਟ੍ਰੈਫਿਕ ਵੀ ਘੱਟ ਲੋੜੀਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਲਈ ਉਪਲਬਧ ਸੀਮਤ ਬੈਂਡਵਿਡਥ ਉੱਤੇ ਭੀੜ ਕਾਰਨ ਤੁਹਾਡੇ ਡੇਟਾ ਦੀ ਗਤੀ ਹੌਲੀ ਹੋਣ ਦਾ ਖ਼ਤਰਾ ਘਟਦਾ ਹੈ।

1. **ਦੂਰੋਂ ਪਹੁੰਚ** - ਐਜ ਕੰਪਿਊਟਿੰਗ ਉਸ ਵੇਲੇ ਕੰਮ ਕਰਦੀ ਹੈ ਜਦੋਂ ਤੁਹਾਡੇ ਕੋਲ ਸੀਮਤ ਜਾਂ ਬਿਲਕੁਲ ਵੀ ਕਨੈਕਟੀਵਿਟੀ ਨਾ ਹੋਵੇ, ਜਾਂ ਕਨੈਕਟੀਵਿਟੀ ਨੂੰ ਲਗਾਤਾਰ ਵਰਤਣਾ ਬਹੁਤ ਮਹਿੰਗਾ ਹੋਵੇ। ਉਦਾਹਰਨ ਲਈ, ਅਜਿਹੇ ਮਾਨਵੀ ਸੰਕਟ ਵਾਲੇ ਖੇਤਰਾਂ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਸਮੇਂ ਜਿੱਥੇ ਬੁਨਿਆਦੀ ਢਾਂਚਾ ਸੀਮਤ ਹੋਵੇ, ਜਾਂ ਵਿਕਾਸਸ਼ੀਲ ਦੇਸ਼ਾਂ ਵਿੱਚ।

1. **ਘੱਟ ਖ਼ਰਚੇ** - ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਡੇਟਾ ਇਕੱਠਾ ਕਰਨ, ਸਟੋਰ ਕਰਨ ਅਤੇ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ, ਨਾਲ ਹੀ ਕਾਰਵਾਈਆਂ ਸ਼ੁਰੂ ਕਰਨ ਨਾਲ ਕਲਾਉਡ ਸੇਵਾਵਾਂ ਦੀ ਵਰਤੋਂ ਘਟਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਤੁਹਾਡੀ IoT ਐਪਲੀਕੇਸ਼ਨ ਦਾ ਕੁੱਲ ਖ਼ਰਚਾ ਘਟ ਸਕਦਾ ਹੈ। ਹਾਲ ਹੀ ਵਿੱਚ ਐਜ ਕੰਪਿਊਟਿੰਗ ਲਈ ਬਣਾਏ ਗਏ ਡਿਵਾਈਸਾਂ ਦੀ ਗਿਣਤੀ ਵਧੀ ਹੈ, ਜਿਵੇਂ ਕਿ AI ਐਕਸਲੇਰੇਟਰ ਬੋਰਡ ਜਿਵੇਂ [NVIDIA ਦਾ Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), ਜੋ GPU-ਆਧਾਰਿਤ ਹਾਰਡਵੇਅਰ ਵਰਤ ਕੇ ਅਜਿਹੇ ਡਿਵਾਈਸਾਂ ਉੱਤੇ AI ਵਰਕਲੋਡ ਚਲਾ ਸਕਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਦੀ ਕੀਮਤ ਅਮਰੀਕੀ ਡਾਲਰ$100.

1. **ਗੋਪਨੀਯਤਾ ਅਤੇ ਸੁਰੱਖਿਆ** - ਐਜ ਕੰਪਿਊਟਿੰਗ ਨਾਲ, ਡੇਟਾ ਤੁਹਾਡੇ ਨੈੱਟਵਰਕ ਉੱਤੇ ਹੀ ਰਹਿੰਦਾ ਹੈ ਅਤੇ ਕਲਾਉਡ ਉੱਤੇ ਅੱਪਲੋਡ ਨਹੀਂ ਹੁੰਦਾ। ਇਹ ਅਕਸਰ ਸੰਵੇਦਨਸ਼ੀਲ ਅਤੇ ਨਿੱਜੀ ਤੌਰ ’ਤੇ ਪਛਾਣਯੋਗ ਜਾਣਕਾਰੀ ਲਈ ਤਰਜੀਹੀ ਹੁੰਦਾ ਹੈ, ਖ਼ਾਸਕਰ ਇਸ ਲਈ ਕਿ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ ਡੇਟਾ ਨੂੰ ਸਟੋਰ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਜਿਸ ਨਾਲ ਡੇਟਾ ਲੀਕ ਹੋਣ ਦਾ ਖ਼ਤਰਾ ਕਾਫ਼ੀ ਘਟ ਜਾਂਦਾ ਹੈ। ਇਸ ਦੀਆਂ ਉਦਾਹਰਨਾਂ ਵਿੱਚ ਡਾਕਟਰੀ ਡੇਟਾ ਅਤੇ ਸੁਰੱਖਿਆ ਕੈਮਰੇ ਦੀ ਫੁਟੇਜ ਸ਼ਾਮਲ ਹਨ।

1. **ਅਸੁਰੱਖਿਅਤ ਡਿਵਾਈਸਾਂ ਨੂੰ ਸੰਭਾਲਣਾ** - ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਜਾਣੀਆਂ-ਪਛਾਣੀਆਂ ਸੁਰੱਖਿਆ ਖਾਮੀਆਂ ਵਾਲੇ ਅਜਿਹੇ ਡਿਵਾਈਸ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਸਿੱਧਾ ਆਪਣੇ ਨੈੱਟਵਰਕ ਜਾਂ ਇੰਟਰਨੈੱਟ ਨਾਲ ਨਹੀਂ ਜੋੜਨਾ ਚਾਹੁੰਦੇ, ਤਾਂ ਤੁਸੀਂ ਉਹਨਾਂ ਨੂੰ ਗੇਟਵੇ IoT Edge ਡਿਵਾਈਸ ਵਾਲੇ ਵੱਖਰੇ ਨੈੱਟਵਰਕ ਨਾਲ ਜੋੜ ਸਕਦੇ ਹੋ। ਇਸ ਐਜ ਡਿਵਾਈਸ ਨੂੰ ਫਿਰ ਤੁਹਾਡੇ ਵੱਡੇ ਨੈੱਟਵਰਕ ਜਾਂ ਇੰਟਰਨੈੱਟ ਨਾਲ ਵੀ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਅਤੇ ਇਹ ਆਉਣ-ਜਾਣ ਵਾਲੇ ਡੇਟਾ ਦੇ ਪ੍ਰਵਾਹ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰ ਸਕਦਾ ਹੈ।

1. **ਅਸੰਗਤ ਡਿਵਾਈਸਾਂ ਲਈ ਸਹਾਇਤਾ** - ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਅਜਿਹੇ ਡਿਵਾਈਸ ਹਨ ਜੋ IoT Hub ਨਾਲ ਨਹੀਂ ਜੁੜ ਸਕਦੇ, ਉਦਾਹਰਨ ਲਈ ਅਜਿਹੇ ਡਿਵਾਈਸ ਜੋ ਸਿਰਫ਼ HTTP ਕਨੈਕਸ਼ਨਾਂ ਰਾਹੀਂ ਜੁੜ ਸਕਦੇ ਹਨ ਜਾਂ ਜਿਨ੍ਹਾਂ ਕੋਲ ਜੁੜਨ ਲਈ ਸਿਰਫ਼ Bluetooth ਹੈ, ਤਾਂ ਤੁਸੀਂ ਸੁਨੇਹਿਆਂ ਨੂੰ IoT Hub ਤੱਕ ਅੱਗੇ ਭੇਜਣ ਲਈ IoT Edge ਡਿਵਾਈਸ ਨੂੰ ਗੇਟਵੇ ਡਿਵਾਈਸ ਵਜੋਂ ਵਰਤ ਸਕਦੇ ਹੋ।

✅ ਕੁਝ ਖੋਜ ਕਰੋ: ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਹੋਰ ਕਿਹੜੇ ਫ਼ਾਇਦੇ ਹੋ ਸਕਦੇ ਹਨ?

### ਨੁਕਸਾਨ

ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਕੁਝ ਨੁਕਸਾਨ ਹਨ, ਜਿਨ੍ਹਾਂ ਕਰਕੇ ਕਲਾਉਡ ਇੱਕ ਤਰਜੀਹੀ ਵਿਕਲਪ ਹੋ ਸਕਦਾ ਹੈ:

1. **ਵਿਸਥਾਰ ਅਤੇ ਲਚਕਤਾ** - ਕਲਾਉਡ ਕੰਪਿਊਟਿੰਗ ਸਰਵਰਾਂ ਅਤੇ ਹੋਰ ਸਰੋਤਾਂ ਨੂੰ ਜੋੜ ਕੇ ਜਾਂ ਘਟਾ ਕੇ, ਨੈੱਟਵਰਕ ਅਤੇ ਡੇਟਾ ਦੀਆਂ ਲੋੜਾਂ ਮੁਤਾਬਕ ਅਸਲ ਸਮੇਂ ਵਿੱਚ ਢਲ ਸਕਦੀ ਹੈ। ਹੋਰ ਐਜ ਕੰਪਿਊਟਰ ਜੋੜਨ ਲਈ ਹੱਥੀਂ ਹੋਰ ਡਿਵਾਈਸ ਜੋੜਨੇ ਪੈਂਦੇ ਹਨ।

1. **ਭਰੋਸੇਯੋਗਤਾ ਅਤੇ ਲਚਕੀਲਾਪਣ** - ਕਲਾਉਡ ਕੰਪਿਊਟਿੰਗ ਵਾਧੂ ਸੁਰੱਖਿਆ ਅਤੇ ਆਫ਼ਤ ਤੋਂ ਮੁੜ-ਬਹਾਲੀ ਲਈ ਅਕਸਰ ਕਈ ਥਾਵਾਂ ਉੱਤੇ ਕਈ ਸਰਵਰ ਮੁਹੱਈਆ ਕਰਦੀ ਹੈ। ਐਜ ਉੱਤੇ ਇਹੋ ਜਿਹੀ ਵਾਧੂ ਸੁਰੱਖਿਆ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਵੱਡੇ ਨਿਵੇਸ਼ ਅਤੇ ਬਹੁਤ ਸਾਰਾ ਸੰਰਚਨਾ-ਕੰਮ ਲੋੜੀਂਦਾ ਹੈ।

1. **ਰੱਖ-ਰਖਾਅ** - ਕਲਾਉਡ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਸਿਸਟਮ ਦੀ ਰੱਖ-ਰਖਾਅ ਅਤੇ ਅੱਪਡੇਟ ਮੁਹੱਈਆ ਕਰਦੇ ਹਨ।

✅ ਕੁਝ ਖੋਜ ਕਰੋ: ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਹੋਰ ਕਿਹੜੇ ਨੁਕਸਾਨ ਹੋ ਸਕਦੇ ਹਨ?

ਨੁਕਸਾਨ ਅਸਲ ਵਿੱਚ ਕਲਾਉਡ ਵਰਤਣ ਦੇ ਫ਼ਾਇਦਿਆਂ ਦੇ ਉਲਟ ਹਨ—ਤੁਹਾਨੂੰ ਕਲਾਉਡ ਪ੍ਰਦਾਤਾਵਾਂ ਦੀ ਮੁਹਾਰਤ ਅਤੇ ਵੱਡੇ ਪੱਧਰ ਦੀਆਂ ਸਹੂਲਤਾਂ ਉੱਤੇ ਨਿਰਭਰ ਰਹਿਣ ਦੀ ਬਜਾਏ, ਇਹ ਡਿਵਾਈਸ ਖ਼ੁਦ ਬਣਾਉਣੇ ਅਤੇ ਸੰਭਾਲਣੇ ਪੈਂਦੇ ਹਨ।

ਕੁਝ ਖ਼ਤਰਿਆਂ ਦਾ ਅਸਰ ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੀ ਆਪਣੀ ਪ੍ਰਕਿਰਤੀ ਕਾਰਨ ਘੱਟ ਹੋ ਜਾਂਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਹਾਡੇ ਕੋਲ ਇੱਕ ਐਜ ਡਿਵਾਈਸ ਹੈ ਜੋ ਫੈਕਟਰੀ ਵਿੱਚ ਮਸ਼ੀਨਰੀ ਤੋਂ ਡੇਟਾ ਇਕੱਠਾ ਕਰ ਰਿਹਾ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਆਫ਼ਤ ਤੋਂ ਮੁੜ-ਬਹਾਲੀ ਦੇ ਕੁਝ ਹਾਲਾਤਾਂ ਬਾਰੇ ਸੋਚਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ। ਜੇ ਫੈਕਟਰੀ ਦੀ ਬਿਜਲੀ ਬੰਦ ਹੋ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਤੁਹਾਨੂੰ ਬੈਕਅੱਪ ਐਜ ਡਿਵਾਈਸ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ, ਕਿਉਂਕਿ ਜਿਸ ਮਸ਼ੀਨਰੀ ਤੋਂ ਐਜ ਡਿਵਾਈਸ ਡੇਟਾ ਲੈਂਦਾ ਹੈ, ਉਹ ਵੀ ਬਿਜਲੀ ਤੋਂ ਬਿਨਾਂ ਹੋਵੇਗੀ।

IoT ਸਿਸਟਮਾਂ ਲਈ, ਤੁਸੀਂ ਅਕਸਰ ਕਲਾਉਡ ਅਤੇ ਐਜ ਕੰਪਿਊਟਿੰਗ ਦਾ ਮਿਲਿਆ-ਜੁਲਿਆ ਰੂਪ ਵਰਤਣਾ ਚਾਹੋਗੇ, ਅਤੇ ਸਿਸਟਮ, ਇਸਦੇ ਗਾਹਕਾਂ ਅਤੇ ਇਸਦੀ ਦੇਖਭਾਲ ਕਰਨ ਵਾਲਿਆਂ ਦੀਆਂ ਲੋੜਾਂ ਮੁਤਾਬਕ ਹਰੇਕ ਸੇਵਾ ਦਾ ਲਾਭ ਲਵੋਗੇ।

## Azure IoT Edge

![Azure IoT Edge ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ਇੱਕ ਅਜਿਹੀ ਸੇਵਾ ਹੈ ਜੋ ਵਰਕਲੋਡਾਂ ਨੂੰ ਕਲਾਉਡ ਤੋਂ ਐਜ ਉੱਤੇ ਲਿਜਾਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦੀ ਹੈ। ਤੁਸੀਂ ਇੱਕ ਡਿਵਾਈਸ ਨੂੰ ਐਜ ਡਿਵਾਈਸ ਵਜੋਂ ਸੈੱਟ ਅੱਪ ਕਰਦੇ ਹੋ, ਅਤੇ ਕਲਾਉਡ ਤੋਂ ਉਸ ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਕੋਡ ਤੈਨਾਤ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਨਾਲ ਤੁਸੀਂ ਕਲਾਉਡ ਅਤੇ ਐਜ ਦੀਆਂ ਸਮਰੱਥਾਵਾਂ ਨੂੰ ਮਿਲਾ ਸਕਦੇ ਹੋ।

> 🎓 *ਵਰਕਲੋਡ* ਇਹ ਸ਼ਬਦ ਕਿਸੇ ਵੀ ਅਜਿਹੀ ਸੇਵਾ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ ਜੋ ਕੋਈ ਕੰਮ ਕਰਦੀ ਹੈ, ਜਿਵੇਂ AI ਮਾਡਲ, ਐਪਲੀਕੇਸ਼ਨਾਂ ਜਾਂ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ।

ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਇੱਕ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਨੂੰ ਸਿਖਲਾਈ ਦੇ ਸਕਦੇ ਹੋ, ਫਿਰ ਕਲਾਉਡ ਤੋਂ ਇਸਨੂੰ ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਤੈਨਾਤ ਕਰ ਸਕਦੇ ਹੋ। ਫਿਰ ਤੁਹਾਡਾ IoT ਡਿਵਾਈਸ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਲਈ ਉਹਨਾਂ ਨੂੰ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਭੇਜਣ ਦੀ ਬਜਾਏ ਐਜ ਡਿਵਾਈਸ ਨੂੰ ਚਿੱਤਰ ਭੇਜਦਾ ਹੈ। ਜੇ ਤੁਹਾਨੂੰ ਮਾਡਲ ਦਾ ਨਵਾਂ ਸੰਸਕਰਣ ਤੈਨਾਤ ਕਰਨਾ ਹੋਵੇ, ਤਾਂ ਤੁਸੀਂ ਇਸਨੂੰ ਕਲਾਉਡ ਵਿੱਚ ਸਿਖਲਾਈ ਦੇ ਸਕਦੇ ਹੋ ਅਤੇ IoT Edge ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਮਾਡਲ ਨੂੰ ਨਵੇਂ ਸੰਸਕਰਣ ਨਾਲ ਅੱਪਡੇਟ ਕਰ ਸਕਦੇ ਹੋ।

> 🎓 IoT Edge ਉੱਤੇ ਤੈਨਾਤ ਕੀਤੇ ਗਏ ਸੌਫਟਵੇਅਰ ਨੂੰ *ਮੋਡੀਊਲ*. ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਮੂਲ ਰੂਪ ਵਿੱਚ IoT Edge ਉਹ ਮੋਡੀਊਲ ਚਲਾਉਂਦਾ ਹੈ ਜੋ IoT Hub ਨਾਲ ਸੰਚਾਰ ਕਰਦੇ ਹਨ, ਜਿਵੇਂ ਕਿ `edgeAgent` ਅਤੇ `edgeHub` ਮੋਡੀਊਲ। ਜਦੋਂ ਤੁਸੀਂ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਤੈਨਾਤ ਕਰਦੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ ਇੱਕ ਵਾਧੂ ਮੋਡੀਊਲ ਵਜੋਂ ਤੈਨਾਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

IoT Edge, IoT Hub ਵਿੱਚ ਹੀ ਸ਼ਾਮਲ ਹੈ, ਇਸ ਲਈ ਤੁਸੀਂ ਐਜ ਡਿਵਾਈਸਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਉਸੇ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕਰ ਸਕਦੇ ਹੋ ਜਿਸ ਨਾਲ IoT ਡਿਵਾਈਸਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਸੁਰੱਖਿਆ ਦਾ ਪੱਧਰ ਵੀ ਉਹੀ ਰਹਿੰਦਾ ਹੈ।

IoT Edge ਕੋਡ ਚਲਾਉਂਦਾ ਹੈ ਜੋ *ਕੰਟੇਨਰਾਂ* ਤੋਂ ਆਉਂਦਾ ਹੈ—ਇਹ ਅਜਿਹੀਆਂ ਸਵੈ-ਸੰਪੂਰਨ ਐਪਲੀਕੇਸ਼ਨਾਂ ਹੁੰਦੀਆਂ ਹਨ ਜੋ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੀਆਂ ਬਾਕੀ ਐਪਲੀਕੇਸ਼ਨਾਂ ਤੋਂ ਅਲੱਗ ਚਲਦੀਆਂ ਹਨ। ਜਦੋਂ ਤੁਸੀਂ ਕੰਟੇਨਰ ਚਲਾਉਂਦੇ ਹੋ, ਤਾਂ ਇਹ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੇ ਅੰਦਰ ਚੱਲ ਰਹੇ ਇੱਕ ਵੱਖਰੇ ਕੰਪਿਊਟਰ ਵਾਂਗ ਕੰਮ ਕਰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਆਪਣਾ ਸੌਫਟਵੇਅਰ, ਸੇਵਾਵਾਂ ਅਤੇ ਐਪਲੀਕੇਸ਼ਨਾਂ ਚੱਲਦੀਆਂ ਹਨ। ਜ਼ਿਆਦਾਤਰ ਸਮੇਂ ਕੰਟੇਨਰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦੀ ਕਿਸੇ ਵੀ ਚੀਜ਼ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਕਰ ਸਕਦੇ, ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਫੋਲਡਰ ਵਰਗੀਆਂ ਚੀਜ਼ਾਂ ਨੂੰ ਕੰਟੇਨਰ ਨਾਲ ਸਾਂਝਾ ਕਰਨ ਦੀ ਚੋਣ ਨਾ ਕਰੋ। ਫਿਰ ਕੰਟੇਨਰ ਖੁੱਲ੍ਹੇ ਪੋਰਟ ਰਾਹੀਂ ਸੇਵਾਵਾਂ ਉਪਲਬਧ ਕਰਵਾਉਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਤੁਸੀਂ ਜੁੜ ਸਕਦੇ ਹੋ ਜਾਂ ਇਸਨੂੰ ਆਪਣੇ ਨੈੱਟਵਰਕ ਲਈ ਉਪਲਬਧ ਕਰਵਾ ਸਕਦੇ ਹੋ।

![ਇੱਕ ਵੈੱਬ ਬੇਨਤੀ ਨੂੰ ਕੰਟੇਨਰ ਵੱਲ ਮੁੜ ਭੇਜਿਆ ਗਿਆ](../../../../../translated_images/pa/container-web-browser.4ee81dd4f0d8838c.webp)

ਉਦਾਹਰਨ ਲਈ, ਤੁਸੀਂ ਇੱਕ ਕੰਟੇਨਰ ਵਿੱਚ ਵੈੱਬਸਾਈਟ ਨੂੰ ਪੋਰਟ 80 ਉੱਤੇ ਚਲਾ ਸਕਦੇ ਹੋ, ਜੋ ਮੂਲ HTTP ਪੋਰਟ ਹੈ, ਅਤੇ ਫਿਰ ਇਸਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਤੋਂ ਵੀ ਪੋਰਟ 80 ਉੱਤੇ ਉਪਲਬਧ ਕਰਵਾ ਸਕਦੇ ਹੋ।

✅ ਕੁਝ ਖੋਜ ਕਰੋ: ਕੰਟੇਨਰਾਂ ਅਤੇ Docker ਜਾਂ Moby ਵਰਗੀਆਂ ਸੇਵਾਵਾਂ ਬਾਰੇ ਪੜ੍ਹੋ।

ਤੁਸੀਂ Custom Vision ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਡਾਊਨਲੋਡ ਕਰ ਸਕਦੇ ਹੋ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਕੰਟੇਨਰਾਂ ਵਜੋਂ ਤੈਨਾਤ ਕਰ ਸਕਦੇ ਹੋ—ਜਾਂ ਤਾਂ ਸਿੱਧੇ ਡਿਵਾਈਸ ਉੱਤੇ ਚਲਾ ਕੇ ਜਾਂ IoT Edge ਰਾਹੀਂ ਤੈਨਾਤ ਕਰਕੇ। ਕੰਟੇਨਰ ਵਿੱਚ ਚੱਲਣ ਤੋਂ ਬਾਅਦ, ਉਹਨਾਂ ਤੱਕ ਕਲਾਉਡ ਸੰਸਕਰਣ ਵਾਲੇ ਉਸੇ REST API ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪਹੁੰਚਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਪਰ ਐਂਡਪੌਇੰਟ ਕੰਟੇਨਰ ਚਲਾਉਣ ਵਾਲੇ Edge ਡਿਵਾਈਸ ਵੱਲ ਦਰਸਾਉਂਦਾ ਹੈ।

## IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ

IoT Edge ਡਿਵਾਈਸ ਵਰਤਣ ਲਈ, ਇਸਨੂੰ IoT Hub ਵਿੱਚ ਰਜਿਸਟਰ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ।

### ਕੰਮ - IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ

1. ਇੱਕ IoT Hub ਬਣਾਓ `fruit-quality-detector` ਸਰੋਤ ਸਮੂਹ ਵਿੱਚ। ਇਸਨੂੰ `fruit-quality-detector`.

1. ਦੇ ਆਧਾਰ ’ਤੇ ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ ਦਿਓ। ਆਪਣੇ IoT Hub ਵਿੱਚ `fruit-quality-detector-edge` ਨਾਮ ਦਾ IoT Edge ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰੋ। ਇਸ ਲਈ ਕਮਾਂਡ, ਗੈਰ-ਐਜ ਡਿਵਾਈਸ ਰਜਿਸਟਰ ਕਰਨ ਲਈ ਵਰਤੀ ਗਈ ਕਮਾਂਡ ਵਰਗੀ ਹੈ, ਪਰ ਤੁਹਾਨੂੰ `--edge-enabled` ਫਲੈਗ ਦੇਣਾ ਪਵੇਗਾ।

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    ਦੀ ਥਾਂ `<hub_name>` ਆਪਣੇ IoT Hub ਦਾ ਨਾਮ ਲਿਖੋ।

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣੇ ਡਿਵਾਈਸ ਦੀ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਪ੍ਰਾਪਤ ਕਰੋ:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    ਦੀ ਥਾਂ `<hub_name>` ਆਪਣੇ IoT Hub ਦਾ ਨਾਮ ਲਿਖੋ।

    Take a copy of the connection string that is shown in the output.

## IoT Edge ਡਿਵਾਈਸ ਸੈੱਟ ਅੱਪ ਕਰੋ

ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੇ IoT Hub ਵਿੱਚ ਐਜ ਡਿਵਾਈਸ ਦੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਬਣਾ ਲੈਂਦੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਐਜ ਡਿਵਾਈਸ ਸੈੱਟ ਅੱਪ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - IoT Edge Runtime ਇੰਸਟਾਲ ਅਤੇ ਸ਼ੁਰੂ ਕਰੋ

**IoT Edge runtime ਸਿਰਫ਼ Linux ਕੰਟੇਨਰ ਚਲਾਉਂਦਾ ਹੈ.** ਇਸਨੂੰ Linux ਉੱਤੇ, ਜਾਂ Linux ਵਰਚੁਅਲ ਮਸ਼ੀਨਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ Windows ਉੱਤੇ ਚਲਾਇਆ ਜਾ ਸਕਦਾ ਹੈ।

* ਜੇ ਤੁਸੀਂ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਵਜੋਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਇਸ ਉੱਤੇ Linux ਦਾ ਸਮਰਥਿਤ ਸੰਸਕਰਣ ਚੱਲਦਾ ਹੈ ਅਤੇ ਇਹ IoT Edge runtime ਹੋਸਟ ਕਰ ਸਕਦਾ ਹੈ। [Microsoft docs ਉੱਤੇ ਦਿੱਤੀ Linux ਲਈ Azure IoT Edge ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਗਾਈਡ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ਦੀ ਪਾਲਣਾ ਕਰਕੇ IoT Edge ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਸੈੱਟ ਕਰੋ।

    > 💁 ਯਾਦ ਰੱਖੋ, Raspberry Pi OS Debian Linux ਦਾ ਇੱਕ ਰੂਪ ਹੈ।

* ਜੇ ਤੁਸੀਂ Raspberry Pi ਨਹੀਂ ਵਰਤ ਰਹੇ, ਪਰ ਤੁਹਾਡੇ ਕੋਲ Linux ਕੰਪਿਊਟਰ ਹੈ, ਤਾਂ ਤੁਸੀਂ IoT Edge runtime ਚਲਾ ਸਕਦੇ ਹੋ। [Microsoft docs ਉੱਤੇ ਦਿੱਤੀ Linux ਲਈ Azure IoT Edge ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਗਾਈਡ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ਦੀ ਪਾਲਣਾ ਕਰਕੇ IoT Edge ਇੰਸਟਾਲ ਕਰੋ ਅਤੇ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਸੈੱਟ ਕਰੋ।

* ਜੇ ਤੁਸੀਂ Windows ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਹੇਠਾਂ ਦਿੱਤੀ ਗਾਈਡ ਦੀ ਪਾਲਣਾ ਕਰਕੇ Linux ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਵਿੱਚ IoT Edge runtime ਇੰਸਟਾਲ ਕਰ ਸਕਦੇ ਹੋ। [Microsoft docs ਉੱਤੇ ਦਿੱਤੇ Windows ਡਿਵਾਈਸ ਲਈ ਆਪਣਾ ਪਹਿਲਾ IoT Edge ਮੋਡੀਊਲ ਤੈਨਾਤ ਕਰਨ ਵਾਲੇ ਤੁਰੰਤ ਸ਼ੁਰੂਆਤ ਭਾਗ ਵਿੱਚ IoT Edge runtime ਇੰਸਟਾਲ ਅਤੇ ਸ਼ੁਰੂ ਕਰੋ](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). ਜਦੋਂ ਤੁਸੀਂ *ਮੋਡੀਊਲ ਤੈਨਾਤ ਕਰੋ* ਭਾਗ ’ਤੇ ਪਹੁੰਚੋ, ਤਾਂ ਰੁਕ ਸਕਦੇ ਹੋ।

* ਜੇ ਤੁਸੀਂ macOS ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਇੱਕ ਵਰਚੁਅਲ ਮਸ਼ੀਨ (VM) ਬਣਾ ਸਕਦੇ ਹੋ ਜਿਸਨੂੰ ਆਪਣੇ IoT Edge ਡਿਵਾਈਸ ਵਜੋਂ ਵਰਤਿਆ ਜਾ ਸਕੇ। ਇਹ ਉਹ ਕੰਪਿਊਟਰ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਕਲਾਉਡ ਵਿੱਚ ਬਣਾ ਸਕਦੇ ਹੋ ਅਤੇ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਪਹੁੰਚ ਸਕਦੇ ਹੋ। ਤੁਸੀਂ IoT Edge ਇੰਸਟਾਲ ਕੀਤੀ Linux VM ਬਣਾ ਸਕਦੇ ਹੋ। [IoT Edge ਚਲਾਉਣ ਵਾਲੀ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਬਣਾਉਣ ਦੀ ਗਾਈਡ](vm-iotedge.md) ਇਹ ਕਿਵੇਂ ਕਰਨਾ ਹੈ, ਇਸ ਦੀਆਂ ਹਦਾਇਤਾਂ ਲਈ ਪੜ੍ਹੋ।

## ਆਪਣਾ ਮਾਡਲ ਨਿਰਯਾਤ ਕਰੋ

ਵਰਗੀਕਰਣ ਨੂੰ ਐਜ ਉੱਤੇ ਚਲਾਉਣ ਲਈ, ਇਸਨੂੰ Custom Vision ਤੋਂ ਨਿਰਯਾਤ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। Custom Vision ਦੋ ਕਿਸਮਾਂ ਦੇ ਮਾਡਲ ਬਣਾ ਸਕਦਾ ਹੈ—ਮਿਆਰੀ ਮਾਡਲ ਅਤੇ ਸੰਖੇਪ ਮਾਡਲ। ਸੰਖੇਪ ਮਾਡਲ ਮਾਡਲ ਦਾ ਆਕਾਰ ਘਟਾਉਣ ਲਈ ਕਈ ਤਰੀਕੇ ਵਰਤਦੇ ਹਨ, ਤਾਂ ਜੋ ਇਸਨੂੰ IoT ਡਿਵਾਈਸਾਂ ਉੱਤੇ ਡਾਊਨਲੋਡ ਅਤੇ ਤੈਨਾਤ ਕਰਨ ਲਈ ਕਾਫ਼ੀ ਛੋਟਾ ਬਣਾਇਆ ਜਾ ਸਕੇ।

ਜਦੋਂ ਤੁਸੀਂ ਚਿੱਤਰ ਵਰਗੀਕਰਣ ਬਣਾਇਆ ਸੀ, ਤਾਂ ਤੁਸੀਂ *Food* ਡੋਮੇਨ ਵਰਤੀ ਸੀ, ਜੋ ਖਾਣੇ ਦੇ ਚਿੱਤਰਾਂ ਉੱਤੇ ਸਿਖਲਾਈ ਲਈ ਅਨੁਕੂਲਿਤ ਮਾਡਲ ਦਾ ਸੰਸਕਰਣ ਹੈ। Custom Vision ਵਿੱਚ ਤੁਸੀਂ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਦਾ ਡੋਮੇਨ ਬਦਲ ਸਕਦੇ ਹੋ ਅਤੇ ਆਪਣੇ ਸਿਖਲਾਈ ਡੇਟਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਨਵੇਂ ਡੋਮੇਨ ਨਾਲ ਨਵੇਂ ਮਾਡਲ ਨੂੰ ਸਿਖਲਾਈ ਦੇ ਸਕਦੇ ਹੋ। Custom Vision ਵੱਲੋਂ ਸਮਰਥਿਤ ਸਾਰੇ ਡੋਮੇਨ ਮਿਆਰੀ ਅਤੇ ਸੰਖੇਪ ਦੋਵੇਂ ਰੂਪਾਂ ਵਿੱਚ ਉਪਲਬਧ ਹਨ।

### ਕੰਮ - ਆਪਣੇ ਮਾਡਲ ਨੂੰ Food (ਸੰਖੇਪ) ਡੋਮੇਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸਿਖਲਾਈ ਦਿਓ

1. Custom Vision ਪੋਰਟਲ ਖੋਲ੍ਹੋ [CustomVision.ai](https://customvision.ai) ਅਤੇ ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਸਾਈਨ ਇਨ ਨਹੀਂ ਕੀਤਾ ਹੋਇਆ, ਤਾਂ ਸਾਈਨ ਇਨ ਕਰੋ। ਫਿਰ ਆਪਣਾ `fruit-quality-detector` ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਚੁਣੋ **ਸੈਟਿੰਗਾਂ** ਬਟਨ (⚙ ਆਈਕਨ)

1. ਵਿੱਚ *ਡੋਮੇਨ* ਸੂਚੀ ਵਿੱਚੋਂ ਚੁਣੋ *Food (ਸੰਖੇਪ)*

1. ਦੇ ਅਧੀਨ *ਨਿਰਯਾਤ ਸਮਰੱਥਾਵਾਂ*, ਯਕੀਨੀ ਬਣਾਓ ਕਿ *ਮੂਲ ਪਲੇਟਫਾਰਮ (Tensorflow, CoreML, ONNX, ...)* ਚੁਣਿਆ ਹੋਇਆ ਹੈ।

1. ਸੈਟਿੰਗਾਂ ਪੰਨੇ ਦੇ ਹੇਠਾਂ **ਬਦਲਾਅ ਸੰਭਾਲੋ**.

1. ਮਾਡਲ ਨੂੰ ਮੁੜ ਸਿਖਲਾਈ ਦਿਓ **ਸਿਖਲਾਈ ਦਿਓ** ਬਟਨ 'ਤੇ ਕਲਿੱਕ ਕਰਦੇ ਹੋਏ ਚੁਣੋ *ਤੇਜ਼ ਸਿਖਲਾਈ*.

### ਕੰਮ - ਆਪਣਾ ਮਾਡਲ ਨਿਰਯਾਤ ਕਰੋ

ਮਾਡਲ ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਕੰਟੇਨਰ ਵਜੋਂ ਨਿਰਯਾਤ ਕਰਨਾ ਲੋੜੀਂਦਾ ਹੈ।

1. ਚੁਣੋ **ਕਾਰਗੁਜ਼ਾਰੀ** ਟੈਬ, ਅਤੇ ਆਪਣੀ ਸਭ ਤੋਂ ਨਵੀਂ ਦੁਹਰਾਈ ਲੱਭੋ ਜਿਸਨੂੰ compact domain ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸਿਖਲਾਈ ਦਿੱਤੀ ਗਈ ਸੀ।

1. ਚੁਣੋ **ਨਿਰਯਾਤ** ਉੱਪਰ ਦਿੱਤਾ ਬਟਨ।

1. ਚੁਣੋ **DockerFile**, ਫਿਰ ਆਪਣੇ ਐਜ ਡਿਵਾਈਸ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਸੰਸਕਰਣ ਚੁਣੋ:

    * ਜੇ ਤੁਸੀਂ IoT Edge ਨੂੰ Linux ਕੰਪਿਊਟਰ, Windows ਕੰਪਿਊਟਰ ਜਾਂ Virtual Machine 'ਤੇ ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਹ ਚੁਣੋ *Linux* ਸੰਸਕਰਣ।
    * ਜੇ ਤੁਸੀਂ Raspberry Pi 'ਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਹ ਚੁਣੋ *ARM (Raspberry Pi 3)* ਸੰਸਕਰਣ।

    > 🎓 ਕੰਟੇਨਰਾਂ ਦੇ ਪ੍ਰਬੰਧਨ ਲਈ Docker ਸਭ ਤੋਂ ਪ੍ਰਸਿੱਧ ਸਾਧਨਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ, ਅਤੇ DockerFile ਕੰਟੇਨਰ ਸਥਾਪਤ ਕਰਨ ਬਾਰੇ ਹਦਾਇਤਾਂ ਦਾ ਇੱਕ ਸਮੂਹ ਹੁੰਦੀ ਹੈ।

1. ਚੁਣੋ **ਨਿਰਯਾਤ** ਤਾਂ ਜੋ Custom Vision ਸੰਬੰਧਿਤ ਫ਼ਾਈਲਾਂ ਬਣਾਏ, ਫਿਰ **ਡਾਊਨਲੋਡ ਕਰੋ** ਉਹਨਾਂ ਨੂੰ zip ਫ਼ਾਈਲ ਵਿੱਚ ਡਾਊਨਲੋਡ ਕਰਨ ਲਈ।

1. ਫ਼ਾਈਲਾਂ ਆਪਣੇ ਕੰਪਿਊਟਰ 'ਤੇ ਸੰਭਾਲੋ, ਫਿਰ ਫੋਲਡਰ ਨੂੰ ਅਨਜ਼ਿਪ ਕਰੋ।

## ਤੈਨਾਤੀ ਲਈ ਆਪਣਾ ਕੰਟੇਨਰ ਤਿਆਰ ਕਰੋ

![ਕੰਟੇਨਰ ਬਣਾਏ ਜਾਂਦੇ ਹਨ, ਫਿਰ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਅਤੇ IoT Edge ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਤੋਂ ਐਜ ਡਿਵਾਈਸ 'ਤੇ ਤੈਨਾਤ ਕੀਤੇ ਜਾਂਦੇ ਹਨ](../../../../../translated_images/pa/container-edge-flow.c246050dd60ceefd.webp)

ਮਾਡਲ ਡਾਊਨਲੋਡ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਕੰਟੇਨਰ ਵਿੱਚ ਬਣਾਉਣਾ ਅਤੇ ਫਿਰ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕਰਨਾ ਲੋੜੀਂਦਾ ਹੈ—ਇਹ ਇੱਕ ਔਨਲਾਈਨ ਥਾਂ ਹੈ ਜਿੱਥੇ ਤੁਸੀਂ ਕੰਟੇਨਰ ਸਟੋਰ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਤੋਂ ਬਾਅਦ IoT Edge ਰਜਿਸਟਰੀ ਤੋਂ ਕੰਟੇਨਰ ਡਾਊਨਲੋਡ ਕਰਕੇ ਤੁਹਾਡੇ ਡਿਵਾਈਸ 'ਤੇ ਭੇਜ ਸਕਦਾ ਹੈ।

![Azure Container Registry ਦਾ ਲੋਗੋ](../../../../../translated_images/pa/azure-container-registry-logo.09494206991d4b29.webp)

ਇਸ ਪਾਠ ਲਈ ਤੁਸੀਂ Azure Container Registry ਵਰਤੋਗੇ। ਇਹ ਮੁਫ਼ਤ ਸੇਵਾ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਪੈਸੇ ਬਚਾਉਣ ਲਈ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ [ਆਪਣਾ ਪ੍ਰੋਜੈਕਟ ਸਾਫ਼ ਕਰੋ](../../../clean-up.md) ਕੰਮ ਪੂਰਾ ਹੋਣ ਤੋਂ ਬਾਅਦ।

> 💁 ਤੁਸੀਂ Azure Container Registry ਵਰਤਣ ਦੀ ਲਾਗਤ ਇੱਥੇ ਦੇਖ ਸਕਦੇ ਹੋ [Azure Container Registry ਕੀਮਤ ਪੰਨਾ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### ਕੰਮ - Docker ਸਥਾਪਤ ਕਰੋ

ਕਲਾਸੀਫਾਇਰ ਬਣਾਉਣ ਅਤੇ ਤੈਨਾਤ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ ਇਹ ਸਥਾਪਤ ਕਰਨ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ [Docker](https://www.docker.com/).

ਤੁਹਾਨੂੰ ਇਹ ਸਿਰਫ਼ ਉਸ ਵੇਲੇ ਕਰਨਾ ਪਵੇਗਾ ਜੇਕਰ ਤੁਸੀਂ ਆਪਣਾ ਕੰਟੇਨਰ ਉਸ ਡਿਵਾਈਸ ਤੋਂ ਵੱਖਰੇ ਡਿਵਾਈਸ 'ਤੇ ਬਣਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ ਜਿਸ 'ਤੇ ਤੁਸੀਂ IoT Edge ਸਥਾਪਤ ਕੀਤਾ ਸੀ—IoT Edge ਦੀ ਸਥਾਪਨਾ ਦੌਰਾਨ Docker ਤੁਹਾਡੇ ਲਈ ਸਥਾਪਤ ਹੋ ਜਾਂਦਾ ਹੈ।

1. ਜੇ ਤੁਸੀਂ Docker ਕੰਟੇਨਰ ਆਪਣੇ IoT Edge ਡਿਵਾਈਸ ਤੋਂ ਵੱਖਰੇ ਡਿਵਾਈਸ 'ਤੇ ਬਣਾ ਰਹੇ ਹੋ, ਤਾਂ Docker ਸਥਾਪਨਾ ਪੰਨੇ 'ਤੇ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [Docker ਸਥਾਪਨਾ ਪੰਨਾ](https://www.docker.com/products/docker-desktop) Docker Desktop ਜਾਂ Docker ਇੰਜਣ ਸਥਾਪਤ ਕਰਨ ਲਈ। ਸਥਾਪਨਾ ਤੋਂ ਬਾਅਦ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਇਹ ਚੱਲ ਰਿਹਾ ਹੈ।

### ਕੰਮ - ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਸਰੋਤ ਬਣਾਓ

1. Azure Container Registry ਸਰੋਤ ਬਣਾਉਣ ਲਈ ਆਪਣੇ ਟਰਮੀਨਲ ਜਾਂ ਕਮਾਂਡ ਪ੍ਰੌਂਪਟ ਤੋਂ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<Container registry name>` ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਸਿਰਫ਼ ਅੱਖਰਾਂ ਅਤੇ ਅੰਕਾਂ ਵਾਲਾ ਵਿਲੱਖਣ ਨਾਮ ਵਰਤੋ। ਇਸਨੂੰ `fruitqualitydetector`ਦੇ ਆਧਾਰ 'ਤੇ ਰੱਖੋ। ਇਹ ਨਾਮ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਤੱਕ ਪਹੁੰਚਣ ਵਾਲੇ URL ਦਾ ਹਿੱਸਾ ਬਣਦਾ ਹੈ, ਇਸ ਲਈ ਇਹ ਵਿਸ਼ਵ ਪੱਧਰ 'ਤੇ ਵਿਲੱਖਣ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।

1. ਇਹ ਕਮਾਂਡ ਵਰਤ ਕੇ Azure Container Registry ਵਿੱਚ ਲੌਗ ਇਨ ਕਰੋ:

    ```sh
    az acr login --name <Container registry name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<Container registry name>` ਉਹ ਨਾਮ ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

1. ਪਾਸਵਰਡ ਬਣਾਉਣ ਲਈ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਨੂੰ ਐਡਮਿਨ ਮੋਡ ਵਿੱਚ ਸੈੱਟ ਕਰੋ। ਇਸ ਲਈ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<Container registry name>` ਉਹ ਨਾਮ ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

1. ਇਹ ਕਮਾਂਡ ਵਰਤ ਕੇ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਪਾਸਵਰਡ ਬਣਾਓ:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<Container registry name>` ਉਹ ਨਾਮ ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

    Take a copy of the value of `PASSWORD`, as you will need this later.

### ਕੰਮ - ਆਪਣਾ ਕੰਟੇਨਰ ਬਣਾਓ

ਤੁਸੀਂ Custom Vision ਤੋਂ ਜੋ ਡਾਊਨਲੋਡ ਕੀਤਾ ਸੀ, ਉਹ ਇੱਕ DockerFile ਸੀ ਜਿਸ ਵਿੱਚ ਕੰਟੇਨਰ ਬਣਾਉਣ ਦੀਆਂ ਹਦਾਇਤਾਂ ਅਤੇ ਐਪਲੀਕੇਸ਼ਨ ਕੋਡ ਸੀ। ਇਹ ਕੋਡ ਕੰਟੇਨਰ ਦੇ ਅੰਦਰ ਚੱਲ ਕੇ ਤੁਹਾਡੇ ਕਸਟਮ ਵਿਜ਼ਨ ਮਾਡਲ ਨੂੰ ਹੋਸਟ ਕਰੇਗਾ ਅਤੇ ਇਸਨੂੰ ਕਾਲ ਕਰਨ ਲਈ REST API ਵੀ ਦੇਵੇਗਾ। ਤੁਸੀਂ Docker ਦੀ ਵਰਤੋਂ ਕਰਕੇ DockerFile ਤੋਂ ਟੈਗ ਕੀਤਾ ਕੰਟੇਨਰ ਬਣਾ ਸਕਦੇ ਹੋ, ਫਿਰ ਇਸਨੂੰ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਪੁਸ਼ ਕਰ ਸਕਦੇ ਹੋ।

> 🎓 ਕੰਟੇਨਰਾਂ ਨੂੰ ਇੱਕ ਟੈਗ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਜੋ ਉਹਨਾਂ ਦਾ ਨਾਮ ਅਤੇ ਸੰਸਕਰਣ ਦਰਸਾਉਂਦਾ ਹੈ। ਜਦੋਂ ਤੁਹਾਨੂੰ ਕੰਟੇਨਰ ਅੱਪਡੇਟ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇ, ਤਾਂ ਤੁਸੀਂ ਉਸਨੂੰ ਉਹੀ ਟੈਗ ਪਰ ਨਵੇਂ ਸੰਸਕਰਣ ਨਾਲ ਬਣਾ ਸਕਦੇ ਹੋ।

1. ਆਪਣਾ ਟਰਮੀਨਲ ਜਾਂ ਕਮਾਂਡ ਪ੍ਰੌਂਪਟ ਖੋਲ੍ਹੋ ਅਤੇ Custom Vision ਤੋਂ ਡਾਊਨਲੋਡ ਕੀਤੇ ਅਨਜ਼ਿਪ ਕੀਤੇ ਮਾਡਲ ਵਾਲੇ ਫੋਲਡਰ 'ਤੇ ਜਾਓ।

1. ਇਮੇਜ ਬਣਾਉਣ ਅਤੇ ਟੈਗ ਕਰਨ ਲਈ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    ਇਸ ਦੀ ਥਾਂ `<platform>` ਉਹ ਪਲੇਟਫਾਰਮ ਦਿਓ ਜਿਸ 'ਤੇ ਇਹ ਕੰਟੇਨਰ ਚੱਲੇਗਾ। ਜੇ ਤੁਸੀਂ Raspberry Pi 'ਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਸਨੂੰ `linux/armhf`'ਤੇ ਸੈੱਟ ਕਰੋ, ਨਹੀਂ ਤਾਂ ਇਸਨੂੰ `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### ਕੰਮ - ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਕੰਟੇਨਰ ਪੁਸ਼ ਕਰੋ

1. ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਵਿੱਚ ਕੰਟੇਨਰ ਪੁਸ਼ ਕਰਨ ਲਈ ਇਹ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    ਇਸ ਦੀ ਥਾਂ `<Container registry name>` ਉਹ ਨਾਮ ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. ਪੁਸ਼ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਲਈ, ਇਹ ਕਮਾਂਡ ਵਰਤ ਕੇ ਆਪਣੀ ਰਜਿਸਟਰੀ ਵਿੱਚ ਕੰਟੇਨਰਾਂ ਦੀ ਸੂਚੀ ਵੇਖੋ:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    ਇਸ ਦੀ ਥਾਂ `<Container registry name>` ਉਹ ਨਾਮ ਵਰਤੋ ਜੋ ਤੁਸੀਂ ਆਪਣੀ ਕੰਟੇਨਰ ਰਜਿਸਟਰੀ ਲਈ ਵਰਤਿਆ ਸੀ।

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    ਨਤੀਜੇ ਵਿੱਚ ਤੁਹਾਡਾ ਕਲਾਸੀਫਾਇਰ ਸੂਚੀਬੱਧ ਦਿਖਾਈ ਦੇਵੇਗਾ।

## ਆਪਣਾ ਕੰਟੇਨਰ ਤੈਨਾਤ ਕਰੋ

ਹੁਣ ਤੁਹਾਡਾ ਕੰਟੇਨਰ ਤੁਹਾਡੇ IoT Edge ਡਿਵਾਈਸ 'ਤੇ ਤੈਨਾਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਤੈਨਾਤ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ ਇੱਕ deployment manifest ਪਰਿਭਾਸ਼ਿਤ ਕਰਨਾ ਪਵੇਗਾ—ਇੱਕ JSON ਦਸਤਾਵੇਜ਼ ਜਿਸ ਵਿੱਚ ਐਜ ਡਿਵਾਈਸ 'ਤੇ ਤੈਨਾਤ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਮੋਡੀਊਲਾਂ ਦੀ ਸੂਚੀ ਹੁੰਦੀ ਹੈ।

### ਕੰਮ - deployment manifest ਬਣਾਓ

1. ਇਸ ਨਾਮ ਨਾਲ ਇੱਕ ਨਵੀਂ ਫ਼ਾਈਲ ਬਣਾਓ `deployment.json` ਆਪਣੇ ਕੰਪਿਊਟਰ 'ਤੇ ਕਿਤੇ ਵੀ।

1. ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਸ਼ਾਮਲ ਕਰੋ:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 ਤੁਸੀਂ ਇਹ ਫ਼ਾਈਲ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) ਫੋਲਡਰ ਵਿੱਚ।

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. ਆਪਣੇ deployment manifest ਵਾਲੇ ਫੋਲਡਰ ਤੋਂ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    ਇਸ ਦੀ ਥਾਂ `<hub_name>` ਆਪਣੇ IoT Hub ਦਾ ਨਾਮ ਦਿਓ।

    The image classifier module will be deployed to your edge device.

### ਕੰਮ - ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਕਲਾਸੀਫਾਇਰ ਚੱਲ ਰਿਹਾ ਹੈ

1. IoT Edge ਡਿਵਾਈਸ ਨਾਲ ਕਨੈਕਟ ਕਰੋ:

    * ਜੇ ਤੁਸੀਂ IoT Edge ਚਲਾਉਣ ਲਈ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਆਪਣੇ ਟਰਮੀਨਲ ਤੋਂ ਜਾਂ VS Code ਵਿੱਚ ਰਿਮੋਟ SSH ਸੈਸ਼ਨ ਰਾਹੀਂ ssh ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕਨੈਕਟ ਕਰੋ
    * ਜੇ ਤੁਸੀਂ Windows 'ਤੇ Linux ਕੰਟੇਨਰ ਵਿੱਚ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਇਹਨਾਂ ਕਦਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ [ਸਫਲ ਸੰਰਚਨਾ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਵਾਲੀ ਗਾਈਡ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) IoT Edge ਡਿਵਾਈਸ ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ।
    * ਜੇ ਤੁਸੀਂ Virtual Machine 'ਤੇ IoT Edge ਚਲਾ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਮਸ਼ੀਨ ਵਿੱਚ SSH ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਲਈ ਵਰਤੋ `adminUsername` ਅਤੇ `password` ਜੋ ਤੁਸੀਂ VM ਬਣਾਉਂਦੇ ਸਮੇਂ ਸੈੱਟ ਕੀਤਾ ਸੀ, ਅਤੇ IP ਪਤਾ ਜਾਂ DNS ਨਾਮ ਵਰਤੋ:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        ਜਾਂ:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        ਪੁੱਛੇ ਜਾਣ 'ਤੇ ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ

1. ਕਨੈਕਟ ਹੋਣ ਤੋਂ ਬਾਅਦ, IoT Edge ਮੋਡੀਊਲਾਂ ਦੀ ਸੂਚੀ ਲੈਣ ਲਈ ਇਹ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    iotedge list
    ```

    > 💁 ਇਹ ਕਮਾਂਡ ਚਲਾਉਣ ਲਈ ਤੁਹਾਨੂੰ `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ Image classifier ਮੋਡੀਊਲ ਦੇ ਲੌਗ ਵੇਖੋ:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ਇਹ ਕਮਾਂਡ ਚਲਾਉਣ ਲਈ ਤੁਹਾਨੂੰ `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### ਕੰਮ - ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਦੀ ਜਾਂਚ ਕਰੋ

1. IoT Edge ਏਜੰਟ ਚਲਾ ਰਹੇ ਕੰਪਿਊਟਰ ਦੇ IP ਪਤੇ ਜਾਂ ਹੋਸਟ ਨਾਮ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਦੀ ਜਾਂਚ ਲਈ CURL ਵਰਤ ਸਕਦੇ ਹੋ। IP ਪਤਾ ਲੱਭੋ:

    * ਜੇ ਤੁਸੀਂ ਉਸੇ ਮਸ਼ੀਨ 'ਤੇ ਹੋ ਜਿਸ 'ਤੇ IoT Edge ਚੱਲ ਰਿਹਾ ਹੈ, ਤਾਂ ਤੁਸੀਂ `localhost` ਨੂੰ ਹੋਸਟ ਨਾਮ ਵਜੋਂ ਵਰਤ ਸਕਦੇ ਹੋ।
    * ਜੇ ਤੁਸੀਂ VM ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ VM ਦਾ IP ਪਤਾ ਜਾਂ DNS ਨਾਮ ਵਰਤ ਸਕਦੇ ਹੋ
    * ਨਹੀਂ ਤਾਂ IoT Edge ਚਲਾ ਰਹੀ ਮਸ਼ੀਨ ਦਾ IP ਪਤਾ ਇੱਥੋਂ ਲੱਭ ਸਕਦੇ ਹੋ:
      * Windows 10 'ਤੇ, ਇਸ ਗਾਈਡ ਦੀ ਪਾਲਣਾ ਕਰੋ [ਆਪਣਾ IP ਪਤਾ ਲੱਭਣ ਲਈ ਗਾਈਡ](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS 'ਤੇ, ਇਸ ਗਾਈਡ ਦੀ ਪਾਲਣਾ ਕਰੋ [Mac 'ਤੇ ਆਪਣਾ IP ਪਤਾ ਲੱਭਣ ਦਾ ਤਰੀਕਾ](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux 'ਤੇ, ਇਸ ਗਾਈਡ ਵਿੱਚ ਆਪਣਾ ਨਿੱਜੀ IP ਪਤਾ ਲੱਭਣ ਵਾਲਾ ਭਾਗ ਵੇਖੋ [Linux ਵਿੱਚ ਆਪਣਾ IP ਪਤਾ ਲੱਭਣ ਦਾ ਤਰੀਕਾ](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. ਹੇਠਾਂ ਦਿੱਤੀ curl ਕਮਾਂਡ ਚਲਾ ਕੇ ਤੁਸੀਂ ਸਥਾਨਕ ਫ਼ਾਈਲ ਨਾਲ ਕੰਟੇਨਰ ਦੀ ਜਾਂਚ ਕਰ ਸਕਦੇ ਹੋ:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    ਇਸ ਦੀ ਥਾਂ `<IP address or name>` IoT Edge ਚਲਾ ਰਹੇ ਕੰਪਿਊਟਰ ਦਾ IP ਪਤਾ ਜਾਂ ਹੋਸਟ ਨਾਮ ਦਿਓ। ਇਸ ਦੀ ਥਾਂ `<file_Name>` ਜਾਂਚਣ ਵਾਲੀ ਫ਼ਾਈਲ ਦਾ ਨਾਮ ਦਿਓ।

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 ਇੱਥੇ prediction key ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ, ਕਿਉਂਕਿ ਇਹ Azure ਸਰੋਤ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਰਿਹਾ। ਇਸ ਦੀ ਬਜਾਏ, ਜਨਤਕ endpoint ਅਤੇ API key 'ਤੇ ਨਿਰਭਰ ਰਹਿਣ ਦੀ ਥਾਂ, ਅੰਦਰੂਨੀ ਸੁਰੱਖਿਆ ਲੋੜਾਂ ਅਨੁਸਾਰ ਅੰਦਰੂਨੀ ਨੈੱਟਵਰਕ 'ਤੇ ਸੁਰੱਖਿਆ ਸੰਰਚਿਤ ਕੀਤੀ ਜਾਵੇਗੀ।

## ਆਪਣਾ IoT Edge ਡਿਵਾਈਸ ਵਰਤੋ

ਹੁਣ ਜਦੋਂ ਤੁਹਾਡਾ Image Classifier IoT Edge ਡਿਵਾਈਸ 'ਤੇ ਤੈਨਾਤ ਹੋ ਗਿਆ ਹੈ, ਤਾਂ ਤੁਸੀਂ ਇਸਨੂੰ ਆਪਣੇ IoT ਡਿਵਾਈਸ ਤੋਂ ਵਰਤ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਆਪਣਾ IoT Edge ਡਿਵਾਈਸ ਵਰਤੋ

IoT Edge ਕਲਾਸੀਫਾਇਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਚਿੱਤਰਾਂ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਲਈ ਸੰਬੰਧਿਤ ਗਾਈਡ ਦੇ ਕਦਮ ਪੂਰੇ ਕਰੋ:

* [Arduino - Wio Terminal](wio-terminal.md)
* [ਸਿੰਗਲ-ਬੋਰਡ ਕੰਪਿਊਟਰ - Raspberry Pi/ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ](single-board-computer.md)

### ਮਾਡਲ ਨੂੰ ਮੁੜ ਸਿਖਲਾਈ ਦੇਣਾ

IoT Edge 'ਤੇ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਚਲਾਉਣ ਦਾ ਇੱਕ ਨੁਕਸਾਨ ਇਹ ਹੈ ਕਿ ਉਹ ਤੁਹਾਡੇ Custom Vision ਪ੍ਰੋਜੈਕਟ ਨਾਲ ਜੁੜੇ ਨਹੀਂ ਹੁੰਦੇ। ਜੇ ਤੁਸੀਂ Custom Vision ਵਿੱਚ **ਪੂਰਵ-ਅਨੁਮਾਨ** ਟੈਬ ਵੇਖੋ, ਤਾਂ ਤੁਹਾਨੂੰ Edge-ਅਧਾਰਿਤ ਕਲਾਸੀਫਾਇਰ ਨਾਲ ਵਰਗੀਕ੍ਰਿਤ ਕੀਤੇ ਚਿੱਤਰ ਨਹੀਂ ਦਿਸਣਗੇ।

ਇਹੀ ਉਮੀਦ ਕੀਤਾ ਵਰਤਾਅ ਹੈ—ਚਿੱਤਰਾਂ ਨੂੰ ਵਰਗੀਕਰਨ ਲਈ ਕਲਾਉਡ 'ਤੇ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ, ਇਸ ਲਈ ਉਹ ਕਲਾਉਡ ਵਿੱਚ ਉਪਲਬਧ ਨਹੀਂ ਹੋਣਗੇ। IoT Edge ਵਰਤਣ ਦਾ ਇੱਕ ਫ਼ਾਇਦਾ ਗੋਪਨੀਯਤਾ ਹੈ, ਜਿਸ ਨਾਲ ਚਿੱਤਰ ਤੁਹਾਡੇ ਨੈੱਟਵਰਕ ਤੋਂ ਬਾਹਰ ਨਹੀਂ ਜਾਂਦੇ। ਇੱਕ ਹੋਰ ਫ਼ਾਇਦਾ ਔਫ਼ਲਾਈਨ ਕੰਮ ਕਰ ਸਕਣਾ ਹੈ, ਇਸ ਲਈ ਜਦੋਂ ਡਿਵਾਈਸ ਦਾ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਨਾ ਹੋਵੇ ਤਾਂ ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਪੈਂਦੀ। ਇਸਦਾ ਨੁਕਸਾਨ ਇਹ ਹੈ ਕਿ ਤੁਹਾਡੇ ਮਾਡਲ ਨੂੰ ਸੁਧਾਰਨਾ ਔਖਾ ਹੋ ਜਾਂਦਾ ਹੈ—ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਨੂੰ ਸੁਧਾਰਨ ਅਤੇ ਮੁੜ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਤੁਹਾਨੂੰ ਚਿੱਤਰਾਂ ਨੂੰ ਸਟੋਰ ਕਰਨ ਦਾ ਕੋਈ ਹੋਰ ਤਰੀਕਾ ਲਾਗੂ ਕਰਨਾ ਪਵੇਗਾ, ਤਾਂ ਜੋ ਉਹਨਾਂ ਦਾ ਹੱਥੀਂ ਮੁੜ ਵਰਗੀਕਰਨ ਕੀਤਾ ਜਾ ਸਕੇ।

✅ ਕਲਾਸੀਫਾਇਰ ਨੂੰ ਮੁੜ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਚਿੱਤਰ ਅੱਪਲੋਡ ਕਰਨ ਦੇ ਤਰੀਕਿਆਂ ਬਾਰੇ ਸੋਚੋ।

---

## 🚀 ਚੁਣੌਤੀ

ਐਜ ਡਿਵਾਈਸਾਂ 'ਤੇ AI ਮਾਡਲ ਚਲਾਉਣਾ ਕਲਾਉਡ ਦੇ ਮੁਕਾਬਲੇ ਤੇਜ਼ ਹੋ ਸਕਦਾ ਹੈ—ਨੈੱਟਵਰਕ ਰਾਹੀਂ ਜਾਣ ਦੀ ਦੂਰੀ ਘੱਟ ਹੁੰਦੀ ਹੈ। ਇਹ ਹੌਲੀ ਵੀ ਹੋ ਸਕਦਾ ਹੈ, ਕਿਉਂਕਿ ਮਾਡਲ ਚਲਾਉਣ ਵਾਲਾ ਹਾਰਡਵੇਅਰ ਕਲਾਉਡ ਜਿੰਨਾ ਸ਼ਕਤੀਸ਼ਾਲੀ ਨਹੀਂ ਹੋ ਸਕਦਾ।

ਸਮਾਂ ਮਾਪੋ ਅਤੇ ਤੁਲਨਾ ਕਰੋ ਕਿ ਤੁਹਾਡੇ ਐਜ ਡਿਵਾਈਸ ਨੂੰ ਕਾਲ ਕਰਨਾ ਕਲਾਉਡ ਨੂੰ ਕਾਲ ਕਰਨ ਨਾਲੋਂ ਤੇਜ਼ ਹੈ ਜਾਂ ਹੌਲੀ। ਫ਼ਰਕ ਹੋਣ ਜਾਂ ਨਾ ਹੋਣ ਦੇ ਕਾਰਨਾਂ ਬਾਰੇ ਸੋਚੋ। ਵਿਸ਼ੇਸ਼ ਹਾਰਡਵੇਅਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਐਜ 'ਤੇ AI ਮਾਡਲ ਤੇਜ਼ੀ ਨਾਲ ਚਲਾਉਣ ਦੇ ਤਰੀਕਿਆਂ ਬਾਰੇ ਖੋਜ ਕਰੋ।

## ਪਾਠ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼

[ਪਾਠ ਤੋਂ ਬਾਅਦ ਦੀ ਕਵਿਜ਼](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## ਸਮੀਖਿਆ ਅਤੇ ਸਵੈ-ਅਧਿਐਨ

* ਕੰਟੇਨਰਾਂ ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ [Wikipedia ਦਾ OS-ਪੱਧਰੀ ਵਰਚੁਅਲਾਈਜ਼ੇਸ਼ਨ ਪੰਨਾ](https://wikipedia.org/wiki/OS-level_virtualization)
* ਐਜ ਕੰਪਿਊਟਿੰਗ ਬਾਰੇ ਹੋਰ ਪੜ੍ਹੋ, ਖ਼ਾਸ ਤੌਰ 'ਤੇ ਇਸ ਬਾਰੇ ਕਿ 5G ਕਿਵੇਂ ਐਜ ਕੰਪਿਊਟਿੰਗ ਦੇ ਵਿਸਥਾਰ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ [NetworkWorld ਦਾ ‘ਐਜ ਕੰਪਿਊਟਿੰਗ ਕੀ ਹੈ ਅਤੇ ਇਹ ਕਿਉਂ ਮਹੱਤਵਪੂਰਨ ਹੈ?’ ਲੇਖ](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge ਵਿੱਚ AI ਸੇਵਾਵਾਂ ਚਲਾਉਣ ਬਾਰੇ ਹੋਰ ਜਾਣੋ; ਵੇਖੋ [Microsoft Channel9 'ਤੇ Learn Live ਦਾ ਇਹ ਐਪੀਸੋਡ: ਐਜ 'ਤੇ ਪਹਿਲਾਂ ਤੋਂ ਬਣੀ AI ਸੇਵਾ ਨਾਲ ਭਾਸ਼ਾ ਦੀ ਪਛਾਣ ਕਰਨ ਲਈ Azure IoT Edge ਦੀ ਵਰਤੋਂ ਕਰਨਾ ਸਿੱਖੋ](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## ਅਸਾਈਨਮੈਂਟ

[ਐਜ 'ਤੇ ਹੋਰ ਸੇਵਾਵਾਂ ਚਲਾਓ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->