package ssafy.dokdokhae.article.controller.request;

import java.util.List;

public record AutosaveArticleRequest(
	List<AutosaveData> autosave
) {

	public record AutosaveData(
		Integer sentenceId,
		String userTranslation
	) {
	}
}
