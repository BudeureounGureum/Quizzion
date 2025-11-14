package group4.quizzion.controller;

import group4.quizzion.dto.QuestionSetDTO;
import group4.quizzion.model.Question;
import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.Tag;
import group4.quizzion.model.User;
import group4.quizzion.service.QuestionSetService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/questionset")
public class QuestionSetController {

    private final QuestionSetService questionSetService;

    public QuestionSetController(QuestionSetService questionSetService) {
        this.questionSetService = questionSetService;
    }

    @GetMapping
    public ResponseEntity<List<QuestionSet>> getAllQuestionSets() {
        return ResponseEntity.ok(questionSetService.findAllQuestionSet());
    }

    @GetMapping("/public")
    public ResponseEntity<List<QuestionSet>> getPublicQuestionSets() {
        return ResponseEntity.ok(questionSetService.findAllPublicQuestionSet());
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuestionSetDTO> getQuestionSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.findQuestionSetDTOById(id));
    }

    @PostMapping("/add")
    public ResponseEntity<QuestionSetDTO> createQuestionSet(@RequestBody QuestionSetDTO questionSet) {
        return new ResponseEntity<>(questionSetService.addQuestionSet(questionSet), HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<QuestionSetDTO> updateQuestionSet(@RequestBody QuestionSetDTO questionSet) {
        return ResponseEntity.ok(questionSetService.updateQuestionSet(questionSet));
    }

    @DeleteMapping("/{id}/delete")
    public ResponseEntity<?> deleteQuestionSet(@PathVariable Long id) {
        questionSetService.deleteQuestionSetById(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/{id}/getcreator")
    public ResponseEntity<User> getCreatorOfSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.findQuestionSetById(id).getCreator());
    }

    @GetMapping("/{id}/getquestions")
    public ResponseEntity<Set<Question>> getQuestionsOfSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.findQuestionSetById(id).getQuestions());
    }
    
    @PatchMapping("/{id}/addOneView")
    public ResponseEntity<QuestionSetDTO> addOneViewToSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.addOneViewToQuestionSetById(id));
    }

    @PatchMapping("/{setId}/addquestion/{questionId}")
    public ResponseEntity<Question> addQuestionToSet(@PathVariable Long setId, @PathVariable Long questionId) {
        return ResponseEntity.ok(questionSetService.addQuestionInQuestionSet(setId, questionId));
    }

    @PatchMapping("/{setId}/removequestion/{questionId}")
    public ResponseEntity<?> removeQuestionFromSetByIds(@PathVariable Long setId, @PathVariable Long questionId) {
        questionSetService.removeQuestionInQuestionSetById(setId, questionId);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/{id}/tags")
    public ResponseEntity<Set<Tag>> getTagsOfSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.getQuestionSetTagsById(id));
    }

    @PatchMapping("/{setId}/addtag/{tagId}")
    public ResponseEntity<Tag> addTagToSet(@PathVariable Long setId, @PathVariable Long tagId) {
        return ResponseEntity.ok(questionSetService.addTagToQuestionSet(setId, tagId));
    }

    @PatchMapping("/{setId}/removetag/{tagId}")
    public ResponseEntity<?> removeTagFromSetById(@PathVariable Long setId, @PathVariable Long tagId) {
        questionSetService.removeTagFromQuestionSetById(setId, tagId);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/popular")
    public ResponseEntity<List<QuestionSetDTO>> getTop5PopularQuestionSets() {
        return ResponseEntity.ok(questionSetService.getTop5PopularQuestionSets());
    }

        @GetMapping("/search={title}")
    public ResponseEntity<List<QuestionSetDTO>> searchPublicQuestionSetsByTitle(@PathVariable String title) {
        return ResponseEntity.ok(questionSetService.searchPublicQuestionSetsByTitleAndTags(title, new ArrayList<>()));
    }

    @GetMapping("/searchWithTags/search/{title}")
    public ResponseEntity<List<QuestionSetDTO>> searchPublicQuestionSetsByTitleWithTags(@PathVariable String title, @RequestBody List<Long> tagIds) {
        return ResponseEntity.ok(questionSetService.searchPublicQuestionSetsByTitleAndTags(title, tagIds));
    }
}