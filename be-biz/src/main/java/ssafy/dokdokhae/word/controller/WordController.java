package ssafy.dokdokhae.word.controller;

import java.io.IOException;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.word.controller.request.WordInfoRequest;
import ssafy.dokdokhae.word.domain.service.WordService;
import ssafy.dokdokhae.word.domain.service.response.WordResponse;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/biz/v1/word")
public class WordController {

  private final WordService wordService;

  @GetMapping
  public ApiSuccessResponse<?> wordInterpret(@RequestBody WordInfoRequest request) throws IOException {
    WordResponse response = wordService.wordInterpret(request);
    return ApiSuccessResponse.of(response);
  }
}
