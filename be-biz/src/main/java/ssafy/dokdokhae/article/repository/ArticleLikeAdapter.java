package ssafy.dokdokhae.article.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.List;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.ArticleLike;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.member.domain.Member;

@Repository
@RequiredArgsConstructor
public class ArticleLikeAdapter {
	private final ArticleLikeRepository articleLikeRepository;

	@Transactional
	public void likeArticle(Member member, Article article) {
		articleLikeRepository.findByMemberIdAndArticleId(member.getId(), article.getId())
			.ifPresent(like -> {
				throw new BizException(ARTICLE_ALREADY_LIKED);
			});

		ArticleLike articleLike = new ArticleLike(member, article);
		articleLikeRepository.save(articleLike);
	}

	@Transactional
	public void unlikeArticle(Member member, Article article) {
		ArticleLike articleLike = articleLikeRepository.findByMemberIdAndArticleId(member.getId(), article.getId())
			.orElseThrow(() -> new BizException(ARTICLE_LIKE_NOT_FOUND));

		articleLikeRepository.delete(articleLike);
	}

	public boolean existByMemberAndArticle(Member member, Article article) {
		return articleLikeRepository.findByMemberIdAndArticleId(member.getId(), article.getId()).isPresent();
	}

	public List<ArticleLike> findByMember(Member member) {
		return articleLikeRepository.findByMemberIdOrderByModifiedAtDesc(member.getId());
	}
}

