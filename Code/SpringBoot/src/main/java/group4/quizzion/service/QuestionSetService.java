package group4.quizzion.service;

import group4.quizzion.dto.QuestionSetDTO;
import group4.quizzion.error.QuestionSetNotFound;
import group4.quizzion.model.Question;
import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.Tag;
import group4.quizzion.repo.QuestionSetRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
public class QuestionSetService {

    private final QuestionSetRepo questionSetRepo;
    private final UserService userService;
    private final QuestionService questionService;
    private final TagService tagService;

    @Autowired
    public QuestionSetService(QuestionSetRepo questionSetRepo, @Lazy UserService userService, @Lazy QuestionService questionService, @Lazy TagService tagService) {
        this.questionSetRepo = questionSetRepo;
        this.userService = userService;
        this.questionService = questionService;
        this.tagService = tagService;
    }

    public List<QuestionSet> findAllQuestionSet() {
        return questionSetRepo.findAll();
    }

    public List<QuestionSet> findAllPublicQuestionSet() {
        return questionSetRepo.findByIsPublicTrue();
    }

    public QuestionSet findQuestionSetById(Long id) {
        return questionSetRepo.findById(id)
                .orElseThrow(() -> new QuestionSetNotFound("Question Set by id " + id + " not found"));
    }

    public QuestionSetDTO findQuestionSetDTOById(Long id) {
        return new QuestionSetDTO(findQuestionSetById(id));
    }

    public QuestionSetDTO addQuestionSet(QuestionSetDTO newSetData) {
        QuestionSet newSet = new QuestionSet(newSetData);
        newSet.setCreator(userService.getFullUserById(newSetData.getIdCreator()));
        return new QuestionSetDTO(questionSetRepo.save(newSet));
    }

    public QuestionSetDTO updateQuestionSet(QuestionSetDTO questionSetDTO) {
        QuestionSet oldSet = findQuestionSetById(questionSetDTO.getId());
        if(questionSetDTO.getTitle() != null) oldSet.setTitle(questionSetDTO.getTitle());
        if(questionSetDTO.getLesson() != null) oldSet.setLesson(questionSetDTO.getLesson());
        if(questionSetDTO.getIsPublic() != null) oldSet.setIsPublic(questionSetDTO.getIsPublic());
        if(questionSetDTO.getViews() != null) oldSet.setViews(questionSetDTO.getViews());
        if(questionSetDTO.getIdCreator() != null){
            oldSet.setCreator(userService.getFullUserById(questionSetDTO.getIdCreator()));
        }
        questionSetRepo.save(oldSet);
        return new QuestionSetDTO(questionSetRepo.save(oldSet));
    }

    public void deleteQuestionSetById(Long id) {
        questionSetRepo.deleteById(id);
    }

    public Set<Tag> getQuestionSetTagsById(Long id) {
        return findQuestionSetById(id).getTags();
    }

    public QuestionSetDTO addOneViewToQuestionSetById(Long id) {
        QuestionSet questionSet = findQuestionSetById(id);
        questionSet.incrementNombreDeVues();
        questionSetRepo.save(questionSet);
        return new QuestionSetDTO(questionSet);
    }

    public Question addQuestionInQuestionSet(Long setId, Long questionId) {
        QuestionSet questionSet = findQuestionSetById(setId);
        Question question = questionService.findQuestionById(questionId);
        questionSet.addQuestion(question);
        question.setQuestionSet(questionSet);
        questionSetRepo.save(questionSet);
        return question;
    }

    public void removeQuestionInQuestionSetById(Long setId, Long questionId) {
        QuestionSet questionSet = findQuestionSetById(setId);
        for (Question question : questionSet.getQuestions()) {
            if (question.getId().equals(questionId)) {
                questionSet.removeQuestion(question);
                question.setQuestionSet(null);
                questionSetRepo.save(questionSet);
                break;
            }
        }
    }

    public Tag addTagToQuestionSet(Long setId, Long tagId) {
        QuestionSet questionSet = findQuestionSetById(setId);
        Tag tag = tagService.findTagById(tagId);
        questionSet.addTag(tag);
        questionSetRepo.save(questionSet);
        return tag;
    }

    public void removeTagFromQuestionSetById(Long setId, Long tagId) {
        QuestionSet questionSet = findQuestionSetById(setId);
        for (Tag tag : questionSet.getTags()) {
            if (tag.getId().equals(tagId)) {
                questionSet.removeTag(tag);
                questionSetRepo.save(questionSet);
                break;
            }
        }
    }

    public List<QuestionSetDTO> getTop5PopularQuestionSets() {
        return questionSetRepo.findTop5ByIsPublicTrueOrderByViewsDesc()
                .stream().map(QuestionSetDTO::new).toList();
    }


    public List<QuestionSetDTO> searchPublicQuestionSetsByTitle(String title) {
        return questionSetRepo.findByIsPublicTrueAndTitleContains(title)
                .stream().map(QuestionSetDTO::new).toList();
    }

    public List<QuestionSetDTO> searchPublicQuestionSetsByTitleAndTags(String title, List<Long> tagIds) {
        return questionSetRepo.searchPublicSetWithNameContainingAndWithAllTags(title, tagIds)
                .stream().map(QuestionSetDTO::new).toList();
    }
}