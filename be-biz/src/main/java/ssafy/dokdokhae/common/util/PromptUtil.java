package ssafy.dokdokhae.common.util;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import org.springframework.core.io.ClassPathResource;
import ssafy.dokdokhae.word.controller.request.WordInfoRequest;

public final class PromptUtil {

  public static String loadPrompt(WordInfoRequest request) throws IOException {

    ClassPathResource resource = new ClassPathResource("prompt.txt");
    try (InputStream inputStream = resource.getInputStream()) {
      String content = new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);

      return content
          .replace("{sentence}", request.sentence() == null ? "" : request.sentence())
          .replace("{word}", request.word());
    }
  }
}