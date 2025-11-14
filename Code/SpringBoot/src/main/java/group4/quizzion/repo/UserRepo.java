package group4.quizzion.repo;

import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepo extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    List<QuestionSet> findByIdAndCreatedQuestionSetIsPublicTrue(Long id);
    List<User> findByUsernameContains(String username);
}