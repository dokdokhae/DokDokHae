package ssafy.dokdokhae.word.domain.service.response;

import java.util.List;

public record WordCacheResponse(
    List<String> meanings,
    List<String> pos
) {

}
