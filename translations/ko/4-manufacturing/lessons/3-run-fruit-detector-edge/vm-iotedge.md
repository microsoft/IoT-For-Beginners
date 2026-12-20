# IoT Edge를 실행하는 가상 머신 만들기

Azure에서는 원하는 방식으로 구성하고 자체 소프트웨어를 실행할 수 있는 클라우드 컴퓨터인 가상 머신을 만들 수 있습니다.

> 💁 가상 머신에 관한 자세한 내용은 [Wikipedia의 가상 머신 페이지](https://wikipedia.org/wiki/Virtual_machine).

## 작업 - IoT Edge 가상 머신 설정

1. Azure IoT Edge가 이미 사전 설치된 VM을 만들려면 다음 명령을 실행하세요:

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

    다음을 바꾸세요 `<vm_name>` 을 이 가상 머신의 이름으로 바꾸세요. 이 이름은 전 세계적으로 고유해야 하므로, `fruit-quality-detector-vm-` 뒤에 본인 이름이나 다른 값을 붙이는 식으로 지정하세요.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. 이미지 분류기를 호출하려면 VM의 IP 주소나 DNS 이름이 필요합니다. 다음 명령을 실행하여 확인하세요:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    다음 중 하나의 `PublicIps` 필드 또는 `Fqdns` 필드의 값을 복사하세요.

1. VM을 사용하면 요금이 발생합니다. 이 글을 작성할 당시 DS1 VM의 비용은 시간당 약 $0.06입니다. 비용을 줄이려면 VM을 사용하지 않을 때는 종료하고, 이 프로젝트를 마친 후에는 삭제해야 합니다.

    매일 특정 시간에 VM이 자동으로 종료되도록 구성할 수 있습니다. 이렇게 하면 종료하는 것을 잊어도 자동 종료 시점까지의 요금만 청구됩니다. 다음 명령을 사용하여 설정하세요:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    다음을 바꾸세요 `<vm_name>` 을 가상 머신의 이름으로 바꾸세요.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. 이미지 분류기는 이 엣지 디바이스에서 포트 80을 수신 대기하며 실행됩니다 (표준 HTTP 포트). 기본적으로 가상 머신에서는 인바운드 포트가 차단되어 있으므로 포트 80을 활성화해야 합니다. 포트는 네트워크 보안 그룹에서 활성화하므로, 먼저 다음 명령을 실행하여 VM의 네트워크 보안 그룹 이름을 확인해야 합니다:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    값을 복사하세요: `Name` 필드의 값입니다.

1. 다음 명령을 실행하여 네트워크 보안 그룹에 포트 80을 여는 규칙을 추가하세요:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    다음을 바꾸세요 `<nsg name>` 를 이전 단계에서 확인한 네트워크 보안 그룹 이름으로 바꾸세요.

### 작업 - 비용 절감을 위한 VM 관리

1. VM을 사용하지 않을 때는 종료해야 합니다. VM을 종료하려면 다음 명령을 사용하세요:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    다음을 바꾸세요 `<vm_name>` 을 가상 머신의 이름으로 바꾸세요.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM을 다시 시작하려면 다음 명령을 사용하세요:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    다음을 바꾸세요 `<vm_name>` 을 가상 머신의 이름으로 바꾸세요.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->