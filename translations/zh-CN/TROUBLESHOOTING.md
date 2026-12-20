# 故障排除指南

本指南可帮助您解决使用 IoT for Beginners 课程时遇到的常见问题。问题按类别整理，便于查找。

## 目录

- [安装问题](#installation-issues)
  - [Python 安装](#python-installation)
  - [VS Code 和扩展](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove 库](#grove-libraries)
- [硬件问题](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [虚拟设备 (CounterFit)](#virtual-device-counterfit)
- [连接问题](#connectivity-issues)
  - [WiFi 连接](#wifi-connection)
  - [云服务](#cloud-services)
  - [MQTT](#mqtt)
- [传感器和执行器问题](#sensor-and-actuator-issues)
  - [Grove 传感器](#grove-sensors)
  - [摄像头](#camera)
  - [麦克风和扬声器](#microphone-and-speaker)
- [开发环境问题](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python 虚拟环境](#python-virtual-environments)
  - [依赖项](#dependencies)
- [性能问题](#performance-issues)
- [常见错误消息](#common-error-messages)
- [获取帮助](#getting-help)

---

## 安装问题

### Python 安装

#### 问题：Python 版本太旧
**错误:** `Python 3.6 or higher is required`

**解决方案:**
1. 下载最新的 Python 3，访问 [python.org](https://www.python.org/downloads/)
2. 在 Windows 上安装时，勾选“Add Python to PATH”
3. 验证安装：
   ```bash
   python3 --version
   ```

#### 问题：多个 Python 版本导致冲突
**症状:** 运行了错误的 Python 版本，软件包安装到了错误的位置

**解决方案:**
- **Windows:** 使用 `py -3` 而不是 `python` 来明确调用 Python 3
- **macOS/Linux:** 使用 `python3` 而不是 `python`
- 始终为项目创建并使用虚拟环境

#### 问题：找不到 pip 命令
**错误:** `'pip' is not recognized as an internal or external command`

**解决方案:**
1. 尝试 `pip3` 而不是 `pip`
2. 或者使用 `python -m pip` 或 `python3 -m pip`
3. 确保 Python 已添加到 PATH (重新安装 Python 并勾选相应选项)

### VS Code 和扩展

#### 问题：Pylance 扩展无法正常工作
**症状:** 没有 Python IntelliSense、代码补全或类型检查

**解决方案:**
1. 打开 VS Code 命令面板 (`Ctrl+Shift+P` 或 `Cmd+Shift+P`)
2. 运行“Python: Select Interpreter”
3. 选择正确的 Python 解释器 (如果使用虚拟环境，请选择虚拟环境)
4. 重新加载 VS Code 窗口

#### 问题：VS Code 未检测到虚拟环境
**症状:** 选择了错误的 Python 解释器

**解决方案:**
1. 确保已在终端中激活虚拟环境
2. 打开命令面板并运行“Python: Select Interpreter”
3. 选择来自 `.venv` 文件夹的解释器
4. 检查状态栏 (左下角) 是否显示了正确的 Python 版本

### PlatformIO (Wio Terminal)

#### 问题：PlatformIO 安装失败
**错误:** 安装 PlatformIO 时出现各种错误

**解决方案:**
1. 确保 VS Code 是最新版本
2. 先安装 C/C++ 扩展
3. 安装 PlatformIO 后重新启动 VS Code
4. 检查网络连接 (PlatformIO 会下载大型文件)

#### 问题：PlatformIO 未检测到开发板
**症状:** 无法将代码上传到 Wio Terminal

**解决方案:**
1. 尝试使用其他 USB 线 (有些线只能充电)
2. 检查设备管理器 (Windows) 或 `ls /dev/tty*` (macOS/Linux)
3. 安装或更新 USB 驱动程序
4. 尝试使用其他 USB 端口
5. 快速拨动 Wio Terminal 上的电源开关两次，进入引导加载程序模式

#### 问题：PlatformIO 中出现编译错误
**错误:** `fatal error: Arduino.h: No such file or directory`

**解决方案:**
1. 删除项目中的 `.pio` 文件夹
2. 从命令面板运行“PlatformIO: Rebuild”
3. 确保 `platformio.ini` 具有正确的开发板配置：
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove 库

#### 问题：Raspberry Pi 上的 Grove 库导入失败
**错误:** `ModuleNotFoundError: No module named 'grove'`

**解决方案:**
1. 重新安装 Grove 库：
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. 如果使用虚拟环境，可能需要全局安装或复制库
3. 验证是否已启用 I2C： `sudo raspi-config nonint do_i2c 0`

#### 问题：未检测到 Grove 传感器
**错误:** `IOError: [Errno 121] Remote I/O error`

**解决方案:**
1. 检查物理连接 (确保 Grove 线缆已完全插入)
2. 确认传感器已连接到正确的端口 (模拟、数字、I2C、UART)
3. 运行 `i2cdetect -y 1` 查看设备是否出现在 I2C 总线上
4. 尝试使用其他 Grove 线缆
5. 确保 Grove Base Hat 已正确插入 Raspberry Pi GPIO 引脚

---

## 硬件问题

### Raspberry Pi

#### 问题：Raspberry Pi 无法启动
**症状:** 没有显示画面、LED 不亮，或显示彩虹屏

**解决方案:**
1. **检查电源:** Pi 4 使用官方 5V 3A USB-C 电源
2. **SD 卡问题:** 
   - 重新格式化 SD 卡并重新安装 Raspberry Pi OS
   - 尝试使用其他 SD 卡 (使用推荐的品牌)
   - 确保 SD 卡已正确插入
3. **检查 HDMI 连接:** 尝试 Pi 4 上的两个 HDMI 端口，使用最靠近电源的 HDMI 端口

#### 问题：无法通过 SSH 连接到 Raspberry Pi
**症状:** 连接被拒绝或超时

**解决方案:**
1. 启用 SSH：
   - 使用 Raspberry Pi Imager 写入 SD 卡时，在高级选项中配置 SSH
   - 或者创建一个名为 `ssh` (且没有扩展名的) 空文件，并将其放在 boot 分区中
2. 查找 Pi 的 IP 地址：
   - 检查路由器上已连接的设备
   - 使用 `ping raspberrypi.local` (如果 mDNS 可用)
   - 使用网络扫描工具，例如 `nmap` 或 Angry IP Scanner
3. 检查网络：
   - 确保 Pi 与计算机处于同一网络
   - 尝试使用以太网连接，而不是 WiFi
4. 确认用户名/和密码 (默认值：用户名 `pi`，密码 `raspberry`)

#### 问题：未识别到 Grove Base Hat
**症状:** 传感器无法工作，出现 I2C 错误

**解决方案:**
1. 确保 Base Hat 已正确插入所有 GPIO 引脚
2. 检查 Pi 或 Base Hat 上是否有弯曲的引脚
3. 启用 I2C 接口：
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. 验证 I2C 是否正常工作： `i2cdetect -y 1`

#### 问题：Raspberry Pi 运行缓慢
**症状:** 界面卡顿、响应缓慢

**解决方案:**
1. 检查 SD 卡速度 (使用 Class 10 或更高等级的 SD 卡，或通过 USB 连接 SSD)
2. 释放磁盘空间： `df -h` 运行以检查，并删除不需要的文件
3. 在以下文件中减少 GPU 内存 `raspi-config` 如果没有大量使用摄像头/或显示屏
4. 关闭不需要的应用程序
5. 如果使用 Pi 3 或更旧型号，请考虑升级到内存更大的 Pi 4

### Wio Terminal

#### 问题：Wio Terminal 屏幕一直空白
**症状:** 上传代码后没有显示输出

**解决方案:**
1. 检查代码是否初始化了显示屏 (TFT_eSPI 库)
2. 从以下位置更新 Wio Terminal 固件： [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. 添加显示屏初始化代码：
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. 尝试从 PlatformIO 上传示例程序以测试硬件

#### 问题：Wio Terminal 上的 WiFi 无法工作
**症状:** 无法连接到 WiFi，出现网络错误

**解决方案:**
1. **更新 WiFi 固件:** 按照 [Wio Terminal WiFi 固件更新指南](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **检查 WiFi 凭据:** 确保 SSID 和密码正确
3. **WiFi 频段:** Wio Terminal 仅支持 2.4GHz WiFi (不支持 5GHz)
4. **信号强度:** 移近路由器
5. **路由器设置:** 某些企业级/WPA-Enterprise 网络可能无法使用

#### 问题：计算机无法识别 Wio Terminal
**症状:** 未检测到 USB 设备

**解决方案:**
1. **尝试使用其他 USB 线:** 使用数据线，不要使用仅支持充电的线
2. **进入引导加载程序模式:** 快速向下拨动电源开关两次
   - 蓝色 LED 应闪烁，设备会在设备管理器中显示为“Arduino”
3. **安装驱动程序 (Windows):**
   - 下载并安装 [Seeed USB 驱动程序](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **尝试使用其他 USB 端口:** 避免使用 USB 集线器，直接连接设备
5. **更新系统 USB 驱动程序**

#### 问题：Wio Terminal 上的传感器无法工作
**症状:** Grove 传感器未读取数据

**解决方案:**
1. 检查 Grove 线缆连接
2. 确认使用的是正确的 Grove 端口 (左侧或右侧)
3. 为传感器添加正确的库
4. 检查传感器的供电要求
5. 使用库中的示例代码测试传感器

### 虚拟设备 (CounterFit)

#### 问题：CounterFit 应用无法启动
**错误:** 启动 CounterFit 时出现各种 Python 错误

**解决方案:**
1. 确保已激活虚拟环境
2. 安装/重新安装 CounterFit：
   ```bash
   pip install CounterFit
   ```
3. 检查端口 5000 是否已被占用：
   - Windows： `netstat -ano | findstr :5000`
   - macOS/Linux： `lsof -i :5000`
4. 终止占用端口 5000 的进程，或使用其他端口：
   ```bash
   counterfit --port 5001
   ```

#### 问题：无法从代码连接到 CounterFit
**错误:** 连接被拒绝或超时

**解决方案:**
1. 确认 CounterFit 正在运行：在浏览器中打开 `http://127.0.0.1:5000`
2. 检查代码中的连接 URL 是否与 CounterFit 地址一致
3. 确保防火墙没有阻止连接
4. 尝试同时重新启动 CounterFit 应用和代码

#### 问题：CounterFit 中未显示传感器
**症状:** 创建的传感器未显示在 CounterFit 界面中

**解决方案:**
1. 运行代码前，先在 CounterFit 界面中创建传感器
2. 刷新浏览器页面
3. 检查传感器类型是否与代码预期一致
4. 清除浏览器缓存

---

## 连接问题

### WiFi 连接

#### 问题：设备无法连接到 WiFi
**症状:** 连接超时、身份验证失败

**解决方案:**
1. **检查 SSID 和密码:** 确认凭据正确
2. **WiFi 频段:** 大多数 IoT 设备仅支持 2.4GHz (不支持 5GHz)
3. **路由器设置:**
   - 如果启用了 AP 隔离，请将其禁用
   - 使用 WPA2-PSK 安全协议 (避免使用 WPA3、WEP 或开放网络)
   - 确保已启用 DHCP
4. **隐藏网络:** 如果 SSID 已隐藏，可能需要显式配置
5. **信号强度:** 将设备移近路由器
6. **干扰:** 其他设备、微波炉或墙壁都可能造成干扰

#### 问题：WiFi 连接频繁断开
**症状:** 连接时断时续

**解决方案:**
1. 检查路由器是否稳定，并考虑重新启动
2. 更新设备固件
3. 使用静态 IP，而不是 DHCP
4. 缩短与路由器的距离，或添加 WiFi 扩展器
5. 检查是否受到其他设备的干扰
6. 确认电源供电充足 (Raspberry Pi 尤其如此)

### 云服务

#### 问题：无法连接到 Azure IoT Hub
**错误:** 身份验证失败，连接被拒绝

**解决方案:**
1. **验证凭据:**
   - 检查连接字符串是否正确
   - 确保连接字符串中没有多余的空格或换行符
2. **检查设备注册:** 设备必须在 IoT Hub 中注册
3. **防火墙/代理:** 确保允许出站 MQTT (端口 8883) 或 HTTPS (端口 443) 连接
4. **IoT Hub 区域:** 确保 IoT Hub 正在运行，且未因位于不同区域而导致延迟
5. **配额限制:** 检查是否超出了免费层级的限制
6. **测试连接:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### 问题：Azure Functions 未触发
**症状:** 消息已发送，但函数未执行

**解决方案:**
1. 检查 Function App 是否正在运行 (而不是已停止)
2. 验证 Function App 设置中的连接字符串
3. 检查 Azure Portal 中的函数日志
4. 确保已正确配置与 Event Hub 兼容的终结点
5. 验证消息格式是否符合函数预期
6. 检查 Function App 服务计划 (消耗型与专用型)

### MQTT

#### 问题：MQTT 连接失败
**错误:** 连接被拒绝，身份验证失败

**解决方案:**
1. **代理地址:** 验证代理 URL/和 IP 是否正确
2. **端口:** 检查端口号 (未加密时为 1883，TLS 时为 8883)
3. **身份验证:** 验证用户名/以及所需的密码
4. **TLS/SSL:** 确保证书有效且受信任
5. **防火墙:** 检查端口是否被阻止
6. **使用 MQTT 客户端测试:** 使用 MQTT Explorer 或 mosquitto_pub/sub 进行测试

#### 问题：未收到 MQTT 消息
**症状:** 消息已发布，但订阅者未收到

**解决方案:**
1. **主题名称:** 确认订阅者主题与发布者主题完全一致
2. **QoS 级别:** 尝试使用 QoS 1 或 2，而不是 0
3. **通配符:** 检查主题通配符是否使用正确 (`+` 表示单层级， `#` 表示多层级)
4. **保留消息:** 发布者可以设置 retain 标志以保留最新消息
5. **连接时机:** 确保订阅者在消息发布前连接

---

## 传感器和执行器问题

### Grove 传感器

#### 问题：传感器返回错误数值
**症状:** 读数为 0、-1 或毫无意义的值

**解决方案:**
1. **检查连接:** 确保传感器已正确连接
2. **正确的端口:** 确认传感器连接到正确类型的端口：
   - 模拟传感器 → 模拟端口 (A0、A2、A4)
   - 数字传感器 → 数字端口 (D5、D16、D18 等)
   - I2C 传感器 → I2C 端口
3. **校准:** 有些传感器需要校准 (例如土壤湿度、光照传感器)
4. **断电重启:** 断开传感器连接后重新连接
5. **传感器数据手册:** 检查传感器的规格和要求

#### 问题：电容式土壤湿度传感器始终显示土壤潮湿
**症状:** 即使土壤干燥，传感器仍显示湿度很高

**解决方案:**
1. **需要校准:** 土壤传感器需要校准：
   - 读取传感器在空气中的数值 (干燥基准值)
   - 读取传感器在水中的数值 (潮湿基准值)
   - 将读数映射到这两个数值之间
2. **检查传感器涂层:** 如果涂层受损，湿度传感器可能会性能下降
3. **放置位置:** 确保传感器完全插入土壤

#### 问题：温度/湿度传感器读数不正确
**症状:** DHT11/DHT22 显示的温度或湿度不正确

**解决方案:**
1. **传感器放置位置:** 避免阳光直射、热源或气流
2. **预热时间:** 通电后等待 2 秒再读取传感器
3. **读取频率:** DHT 传感器两次读取之间需要间隔 (至少 2 秒)
4. **检查是否有冷凝水:** 冷凝水可能影响读数
5. **传感器质量:** DHT11 的精度低于 DHT22

### 摄像头

#### 问题：Raspberry Pi 未检测到摄像头
**错误:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**解决方案:**
1. **启用摄像头接口:**
   ```bash
   sudo raspi-config
   ```
   进入 Interface Options → Camera → Enable
2. **检查排线:** 确保摄像头排线已正确插入
   - 在 Pi Zero 上，蓝色面朝向 USB 端口
   - 在 Pi 4 上，蓝色面背向 USB 端口
3. **更新固件:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **测试摄像头:**
   ```bash
   raspistill -o test.jpg
   ```

#### 问题：摄像头图像质量差
**症状:** 图像模糊、昏暗或曝光过度

**解决方案:**
1. **对焦:** 取下镜头上的保护膜；如果可以调焦，请调整焦距
2. **照明:** 确保光线充足
3. **摄像头设置:** 在代码中调整曝光、ISO 和白平衡
4. **稳定性:** 保持摄像头稳定，必要时使用三脚架
5. **分辨率:** 不要超过摄像头的最高分辨率

### 麦克风和扬声器

#### 问题：没有音频输入/或输出
**症状:** 麦克风未录音，扬声器未播放声音

**解决方案:**
1. **检查连接:** 确认音频设备已正确连接
2. **测试硬件:**
   - 扬声器： `speaker-test -t wav -c 2`
   - 麦克风： `arecord -l` 用于列出设备， `arecord test.wav` 用于录音
3. **音量设置:** 检查并调整音量：
   ```bash
   alsamixer
   ```
4. **选择音频设备:** 在代码中指定正确的音频设备
5. **驱动程序问题:** 更新 ALSA 或重新安装音频驱动程序

#### 问题：ReSpeaker 扩展板无法工作
**症状:** 未检测到音频设备

**解决方案:**
1. **安装驱动程序:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **检查安装情况:** `arecord -l` 应列出 ReSpeaker
3. **更新固件:** 某些 Pi OS 版本需要更新驱动程序
4. **检查安装是否牢固:** 确保扩展板已正确连接到 GPIO 引脚

---

## 开发环境问题

### VS Code

#### 问题：终端未自动激活虚拟环境
**症状:** 终端已打开，但 venv 未激活

**解决方案:**
1. **设置 Python 解释器:** 命令面板 → “Python: Select Interpreter” → 选择 venv
2. **重启 VS Code** 选择解释器后
3. **检查设置:** 在 `settings.json`中添加：
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### 问题：代码未在设备上运行
**症状:** 代码运行了，但设备上没有任何反应

**解决方案:**
1. <strong>确认代码已保存</strong> (检查文件标签页上的圆点)
2. **检查当前运行的是哪个 Python:** `which python` 或 `where python`
3. **对于 Wio Terminal:** 确保通过 PlatformIO 上传代码 (点击上传按钮)
4. **对于 Raspberry Pi:** 通过 SSH 连接到 Pi 并在那里运行代码
5. <strong>检查输出窗口</strong> 查看是否有错误

#### 问题：IntelliSense 未显示库函数
**症状:** 导入模块时没有自动补全

**解决方案:**
1. 确保库已安装在当前环境中
2. 重新加载 VS Code 窗口
3. 确认 Python 解释器正确
4. 如果有可用的类型存根，请安装： `pip install types-<library-name>`

### Python 虚拟环境

#### 问题：无法创建虚拟环境
**错误:** `The virtual environment was not created successfully`

**解决方案:**
1. **安装 venv 模块:**
   - Ubuntu/Debian： `sudo apt install python3-venv`
   - macOS：Python 应包含该模块
   - Windows：重新安装 Python，并安装所有组件
2. **检查 Python 安装:** 确认 Python 已正确安装
3. **使用完整路径:** 尝试使用 `python3 -m venv .venv` 并显式调用 python3

#### 问题：软件包安装到了错误的位置
**症状:** 安装软件包后出现导入错误

**解决方案:**
1. **确认 venv 已激活:** 命令提示符应显示 `(.venv)`
2. **检查 pip 的位置:** `which pip` 应指向 `.venv/bin/pip`
3. **在 venv 中重新安装:** 激活 venv，然后 `pip install <package>`
4. **不要对 pip 使用 sudo** 在虚拟环境中

#### 问题：虚拟环境不可移植
**症状:** 移动虚拟环境或在另一台计算机上使用时无法工作

**解决方案:**
1. **不要移动虚拟环境:** 在新位置删除并重新创建
2. **使用 requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **重新创建 venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### 依赖项

#### 问题：软件包安装失败
**错误:** 安装过程中出现各种 pip 错误

**解决方案:**
1. **更新 pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **安装构建工具:**
   - Ubuntu/Debian： `sudo apt install build-essential python3-dev`
   - macOS： `xcode-select --install`
   - Windows：安装 Visual Studio Build Tools
3. <strong>检查互联网连接</strong>
4. **尝试使用其他软件包索引:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **安装指定版本:** `pip install <package>==<version>`

#### 问题：依赖项冲突
**错误:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**解决方案:**
1. <strong>使用全新的虚拟环境</strong> 为每个项目分别创建
2. **更新软件包:** `pip install --upgrade <package>`
3. **检查 requirements:** 使用 `pip check` 查找冲突
4. **安装兼容的版本:** 在 requirements.txt 中指定版本范围

---

## 性能问题

### 问题：代码运行缓慢
**症状:** 延迟、超时或无响应

**解决方案:**
1. **降低传感器读取频率:** 不要过于频繁地读取传感器
2. **优化循环:** 避免忙等待，改用 sleep() 或延迟
3. **内存问题:**
   - 关闭不必要的应用程序
   - 释放存储空间
   - 使用 `top` 或 `htop` 在 Pi 上进行监控
4. **SD 卡速度:** 为 Raspberry Pi 使用速度更快的 SD 卡或 SSD
5. **网络延迟:** 对网络调用使用异步操作

### 问题：内存不足错误
**错误:** `MemoryError` 或系统冻结

**解决方案:**
1. **对于 Raspberry Pi:**
   - 关闭不必要的应用程序
   - 增加交换空间
   - 使用更轻量的操作系统 (Lite 版本)
   - 升级内存 (Pi 4 有 2/4/和 8GB 选项)
2. **对于 Wio Terminal:**
   - 减小缓冲区大小
   - 使用较小的图像
   - 优化字符串用法
   - 检查是否存在内存泄漏 (未释放的内存)

### 问题：数据丢失或损坏
**症状:** 消息丢失，文件损坏

**解决方案:**
1. **SD 卡问题:**
   - 使用优质 SD 卡 (避免廉价/仿冒品)
   - 定期备份
   - 正确关机 (不要直接断电)
2. **缓冲区溢出:** 在代码中增大缓冲区
3. **网络可靠性:** 实现重试逻辑和错误处理
4. **服务质量:** 对重要消息使用 MQTT QoS 1 或 2

---

## 常见错误消息

### `ModuleNotFoundError: No module named 'X'`
**原因:** 未安装软件包或未激活虚拟环境

**解决方案:**
```bash
pip install X
```
首先确保虚拟环境已激活。

### `Permission denied` 在 Linux 上/macOS
**原因:** 需要提升权限或存在文件权限问题

**解决方案:**
- 对于系统操作：使用 `sudo`
- 对于 pip：在 venv 中不要使用 sudo，先激活 venv
- 对于串行端口：将用户添加到 dialout 组： `sudo usermod -a -G dialout $USER`，然后注销/并重新登录

### `OSError: [Errno 98] Address already in use`
**原因:** 端口已被另一个进程占用

**解决方案:**
1. 查找正在使用该端口的进程： `lsof -i :<port>` 或 `netstat -ano | findstr :<port>`
2. 终止该进程，或在代码中使用其他端口

### `SSL: CERTIFICATE_VERIFY_FAILED`
**原因:** SSL 证书验证失败

**解决方案:**
1. 更新证书： `pip install --upgrade certifi`
2. 检查系统时间是否正确： `date`
3. 仅用于开发 (非生产环境)：在代码中禁用验证

### `IndentationError: unexpected indent`
**原因:** Python 缩进问题 (混用了制表符/和空格)

**解决方案:**
1. 使用一致的缩进方式 (Python 标准缩进为 4 个空格)
2. 将编辑器配置为使用空格而非制表符
3. VS Code：设置 `"editor.insertSpaces": true` 和 `"editor.tabSize": 4`

### `UnicodeDecodeError` 或 `UnicodeEncodeError`
**原因:** 字符编码问题

**解决方案:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## 获取帮助

如果尝试了这些故障排除步骤后问题仍然存在：

### 1. 查看现有资源
- **文档:** 查看 [README](README.md) 和课程说明
- **硬件指南:** 查看 [hardware.md](hardware.md) 获取特定于硬件的信息
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) 了解 Grove 组件

### 2. 搜索类似问题
- **GitHub Issues:** 搜索 [现有问题](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** 搜索错误消息
- **设备论坛:** 查看 Raspberry Pi 论坛或 Arduino 论坛

### 3. 创建 GitHub Issue
如果找不到解决方案：
1. 前往 [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. 点击“New Issue”
3. 提供：
   - 清晰的问题描述
   - 重现步骤
   - 错误消息 (完整文本)
   - 硬件/和软件版本
   - 你已经尝试过的方法
   - 相关屏幕截图

### 4. 加入社区
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. 提供优质的错误报告
一份优质的错误报告应包含：
- **环境:** 操作系统、Python 版本和使用的硬件
- **重现步骤:** 导致问题的确切步骤
- **预期行为:** 应该发生什么
- **实际行为:** 实际发生了什么
- **错误消息:** 完整的错误文本，而非屏幕截图
- **代码:** 能够重现问题的最简代码示例

---

## 预防技巧

### 一般最佳实践
1. **保留备份:** 定期备份可正常工作的 SD 卡/代码
2. **记录更改:** 在注释中记下哪些方法有效
3. **版本控制:** 使用 git 跟踪代码更改
4. **逐步测试:** 先测试小改动，再将其组合起来
5. **阅读错误消息:** 它们通常会准确指出问题所在
6. **定期更新:** 保持软件/和固件保持最新
7. **使用优质组件:** 避免使用廉价的线缆/和电源
8. **稳定供电:** 使用合适的电源 (尤其是 Pi)

### 开发工作流
1. **从简单开始:** 从可正常运行的示例代码开始
2. **一次只做一项更改:** 更容易找到导致故障的原因
3. **经常测试:** 及早发现问题
4. **保持整洁:** 有条理地组织文件和代码
5. **为代码添加注释:** 未来的你会感谢自己

---

*本故障排除指南由社区维护。如果你找到此处未列出的问题解决方案，请考虑 [贡献内容](CONTRIBUTING.md) 以帮助他人!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->