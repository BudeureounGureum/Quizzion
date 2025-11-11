package group4.quizzion.controller;

import group4.quizzion.model.Question;
import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.Tag;
import group4.quizzion.model.User;
import group4.quizzion.service.QuestionSetService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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
    public ResponseEntity<QuestionSet> getQuestionSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.findQuestionSetById(id));
    }

    @PostMapping("/add")
    public ResponseEntity<QuestionSet> createQuestionSet(@RequestBody QuestionSet questionSet) {
        return new ResponseEntity<>(questionSetService.updateQuestionSet(questionSet), HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<QuestionSet> updateQuestionSet(@RequestBody QuestionSet questionSet) {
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

    @PutMapping("/{id}/addquestion")
    public ResponseEntity<Question> addQuestionToSet(@PathVariable Long id, @RequestBody Question question) {
        questionSetService.addQuestionInQuestionSet(id, question);
        return ResponseEntity.ok(question);
    }

    @PutMapping("/{setId}/removequestion/{questionId}")
    public ResponseEntity<?> removeQuestionFromSetByIds(@PathVariable Long setId, @PathVariable Long questionId) {
        questionSetService.removeQuestionInQuestionSetById(setId, questionId);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/{id}/tags")
    public ResponseEntity<Set<Tag>> getTagsOfSetById(@PathVariable Long id) {
        return ResponseEntity.ok(questionSetService.getQuestionSetTagsById(id));
    }

    @PutMapping("/{id}/addtag")
    public ResponseEntity<Tag> addTagToSet(@PathVariable Long id, @RequestBody Tag tag) {
        questionSetService.addTagToQuestionSet(id, tag);
        return ResponseEntity.ok(tag);
    }

    @PutMapping("/{setId}/removetag/{tagId}")
    public ResponseEntity<?> removeTagFromSetById(@PathVariable Long setId, @PathVariable Long tagId) {
        questionSetService.removeTagFromQuestionSetById(setId, tagId);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}