# Guía de solución de problemas de Raspberry Pi

Esta guía ofrece soluciones a problemas comunes que surgen al ejecutar proyectos de IoT en dispositivos Raspberry Pi.  
Está diseñada para principiantes que siguen el plan de estudios IoT-For-Beginners, pero también es útil para el desarrollo general en Pi.

---

## 1. Errores de instalación y dependencias

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Esto ocurre cuando no están instalados los módulos de Python necesarios.

**Solución:**
```bash
pip3 install <module_name>
```

### ❗ Permiso denegado al ejecutar scripts
A menudo se debe a que se accede a GPIO, I2C o al hardware del sistema sin privilegios elevados.

**Solución rápida:**
```bash
sudo python3 script.py
```

**Solución recomendada (evita usar `sudo` cada vez):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI no funciona

### ❗ `RuntimeError: No access to GPIO`

Añade el usuario al grupo GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Dispositivos I2C / y SPI no detectados

1. Activa las interfaces:
   ```bash
   sudo raspi-config
   ```
   → **Opciones de interfaz**
   
   → **Activar I2C** / **Activar SPI**
2. Comprueba si aparece el dispositivo I2C:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Cámara / Problemas de vídeo
❗ Cámara no detectada o no se inicia

1. Activa la interfaz de la cámara:
   ```bash
   sudo raspi-config
   ```
   → **Opciones de interfaz** → **Cámara** → **Activar**
2. Reinicia el sistema:
   ```bash
   sudo reboot
   ```
3. Comprueba si se detecta la cámara:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemas de conectividad

| Problema                          | Solución                                           |
| -------------------------------- | --------------------------------------------- |
| Conexión SSH rechazada           | `sudo raspi-config → Interface Options → SSH` |
| El dispositivo no aparece en la red    | Comprueba la IP con: `hostname -I`                 |
| Wi-Fi lento / conexión inestable | Prefiere la banda de 2,4 GHz; actualiza el SO                |
| No se puede acceder a la Pi sin pantalla ni teclado     | Añade `ssh` como archivo a la partición de arranque              |

---

## 5. Problemas de rendimiento

### ❗ Raspberry Pi lenta / con retrasos

Cierra las aplicaciones que no uses

Reduce los servicios en segundo plano

Usa Lite OS si no necesitas un escritorio

Asegúrate de que la fuente de alimentación sea suficiente (5 V/3 A o más)

* **Comprueba la CPU / carga de memoria:** 
  ```bash
  top
  htop
  ```
* **problemas de almacenamiento:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->