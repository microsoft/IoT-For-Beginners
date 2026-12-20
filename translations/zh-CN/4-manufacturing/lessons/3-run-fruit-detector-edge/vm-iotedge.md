# 创建运行 IoT Edge 的虚拟机

在 Azure 中，你可以创建虚拟机——也就是云中的一台计算机，你可以按照自己的意愿进行配置，并在上面运行自己的软件。

> 💁 你可以在以下页面阅读有关虚拟机的更多信息： [维基百科上的虚拟机页面](https://wikipedia.org/wiki/Virtual_machine).

## 任务 - 设置 IoT Edge 虚拟机

1. 运行以下命令，创建一台已预装 Azure IoT Edge 的 VM：

    ```sh
    az deployment group create \
                --resource-group fruit-quality-detector \
                --template-uri https://raw.githubusercontent.com/Azure/iotedge-vm-deploy/1.2.0/edgeDeploy.json \
                --parameters dnsLabelPrefix=<vm_name> \
                --parameters adminUsername=<username> \
                --parameters deviceConnectionString="<connection_string>" \
                --parameters authenticationType=password \
                --parameters adminPasswordOrKey="<password>"
    ```

    将 `<vm_name>` 替换为这台虚拟机的名称。名称必须全局唯一，因此可以使用类似 `fruit-quality-detector-vm-` 的名称，并在末尾加上你的名字或其他值。

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. 你需要 VM 的 IP 地址或 DNS 名称，才能从该 VM 调用图像分类器。运行以下命令获取这些信息：

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    复制 `PublicIps` 字段或 `Fqdns` 字段的值。

1. VM 需要付费。截至本文撰写时，DS1 VM 的费用约为 $0.06 美元/小时。为降低成本，不使用 VM 时应将其关闭，完成此项目后则应将其删除。

    你可以将 VM 配置为每天在特定时间自动关闭。这样，即使你忘记关闭它，计费时间也不会超过自动关闭前的时长。使用以下命令进行设置：

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    将 `<vm_name>` 替换为你的虚拟机名称。

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. 你的图像分类器将在此边缘设备上运行，并在端口 80 上侦听 (标准 HTTP 端口)。默认情况下，虚拟机的入站端口处于阻止状态，因此你需要启用端口 80。端口是在网络安全组中启用的，所以你首先需要知道 VM 的网络安全组名称，可以使用以下命令查找：

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    复制 `Name` 字段的值。

1. 运行以下命令，将一条规则添加到网络安全组，以开放端口 80：

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    将 `<nsg name>` 替换为上一步中的网络安全组名称。

### 任务 - 管理 VM 以降低成本

1. 不使用 VM 时，应将其关闭。使用以下命令关闭 VM：

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    将 `<vm_name>` 替换为你的虚拟机名称。

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. 要重启 VM，请使用以下命令：

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    将 `<vm_name>` 替换为你的虚拟机名称。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->