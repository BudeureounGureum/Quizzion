package group4.quizzion.service;

import group4.quizzion.error.QuestionNotFoundException;
import group4.quizzion.model.Question;
import group4.quizzion.repo.QuestionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuestionService {

    private final QuestionRepo questionRepo;

    @Autowired
    public QuestionService(QuestionRepo questionRepo) {
        this.questionRepo = questionRepo;
    }

    public List<Question> findAllQuestions() {
        return questionRepo.findAll();
    }

    public Question findQuestionById(Long id) {
        return questionRepo.findById(id)
                .orElseThrow(() -> new QuestionNotFoundException("Question by id " + id + " not found"));
    }

    public Question addQuestion(Question question) {
        return questionRepo.save(question);
    }

    public Question updateQuestion(Question question) {
        Question existingQuestion = findQuestionById(question.getId());
        if(question.getWording() != null) existingQuestion.setWording(question.getWording());
        if(question.getAnswer() != null) existingQuestion.setAnswer(question.getAnswer());
        if(question.getQuestionType() != null) existingQuestion.setQuestionType(question.getQuestionType());
        return questionRepo.save(existingQuestion);
    }

    public void deleteQuestionById(Long id) {
        questionRepo.deleteById(id);
    }
}