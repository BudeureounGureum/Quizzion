
package group4.quizzion.repo;

import group4.quizzion.model.QuestionSet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface QuestionSetRepo extends JpaRepository<QuestionSet, Long> {
    List<QuestionSet> findByIsPublicTrue();
    List<QuestionSet> findTop5ByIsPublicTrueOrderByViewsDesc();
    List<QuestionSet> findByIsPublicTrueAndTitleContains(String title);
    @Query("""
            SELECT qs FROM QuestionSet qs
            LEFT JOIN qs.tags t
            WHERE qs.isPublic = true AND qs.title LIKE %:title%
            AND (CAST(:#{#tagIds.size()} AS int) = 0 OR t.id IN :tagIds)
            GROUP BY qs.id
            HAVING CAST(:#{#tagIds.size()} AS int) = 0 OR COUNT(DISTINCT t.id) = :#{#tagIds.size()}
            """)
    List<QuestionSet> searchPublicSetWithNameContainingAndWithAllTags(String title, List<Long> tagIds);
}