package group4.quizzion.repo;

import group4.quizzion.model.QuestionSet;
import org.springframework.data.jpa.repository.JpaRepository;


public interface QuestionSetRepo extends JpaRepository<QuestionSet, Long> {

}