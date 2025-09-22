package ssafy.dokdokhae.common.util;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.springframework.core.io.ClassPathResource;

public final class PromptUtil {

  public static String loadPrompt() throws IOException {
    ClassPathResource resource = new ClassPathResource("prompt.txt");
    Path path = resource.getFile().toPath();
    return Files.readString(path);
  }
}