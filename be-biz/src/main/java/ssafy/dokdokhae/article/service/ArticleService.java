package ssafy.dokdokhae.article.service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.controller.request.AutosaveArticleRequest;
import ssafy.dokdokhae.article.controller.response.ArticleDetailGetResponse;
import ssafy.dokdokhae.article.controller.response.ArticleEvaluationGetResponse;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.ArticleLike;
import ssafy.dokdokhae.article.domain.AutosaveArticle;
import ssafy.dokdokhae.article.domain.AutosaveSentence;
import ssafy.dokdokhae.article.domain.Evaluate;
import ssafy.dokdokhae.article.domain.SentenceBookmark;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.ArticleLikeAdapter;
import ssafy.dokdokhae.article.repository.AutosaveArticleRepository;
import ssafy.dokdokhae.article.repository.EvaluateAdapter;
import ssafy.dokdokhae.article.repository.SentenceBookmarkAdapter;
import ssafy.dokdokhae.article.service.dto.ArticleDto;
import ssafy.dokdokhae.common.redis.UserEventPublisher;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ArticleService {
	private final ArticleLikeAdapter articleLikeAdapter;
	private final SentenceBookmarkAdapter sentenceBookmarkAdapter;
	private final ArticleAdapter articleAdapter;
	private final EvaluateAdapter evaluateAdapter;
	private final UserEventPublisher userEventPublisher;
	private final AutosaveArticleRepository autosaveArticleRepository;

	public ArticleDetailGetResponse getArticleDetail(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		boolean articleLike = articleLikeAdapter.existByMemberAndArticle(member, article);
		boolean articleRead = evaluateAdapter.existByMemberAndArticle(member, article);

		Set<Integer> likedSentenceIds = sentenceBookmarkAdapter.findAllByMemberAndArticle(member, article).stream()
			.map(SentenceBookmark::getSentenceId)
			.collect(Collectors.toSet());

		Optional<AutosaveArticle> optionalAutosave =
			autosaveArticleRepository.findByMemberIdAndArticleId(member.getId(), article.getId());

		AutosaveArticle autosaveArticle = optionalAutosave.orElse(null);

		userEventPublisher.publishUserEvent(member.getId(), article.getId(), "OPEN", Instant.now());
		return ArticleDetailGetResponse.of(article, autosaveArticle, articleLike, articleRead, likedSentenceIds);
	}

	@Transactional(readOnly = true)
	public List<ArticleDto> getLikeArticles(Member member) {
		List<ArticleDto> articleDtos = new ArrayList<>();

		List<ArticleLike> articleLikes = articleLikeAdapter.findByMember(member);
		for(ArticleLike articleLike : articleLikes) {
			Article article = articleAdapter.findById(articleLike.getArticleId());
			boolean articleRead = evaluateAdapter.existByMemberAndArticle(member, article);
			articleDtos.add(ArticleDto.of(article, true, articleRead));
		}

		return articleDtos;
	}

	@Transactional(readOnly = true)
	public List<ArticleDto> searchArticles(Member member, String keyword) {
		List<ArticleDto> articleDtos = new ArrayList<>();

		List<Article> articles = articleAdapter.findByKeyword(keyword);

		Set<String> articleLikes = articleLikeAdapter.findByMember(member)
			.stream()
			.map(ArticleLike::getArticleId)
			.collect(Collectors.toSet());

		Set<String> evaluates = evaluateAdapter.findByMember(member)
			.stream()
			.map(Evaluate::getArticleId)
			.collect(Collectors.toSet());

		for(Article article : articles) {
			boolean articleLike = articleLikes.contains(article.getId());
			boolean articleRead = evaluates.contains(article.getId());
			articleDtos.add(ArticleDto.of(article, articleLike, articleRead));
		}
		return articleDtos;
	}

	@Transactional(readOnly = true)
	public List<ArticleDto> getReadArticles(Member member) {
		List<ArticleDto> articleDtos = new ArrayList<>();

		List<Evaluate> evaluates = evaluateAdapter.findByMember(member);
		for(Evaluate evaluate : evaluates) {
			Article article = articleAdapter.findById(evaluate.getArticleId());
			boolean articleLike = articleLikeAdapter.existByMemberAndArticle(member, article);
			articleDtos.add(ArticleDto.of(article, articleLike, true));
		}

		return articleDtos;
	}

	@Transactional(readOnly = true)
	public ArticleEvaluationGetResponse getArticleEvaluation(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);

		Evaluate evaluate = evaluateAdapter.findByMemberAndArticle(member, article);
		Set<Integer> likedSentenceIds = sentenceBookmarkAdapter.findAllByMemberAndArticle(member, article)
			.stream()
			.map(SentenceBookmark::getSentenceId)
			.collect(Collectors.toSet());

		return ArticleEvaluationGetResponse.of(evaluate, article, likedSentenceIds);
	}

	@Transactional
	public void autosaveArticle(Member member, String articleId, AutosaveArticleRequest request) {
		Article article = articleAdapter.findById(articleId);

		List<AutosaveSentence> newSentences = request.autosave().stream()
			.map(data -> new AutosaveSentence(data.sentenceId(), data.userTranslation()))
			.toList();

		Optional<AutosaveArticle> existingAutosave = autosaveArticleRepository.findByMemberIdAndArticleId(member.getId(), article.getId());

		if (existingAutosave.isPresent()) {
			AutosaveArticle autosaveToUpdate = existingAutosave.get();
			autosaveToUpdate.updateSentences(newSentences);
			autosaveArticleRepository.save(autosaveToUpdate);
		} else {
			AutosaveArticle newAutosave = AutosaveArticle.builder()
				.memberId(member.getId())
				.articleId(article.getId())
				.autosaveSentences(newSentences)
				.createdAt(Instant.now())
				.build();
			autosaveArticleRepository.save(newAutosave);
		}
	}

	public List<ArticleDto> getAutosaveArticles(Member member) {
		List<ArticleDto> articleDtos = new ArrayList<>();
		List<AutosaveArticle> autosaveArticles = autosaveArticleRepository.findAllByMemberId(member.getId());
		Set<String> evaluatedArticleIds = evaluateAdapter.findByMember(member).stream()
			.map(Evaluate::getArticleId)
			.collect(Collectors.toSet());

		for(AutosaveArticle autosaveArticle : autosaveArticles) {
			Article article = articleAdapter.findById(autosaveArticle.getArticleId());
			boolean articleLike = articleLikeAdapter.existByMemberAndArticle(member, article);
			if(evaluatedArticleIds.contains(article.getId())) {
				continue;
			}
			articleDtos.add(ArticleDto.of(article, articleLike, false));
		}

		return articleDtos;
	}
}
