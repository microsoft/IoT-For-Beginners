# Chạy trình phát hiện trái cây của bạn ở biên

![Tổng quan bài học bằng hình vẽ ghi chú](../../../../../translated_images/vi/lesson-17.bc333c3c35ba8e42.webp)

> Hình vẽ ghi chú của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Video này tổng quan về cách chạy bộ phân loại hình ảnh trên các thiết bị IoT, chủ đề được đề cập trong bài học này.

[![Custom Vision AI trên Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Bài trắc nghiệm trước bài học

[Bài trắc nghiệm trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Giới thiệu

Trong bài học trước, bạn đã dùng bộ phân loại hình ảnh để phân loại trái cây chín và chưa chín, gửi hình ảnh được camera trên thiết bị IoT của bạn chụp qua Internet đến một dịch vụ đám mây. Những lần gọi này mất thời gian, tốn tiền và tùy thuộc vào loại dữ liệu hình ảnh bạn sử dụng, có thể ảnh hưởng đến quyền riêng tư.

Trong bài học này, bạn sẽ tìm hiểu cách chạy các mô hình học máy (ML) ở biên — trên các thiết bị IoT chạy trong mạng riêng của bạn thay vì trên đám mây. Bạn sẽ tìm hiểu những lợi ích và hạn chế của điện toán biên so với điện toán đám mây, cách triển khai mô hình AI của bạn lên biên và cách truy cập mô hình đó từ thiết bị IoT.

Trong bài học này, chúng ta sẽ đề cập đến:

* [Điện toán biên](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Đăng ký thiết bị IoT Edge](#register-an-iot-edge-device)
* [Thiết lập thiết bị IoT Edge](#set-up-an-iot-edge-device)
* [Xuất mô hình của bạn](#export-your-model)
* [Chuẩn bị vùng chứa để triển khai](#prepare-your-container-for-deployment)
* [Triển khai vùng chứa](#deploy-your-container)
* [Sử dụng thiết bị IoT Edge](#use-your-iot-edge-device)

## Điện toán biên

Điện toán biên là việc xử lý dữ liệu IoT bằng máy tính ở gần nơi dữ liệu được tạo ra nhất có thể. Thay vì xử lý trên đám mây, việc xử lý được chuyển đến biên của đám mây — mạng nội bộ của bạn.

![Sơ đồ kiến trúc thể hiện các dịch vụ Internet trên đám mây và các thiết bị IoT trong mạng cục bộ](../../../../../translated_images/vi/cloud-without-edge.b4da641f6022c95e.webp)

Trong các bài học trước, bạn đã có các thiết bị thu thập dữ liệu và gửi dữ liệu lên đám mây để phân tích, chạy các hàm không máy chủ hoặc mô hình AI trên đám mây.

![Sơ đồ kiến trúc thể hiện các thiết bị IoT trong mạng cục bộ kết nối với các thiết bị biên, và các thiết bị biên đó kết nối với đám mây](../../../../../translated_images/vi/cloud-with-edge.1e26462c62c126fe.webp)

Điện toán biên là việc chuyển một số dịch vụ đám mây khỏi đám mây sang các máy tính chạy trên cùng mạng với thiết bị IoT, chỉ giao tiếp với đám mây khi cần. Ví dụ: bạn có thể chạy các mô hình AI trên thiết bị biên để phân tích độ chín của trái cây và chỉ gửi dữ liệu phân tích trở lại đám mây, chẳng hạn như số lượng trái cây chín so với chưa chín.

✅ Hãy nghĩ về các ứng dụng IoT bạn đã xây dựng cho đến nay. Những phần nào của chúng có thể được chuyển ra biên?

### Ưu điểm

Ưu điểm của điện toán biên là:

1. **Tốc độ** - điện toán biên phù hợp với dữ liệu nhạy cảm về thời gian vì các hành động được thực hiện trên cùng mạng với thiết bị, thay vì phải gọi qua Internet. Điều này giúp đạt tốc độ cao hơn, vì mạng nội bộ có thể chạy nhanh hơn đáng kể so với kết nối Internet và dữ liệu chỉ phải di chuyển một quãng đường ngắn hơn nhiều.

    > 💁 Mặc dù cáp quang được sử dụng cho kết nối Internet cho phép dữ liệu truyền đi với tốc độ ánh sáng, dữ liệu vẫn có thể mất thời gian để đi vòng quanh thế giới đến các nhà cung cấp dịch vụ đám mây. Ví dụ: nếu bạn gửi dữ liệu từ châu Âu đến các dịch vụ đám mây ở Hoa Kỳ, dữ liệu cần ít nhất 28ms để đi qua Đại Tây Dương trong cáp quang, chưa tính thời gian để dữ liệu đến cáp xuyên Đại Tây Dương, chuyển đổi từ tín hiệu điện sang tín hiệu ánh sáng rồi chuyển ngược lại ở đầu bên kia, sau đó đi từ cáp quang đến nhà cung cấp dịch vụ đám mây.

    Điện toán biên cũng cần ít lưu lượng mạng hơn, giảm nguy cơ dữ liệu của bạn bị chậm lại do tắc nghẽn trên băng thông hạn chế của kết nối Internet.

1. **Khả năng truy cập từ xa** - điện toán biên hoạt động khi bạn có kết nối hạn chế hoặc không có kết nối, hoặc khi chi phí kết nối liên tục quá cao. Ví dụ: khi làm việc ở những khu vực xảy ra thảm họa nhân đạo, nơi cơ sở hạ tầng còn hạn chế, hoặc ở các quốc gia đang phát triển.

1. **Chi phí thấp hơn** - thực hiện việc thu thập, lưu trữ và phân tích dữ liệu cũng như kích hoạt hành động trên thiết bị biên giúp giảm mức sử dụng dịch vụ đám mây, từ đó có thể giảm tổng chi phí cho ứng dụng IoT của bạn. Gần đây, các thiết bị được thiết kế cho điện toán biên ngày càng phổ biến, chẳng hạn như các bo mạch tăng tốc AI như [Jetson Nano của NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), có thể chạy các tác vụ AI bằng phần cứng dựa trên GPU trên những thiết bị có giá dưới$100.

1. **Quyền riêng tư và bảo mật** - với điện toán biên, dữ liệu vẫn nằm trong mạng của bạn và không được tải lên đám mây. Cách này thường được ưu tiên đối với thông tin nhạy cảm và thông tin nhận dạng cá nhân, đặc biệt vì dữ liệu không cần được lưu trữ sau khi phân tích, giúp giảm đáng kể nguy cơ rò rỉ dữ liệu. Ví dụ gồm dữ liệu y tế và cảnh quay từ camera an ninh.

1. **Xử lý các thiết bị không an toàn** - nếu bạn có các thiết bị có lỗ hổng bảo mật đã biết mà bạn không muốn kết nối trực tiếp với mạng hoặc Internet, bạn có thể kết nối chúng với một mạng riêng, cùng với một thiết bị IoT Edge cổng kết nối. Thiết bị biên này cũng có thể kết nối với mạng rộng hơn hoặc Internet, đồng thời quản lý luồng dữ liệu theo cả hai chiều.

1. **Hỗ trợ các thiết bị không tương thích** - nếu bạn có các thiết bị không thể kết nối với IoT Hub, chẳng hạn như thiết bị chỉ có thể kết nối bằng HTTP hoặc chỉ có Bluetooth để kết nối, bạn có thể dùng thiết bị IoT Edge làm thiết bị cổng kết nối để chuyển tiếp thông báo đến IoT Hub.

✅ Hãy tìm hiểu thêm: Điện toán biên còn có những ưu điểm nào khác?

### Nhược điểm

Điện toán biên cũng có những nhược điểm khiến đám mây có thể là lựa chọn phù hợp hơn:

1. **Khả năng mở rộng và tính linh hoạt** - điện toán đám mây có thể điều chỉnh theo nhu cầu mạng và dữ liệu theo thời gian thực bằng cách tăng hoặc giảm số lượng máy chủ và các tài nguyên khác. Để bổ sung thêm máy tính biên, bạn cần tự thêm thiết bị theo cách thủ công.

1. **Độ tin cậy và khả năng phục hồi** - điện toán đám mây cung cấp nhiều máy chủ, thường ở nhiều địa điểm, để dự phòng và khôi phục sau thảm họa. Để đạt mức dự phòng tương tự ở biên cần đầu tư lớn và thực hiện nhiều công việc cấu hình.

1. **Bảo trì** - các nhà cung cấp dịch vụ đám mây đảm nhiệm việc bảo trì và cập nhật hệ thống.

✅ Hãy tìm hiểu thêm: Điện toán biên còn có những nhược điểm nào khác?

Nhược điểm của điện toán biên thực sự trái ngược với ưu điểm của việc sử dụng đám mây — bạn phải tự xây dựng và quản lý các thiết bị này thay vì dựa vào chuyên môn và quy mô của các nhà cung cấp dịch vụ đám mây.

Một số rủi ro được giảm thiểu nhờ chính đặc tính của điện toán biên. Ví dụ: nếu bạn có một thiết bị biên trong nhà máy để thu thập dữ liệu từ máy móc, bạn không cần cân nhắc một số tình huống khôi phục sau thảm họa. Nếu nhà máy bị mất điện thì bạn không cần thiết bị biên dự phòng, vì các máy móc tạo ra dữ liệu mà thiết bị biên xử lý cũng sẽ mất điện.

Đối với các hệ thống IoT, bạn thường sẽ muốn kết hợp điện toán đám mây và điện toán biên, tận dụng từng dịch vụ tùy theo nhu cầu của hệ thống, khách hàng và những người bảo trì hệ thống.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/vi/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge là một dịch vụ có thể giúp bạn chuyển khối lượng công việc từ đám mây ra biên. Bạn thiết lập một thiết bị làm thiết bị biên, rồi triển khai mã lên thiết bị biên đó từ đám mây. Điều này cho phép bạn kết hợp các khả năng của đám mây và biên.

> 🎓 *Khối lượng công việc* là thuật ngữ chỉ bất kỳ dịch vụ nào thực hiện một loại công việc nào đó, chẳng hạn như mô hình AI, ứng dụng hoặc hàm không máy chủ.

Ví dụ: bạn có thể huấn luyện bộ phân loại hình ảnh trên đám mây, rồi triển khai bộ phân loại đó từ đám mây lên một thiết bị biên. Sau đó, thiết bị IoT gửi hình ảnh đến thiết bị biên để phân loại, thay vì gửi hình ảnh qua Internet. Nếu cần triển khai phiên bản mới của mô hình, bạn có thể huấn luyện mô hình trên đám mây rồi dùng IoT Edge để cập nhật mô hình trên thiết bị biên lên phiên bản mới.

> 🎓 Phần mềm được triển khai lên IoT Edge được gọi là *mô-đun*. Theo mặc định, IoT Edge chạy các mô-đun giao tiếp với IoT Hub, chẳng hạn như mô-đun `edgeAgent` và `edgeHub` . Khi bạn triển khai bộ phân loại hình ảnh, bộ phân loại này sẽ được triển khai dưới dạng một mô-đun bổ sung.

IoT Edge được tích hợp vào IoT Hub, vì vậy bạn có thể quản lý các thiết bị biên bằng cùng dịch vụ dùng để quản lý thiết bị IoT, với cùng mức độ bảo mật.

IoT Edge chạy mã từ *các vùng chứa* - các ứng dụng độc lập chạy tách biệt với những ứng dụng khác trên máy tính của bạn. Khi chạy một vùng chứa, nó hoạt động như một máy tính riêng bên trong máy tính của bạn, với phần mềm, dịch vụ và ứng dụng riêng. Phần lớn thời gian, các vùng chứa không thể truy cập bất kỳ thứ gì trên máy tính của bạn, trừ khi bạn chọn chia sẻ những thứ như một thư mục với vùng chứa. Sau đó, vùng chứa cung cấp các dịch vụ thông qua một cổng mở để bạn có thể kết nối hoặc mở cổng đó cho mạng của mình.

![Yêu cầu web được chuyển hướng đến một vùng chứa](../../../../../translated_images/vi/container-web-browser.4ee81dd4f0d8838c.webp)

Ví dụ: bạn có thể chạy một trang web trong vùng chứa trên cổng 80, cổng HTTP mặc định, rồi mở cổng 80 trên máy tính của mình để truy cập trang web đó.

✅ Hãy tìm hiểu thêm: Đọc về vùng chứa và các dịch vụ như Docker hoặc Moby.

Bạn có thể dùng Custom Vision để tải các bộ phân loại hình ảnh xuống và triển khai chúng dưới dạng vùng chứa, chạy trực tiếp trên thiết bị hoặc triển khai thông qua IoT Edge. Khi chạy trong vùng chứa, chúng có thể được truy cập bằng cùng REST API như phiên bản đám mây, nhưng điểm cuối sẽ trỏ đến thiết bị Edge đang chạy vùng chứa.

## Đăng ký thiết bị IoT Edge

Để sử dụng thiết bị IoT Edge, thiết bị đó cần được đăng ký trong IoT Hub.

### Tác vụ - đăng ký thiết bị IoT Edge

1. Tạo một IoT Hub trong nhóm tài nguyên `fruit-quality-detector` resource group. Đặt cho nó một tên duy nhất dựa trên `fruit-quality-detector`.

1. Đăng ký một thiết bị IoT Edge có tên `fruit-quality-detector-edge` trong IoT Hub của bạn. Lệnh thực hiện việc này tương tự lệnh dùng để đăng ký thiết bị không phải Edge, ngoại trừ việc bạn truyền cờ `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Thay `<hub_name>` bằng tên IoT Hub của bạn.

1. Lấy chuỗi kết nối của thiết bị bằng lệnh sau:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Thay `<hub_name>` bằng tên IoT Hub của bạn.

    Take a copy of the connection string that is shown in the output.

## Thiết lập thiết bị IoT Edge

Sau khi tạo đăng ký thiết bị biên trong IoT Hub, bạn có thể thiết lập thiết bị biên.

### Tác vụ - Cài đặt và khởi động IoT Edge Runtime

**IoT Edge runtime chỉ chạy các vùng chứa Linux.** Có thể chạy IoT Edge runtime trên Linux hoặc trên Windows bằng máy ảo Linux.

* Nếu bạn dùng Raspberry Pi làm thiết bị IoT, thiết bị này chạy phiên bản Linux được hỗ trợ và có thể lưu trữ IoT Edge runtime. Hãy làm theo hướng dẫn [cài đặt Azure IoT Edge cho Linux trên Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) để cài đặt IoT Edge và thiết lập chuỗi kết nối.

    > 💁 Hãy nhớ rằng Raspberry Pi OS là một biến thể của Debian Linux.

* Nếu không dùng Raspberry Pi mà có máy tính Linux, bạn có thể chạy IoT Edge runtime. Hãy làm theo hướng dẫn [cài đặt Azure IoT Edge cho Linux trên Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) để cài đặt IoT Edge và thiết lập chuỗi kết nối.

* Nếu dùng Windows, bạn có thể cài đặt IoT Edge runtime trong máy ảo Linux bằng cách làm theo phần [cài đặt và khởi động IoT Edge runtime trong hướng dẫn bắt đầu nhanh triển khai mô-đun IoT Edge đầu tiên lên thiết bị Windows trên Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Bạn có thể dừng khi đến phần *Triển khai mô-đun* .

* Nếu dùng macOS, bạn có thể tạo một máy ảo (VM) trên đám mây để dùng làm thiết bị IoT Edge. Đây là những máy tính bạn có thể tạo trên đám mây và truy cập qua Internet. Bạn có thể tạo một máy ảo Linux đã cài đặt IoT Edge. Hãy làm theo hướng dẫn [tạo máy ảo chạy IoT Edge](vm-iotedge.md) để biết cách thực hiện.

## Xuất mô hình của bạn

Để chạy bộ phân loại ở biên, bạn cần xuất bộ phân loại đó từ Custom Vision. Custom Vision có thể tạo hai loại mô hình — mô hình tiêu chuẩn và mô hình gọn nhẹ. Mô hình gọn nhẹ sử dụng nhiều kỹ thuật khác nhau để giảm kích thước, giúp mô hình đủ nhỏ để tải xuống và triển khai trên các thiết bị IoT.

Khi tạo bộ phân loại hình ảnh, bạn đã dùng miền *Food* , một phiên bản mô hình được tối ưu hóa để huấn luyện bằng hình ảnh thực phẩm. Trong Custom Vision, bạn có thể thay đổi miền của dự án, dùng dữ liệu huấn luyện để huấn luyện một mô hình mới với miền mới. Tất cả các miền được Custom Vision hỗ trợ đều có phiên bản tiêu chuẩn và gọn nhẹ.

### Tác vụ - huấn luyện mô hình bằng miền Food (gọn nhẹ) domain

1. Mở cổng Custom Vision tại [CustomVision.ai](https://customvision.ai) và đăng nhập nếu bạn chưa mở sẵn. Sau đó mở `fruit-quality-detector` dự án của bạn.

1. Chọn nút **Settings** biểu tượng (biểu tượng ⚙)

1. Trong danh sách *Domains* , chọn *Food (gọn nhẹ)*

1. Trong *Khả năng xuất*, đảm bảo *Các nền tảng cơ bản (Tensorflow, CoreML, ONNX, ...)* được chọn.

1. Ở cuối trang Settings, chọn **Lưu thay đổi**.

1. Huấn luyện lại mô hình bằng nút **Train** và chọn *Huấn luyện nhanh*.

### Nhiệm vụ - xuất mô hình

Sau khi mô hình được huấn luyện, cần xuất mô hình dưới dạng một container.

1. Chọn thẻ **Hiệu suất** và tìm phiên bản mới nhất được huấn luyện bằng miền compact.

1. Chọn nút **Xuất** ở phía trên.

1. Chọn **DockerFile**, sau đó chọn phiên bản phù hợp với thiết bị edge của bạn:

    * Nếu đang chạy IoT Edge trên máy tính Linux, máy tính Windows hoặc Máy ảo, hãy chọn phiên bản *Linux* .
    * Nếu đang chạy IoT Edge trên Raspberry Pi, hãy chọn phiên bản *ARM (Raspberry Pi 3)* .

    > 🎓 Docker là một trong những công cụ phổ biến nhất để quản lý container, còn DockerFile là tập hợp các hướng dẫn về cách thiết lập container.

1. Chọn **Xuất** để Custom Vision tạo các tệp phù hợp, sau đó **Tải xuống** để tải chúng xuống dưới dạng tệp zip.

1. Lưu các tệp vào máy tính, sau đó giải nén thư mục.

## Chuẩn bị container để triển khai

![Container được tạo rồi đẩy lên một sổ đăng ký container, sau đó được triển khai từ sổ đăng ký container đến thiết bị edge bằng IoT Edge](../../../../../translated_images/vi/container-edge-flow.c246050dd60ceefd.webp)

Sau khi tải mô hình xuống, bạn cần đóng gói mô hình thành container rồi đẩy container lên sổ đăng ký container — một địa điểm trực tuyến để lưu trữ container. IoT Edge sau đó có thể tải container từ sổ đăng ký xuống và đưa lên thiết bị của bạn.

![Logo Azure Container Registry](../../../../../translated_images/vi/azure-container-registry-logo.09494206991d4b29.webp)

Sổ đăng ký container bạn sẽ dùng trong bài học này là Azure Container Registry. Đây không phải dịch vụ miễn phí, vì vậy để tiết kiệm chi phí, hãy nhớ [dọn dẹp dự án](../../../clean-up.md) khi hoàn tất.

> 💁 Bạn có thể xem chi phí sử dụng Azure Container Registry trên [trang định giá Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Nhiệm vụ - cài đặt Docker

Để tạo và triển khai bộ phân loại, bạn có thể cần cài đặt [Docker](https://www.docker.com/).

Bạn chỉ cần làm việc này nếu định tạo container trên một thiết bị khác với thiết bị đã cài IoT Edge — Docker đã được cài đặt trong quá trình cài IoT Edge.

1. Nếu tạo container Docker trên một thiết bị khác với thiết bị IoT Edge, hãy làm theo hướng dẫn cài đặt Docker trên [trang cài đặt Docker](https://www.docker.com/products/docker-desktop) để cài Docker Desktop hoặc Docker Engine. Đảm bảo Docker đang chạy sau khi cài đặt.

### Nhiệm vụ - tạo tài nguyên sổ đăng ký container

1. Chạy lệnh sau từ Terminal hoặc dấu nhắc lệnh để tạo tài nguyên Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Thay `<Container registry name>` bằng một tên duy nhất cho sổ đăng ký container, chỉ dùng chữ cái và chữ số. Tên này có thể dựa trên `fruitqualitydetector`. Tên này sẽ trở thành một phần của URL dùng để truy cập sổ đăng ký container, nên phải là duy nhất trên toàn cầu.

1. Đăng nhập vào Azure Container Registry bằng lệnh sau:

    ```sh
    az acr login --name <Container registry name>
    ```

    Thay `<Container registry name>` bằng tên bạn đã dùng cho sổ đăng ký container.

1. Đặt sổ đăng ký container ở chế độ quản trị để có thể tạo mật khẩu bằng lệnh sau:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Thay `<Container registry name>` bằng tên bạn đã dùng cho sổ đăng ký container.

1. Tạo mật khẩu cho sổ đăng ký container bằng lệnh sau:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Thay `<Container registry name>` bằng tên bạn đã dùng cho sổ đăng ký container.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Nhiệm vụ - tạo container

Thứ bạn tải xuống từ Custom Vision là một DockerFile chứa các hướng dẫn về cách tạo container, cùng với mã ứng dụng sẽ chạy bên trong container để lưu trữ mô hình Custom Vision của bạn và một REST API để gọi mô hình. Bạn có thể dùng Docker để tạo container có thẻ từ DockerFile, sau đó đẩy container lên sổ đăng ký container.

> 🎓 Container được gắn thẻ để xác định tên và phiên bản. Khi cần cập nhật container, bạn có thể tạo lại container với cùng thẻ nhưng phiên bản mới hơn.

1. Mở terminal hoặc dấu nhắc lệnh và chuyển đến thư mục mô hình đã giải nén mà bạn tải xuống từ Custom Vision.

1. Chạy lệnh sau để tạo và gắn thẻ cho image:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Thay `<platform>` bằng nền tảng mà container này sẽ chạy trên đó. Nếu chạy IoT Edge trên Raspberry Pi, hãy đặt giá trị này thành `linux/armhf`, nếu không thì đặt thành `linux/amd64`.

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

### Nhiệm vụ - đẩy container lên sổ đăng ký container

1. Dùng lệnh sau để đẩy container lên sổ đăng ký container:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Thay `<Container registry name>` bằng tên bạn đã dùng cho sổ đăng ký container.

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

1. Để xác minh thao tác đẩy, bạn có thể liệt kê các container trong sổ đăng ký bằng lệnh sau:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Thay `<Container registry name>` bằng tên bạn đã dùng cho sổ đăng ký container.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Bạn sẽ thấy bộ phân loại của mình được liệt kê trong kết quả.

## Triển khai container

Giờ đây, container của bạn có thể được triển khai lên thiết bị IoT Edge. Để triển khai, bạn cần xác định một deployment manifest — tài liệu JSON liệt kê các mô-đun sẽ được triển khai lên thiết bị edge.

### Nhiệm vụ - tạo deployment manifest

1. Tạo một tệp mới có tên `deployment.json` ở đâu đó trên máy tính của bạn.

1. Thêm nội dung sau vào tệp này:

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

    > 💁 Bạn có thể tìm thấy tệp này trong thư mục [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Từ thư mục chứa deployment manifest, chạy lệnh sau:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Thay `<hub_name>` bằng tên IoT Hub của bạn.

    The image classifier module will be deployed to your edge device.

### Nhiệm vụ - xác minh bộ phân loại đang chạy

1. Kết nối với thiết bị IoT Edge:

    * Nếu dùng Raspberry Pi để chạy IoT Edge, hãy kết nối bằng SSH từ terminal hoặc qua phiên SSH từ xa trong VS Code
    * Nếu chạy IoT Edge trong container Linux trên Windows, hãy làm theo các bước trong [hướng dẫn xác minh cấu hình thành công](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) để kết nối với thiết bị IoT Edge.
    * Nếu chạy IoT Edge trên máy ảo, bạn có thể SSH vào máy bằng `adminUsername` và `password` mà bạn đã thiết lập khi tạo máy ảo, đồng thời dùng địa chỉ IP hoặc tên DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Hoặc:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Nhập mật khẩu khi được yêu cầu

1. Sau khi kết nối, chạy lệnh sau để lấy danh sách các mô-đun IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Có thể bạn cần chạy lệnh này bằng `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Kiểm tra nhật ký của mô-đun Image classifier bằng lệnh sau:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Có thể bạn cần chạy lệnh này bằng `sudo`.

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

### Nhiệm vụ - kiểm thử bộ phân loại hình ảnh

1. Bạn có thể dùng CURL để kiểm thử bộ phân loại hình ảnh bằng địa chỉ IP hoặc tên máy chủ của máy tính đang chạy tác tử IoT Edge. Tìm địa chỉ IP:

    * Nếu bạn đang dùng cùng máy tính chạy IoT Edge, bạn có thể dùng `localhost` làm tên máy chủ.
    * Nếu đang dùng máy ảo, bạn có thể dùng địa chỉ IP hoặc tên DNS của máy ảo
    * Nếu không, bạn có thể lấy địa chỉ IP của máy đang chạy IoT Edge:
      * Trên Windows 10, hãy làm theo [hướng dẫn tìm địa chỉ IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Trên macOS, hãy làm theo [hướng dẫn tìm địa chỉ IP trên máy Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Trên Linux, hãy xem phần tìm địa chỉ IP riêng trong [hướng dẫn tìm địa chỉ IP trên Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Bạn có thể kiểm thử container bằng một tệp cục bộ bằng cách chạy lệnh curl sau:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Thay `<IP address or name>` bằng địa chỉ IP hoặc tên máy chủ của máy tính đang chạy IoT Edge. Thay `<file_Name>` bằng tên tệp cần kiểm thử.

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

    > 💁 Ở đây không cần cung cấp khóa dự đoán, vì thao tác này không sử dụng tài nguyên Azure. Thay vào đó, bảo mật sẽ được thiết lập trên mạng nội bộ dựa theo nhu cầu bảo mật nội bộ, thay vì dựa vào điểm cuối công khai và khóa API.

## Sử dụng thiết bị IoT Edge

Giờ đây Image Classifier đã được triển khai lên thiết bị IoT Edge, bạn có thể sử dụng nó từ thiết bị IoT của mình.

### Nhiệm vụ - sử dụng thiết bị IoT Edge

Làm theo hướng dẫn phù hợp để phân loại hình ảnh bằng bộ phân loại IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer.md)

### Huấn luyện lại mô hình

Một nhược điểm của việc chạy bộ phân loại hình ảnh trên IoT Edge là chúng không được kết nối với dự án Custom Vision của bạn. Nếu xem thẻ **Dự đoán** trong Custom Vision, bạn sẽ không thấy những hình ảnh đã được phân loại bằng bộ phân loại chạy trên Edge.

Đây là hành vi được mong đợi — hình ảnh không được gửi lên đám mây để phân loại, vì vậy chúng sẽ không có sẵn trên đám mây. Một ưu điểm của IoT Edge là quyền riêng tư, đảm bảo hình ảnh không rời khỏi mạng của bạn; một ưu điểm khác là có thể làm việc ngoại tuyến, không cần tải hình ảnh lên khi thiết bị không có kết nối Internet. Nhược điểm là việc cải thiện mô hình — bạn cần triển khai một cách khác để lưu trữ hình ảnh, sau đó có thể phân loại lại chúng theo cách thủ công nhằm cải thiện và huấn luyện lại bộ phân loại hình ảnh.

✅ Hãy nghĩ cách tải hình ảnh lên để huấn luyện lại bộ phân loại.

---

## 🚀 Thử thách

Chạy mô hình AI trên thiết bị edge có thể nhanh hơn chạy trên đám mây vì chặng truyền qua mạng ngắn hơn. Tuy nhiên, cũng có thể chậm hơn vì phần cứng chạy mô hình có thể không mạnh bằng đám mây.

Hãy đo thời gian và so sánh xem lời gọi đến thiết bị edge nhanh hay chậm hơn lời gọi đến đám mây. Hãy nghĩ về các lý do giải thích sự khác biệt, hoặc việc không có khác biệt. Tìm hiểu các cách chạy mô hình AI trên edge nhanh hơn bằng phần cứng chuyên dụng.

## Câu đố sau bài học

[Câu đố sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Ôn tập & tự học

* Đọc thêm về container trên [trang ảo hóa cấp hệ điều hành trên Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Đọc thêm về điện toán edge, đặc biệt là cách 5G có thể giúp mở rộng điện toán edge trong [bài viết Điện toán edge là gì và tại sao nó quan trọng? trên NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Tìm hiểu thêm về cách chạy dịch vụ AI trong IoT Edge qua tập [tìm hiểu cách dùng Azure IoT Edge với dịch vụ AI dựng sẵn trên Edge để nhận diện ngôn ngữ trong chương trình Learn Live trên Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Bài tập

[Chạy các dịch vụ khác trên edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->