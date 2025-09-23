package ssafy.dokdokhae.word.domain.service.response;


import com.fasterxml.jackson.annotation.JsonProperty;

public record WordResponse(
    @JsonProperty("word") String word,
    @JsonProperty("meaning") String meaning,
    @JsonProperty("pos") String pos
) {

}