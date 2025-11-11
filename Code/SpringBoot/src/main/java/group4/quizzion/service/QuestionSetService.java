package group4.quizzion.service;

import group4.quizzion.error.QuestionSetNotFound;
import group4.quizzion.model.Question;
import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.Tag;
import group4.quizzion.repo.QuestionSetRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
public class QuestionSetService {

    private final QuestionSetRepo questionSetRepo;

    @Autowired
    public QuestionSetService(QuestionSetRepo questionSetRepo) {
        this.questionSetRepo = questionSetRepo;
    }

    public List<QuestionSet> findAllQuestionSet() {
        return questionSetRepo.findAll();
    }

    public List<QuestionSet> findAllPublicQuestionSet() {
        var allSets = questionSetRepo.findAll();
        allSets.removeIf(questionSet -> !questionSet.isPublic());
        return allSets;
    }

    public QuestionSet findQuestionSetById(Long id) {
        return questionSetRepo.findById(id)
                .orElseThrow(() -> new QuestionSetNotFound("Question Set by id " + id + " not found"));
    }

    public QuestionSet updateQuestionSet(QuestionSet questionSet) {
        return questionSetRepo.save(questionSet);
    }

    public void deleteQuestionSetById(Long id) {
        questionSetRepo.deleteById(id);
    }

    public Set<Tag> getQuestionSetTagsById(Long id) {
        return findQuestionSetById(id).getTags();
    }

    public void addQuestionInQuestionSet(Long id, Question question) {
        findQuestionSetById(id).addQuestion(question);
    }

    public void removeQuestionInQuestionSetById(Long setId, Long questionId) {
        QuestionSet questionSet = findQuestionSetById(setId);
        for (Question question : questionSet.getQuestions()) {
            if (question.getId().equals(questionId)) {
                questionSet.removeQuestion(question);
                break;
            }
        }
    }

    public void addTagToQuestionSet(Long id, Tag tag) {
        findQuestionSetById(id).addTag(tag);
    }

    public void removeTagFromQuestionSetById(Long setId, Long tagId) {
        QuestionSet questionSet = findQuestionSetById(setId);
        for (Tag tag : questionSet.getTags()) {
            if (tag.getId().equals(tagId)) {
                questionSet.removeTag(tag);
                break;
            }
        }
    }
}