alert("Тест на трезвость");
let test1 =prompt('1)Вы трезвы ? (по руссски с большой буквы)' , '');
if (test1=='Да'){
  alert('Зря, в ебанутое время живем...');
}else if(test1=='Нет'){
    alert('Ну вот и славно ');
}else {
    alert('Понятно, больше не наливаем');
}

import com.github.sarxos.webcam.Webcam;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.StreamingResponseBody;

import javax.imageio.ImageIO;
import java.awt.Dimension;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;

@RestController
public class VideoStreamController {

    private static final String BOUNDARY = "frame";

    @GetMapping(value = "/video-stream", produces = "multipart/x-mixed-replace; boundary=" + BOUNDARY)
    public StreamingResponseBody streamVideo() {
        Webcam webcam = Webcam.getDefault();
        if (webcam == null) {
            throw new IllegalStateException("Камера не найдена");
        }
        webcam.setViewSize(new Dimension(640, 480));
        if (!webcam.isOpen()) {
            webcam.open();
        }

        return outputStream -> {
            try {
                while (!Thread.currentThread().isInterrupted()) {
                    BufferedImage image = webcam.getImage();
                    if (image == null) continue;

                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    ImageIO.write(image, "jpg", baos);
                    byte[] imageBytes = baos.toByteArray();

                    String header = "--" + BOUNDARY + "\r\n" +
                            "Content-Type: image/jpeg\r\n" +
                            "Content-Length: " + imageBytes.length + "\r\n\r\n";

                    outputStream.write(header.getBytes(StandardCharsets.UTF_8));
                    outputStream.write(imageBytes);
                    outputStream.write("\r\n".getBytes(StandardCharsets.UTF_8));
                    outputStream.flush();

                    Thread.sleep(40); // ~25 кадров в секунду
                }
            } catch (Exception e) {
                // Клиент закрыл вкладку или оборвалось соединение
            }
        };
    }
}
